/*
 *   File : bank-detail.js
 *   Author URI : https://evoqins.com
 *   Description : bank and nominees details screen
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef } from "react";
import { View, Text, KeyboardAvoidingView, ScrollView, Platform, StatusBar, TouchableOpacity, TextInput, Keyboard } from 'react-native'
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { PrimaryButton } from "../../Components/Button";
import { CustomTextInput, DropdownList, FileInput, RadioGroup } from "../../Components/FormElement";
import { CustomNavBar } from "../../Components/Header";
import { KYCStepsCard, NomineeDetailCard } from "../../Components/Card";
import { Store } from "../../../Store";
import { Service } from "../../../Service";
import { _getSignupProgress } from "../../../Helper";
import { ToastView } from "../../Components/Toast";
import { KYCStatusModal } from "../../Components/Modal";

// const STEPS = [1, 2, 3, 4, 5];  // if user is non- KYC complaint then steps will be 5 or else 3

const YES_NO_DATA = [
    {
        id: 1,
        display_name: 'Yes'
    },
    {
        id: 2,
        display_name: 'No'
    }
];

const EMPTY_NOMINEE = [
    {
        allocation: null,
        dob: null,
        guardian_name: null,
        guardian_relationship_id: null,
        pan_number: null,
        name: null,
        nominee_id: null,
        relation_id: null,
        is_valid: null
    }
];

export default function NomineeDetailKyc() {

    // reference declaration
    const nomineeRef = useRef([]);

    // navigation declaration
    const navigation = useNavigation();

    // useStates declaration
    const [apiLoading, setApiLoading] = useState(false);
    const [isKycCompleted, setIsKycCompleted] = useState(null);
    const [kycModalVisible, setKycModalVisible] = useState(false);
    const [optInId, setOptInId] = useState(YES_NO_DATA[0].id);
    const [optInIdError, setOptInIdError] = useState('');
    const [nomineeData, setNomineeData] = useState(EMPTY_NOMINEE);
    const [allocationsMismatching, setAllocationsMismatching] = useState(false);

    const [nomineeErrors, setNomineeErrors] = useState([]);

    useEffect(() => {
        const subscribe = navigation.addListener('focus', async () => {
            _updateDetails();
            await _getSignupProgress();
        });
        return subscribe;
    }, [navigation]);


    useEffect(() => {
        setOptInIdError('');
    }, [optInId]);

    // updating signup progress details
    const _updateDetails = () => {
        let data = Store.getState().Reducer.SIGNUP_PROGRESS;
        if (data['status'] != 'PERSONAL_DETAIL_ADDED') {
            if (data.nominee.length != 0) {
                setOptInId(1);
                let nominees = data.nominee.map(({
                    relation_id: relationId,
                    dob: dateofbirth,
                    guardian_name: guardianName,
                    guardian_relationship_id: guardianRelationId,
                    guardian_pan: panNumber,
                    ...rest
                }) => ({
                    relationId,
                    dateofbirth,
                    guardianName,
                    guardianRelationId,
                    panNumber,
                    ...rest
                }));
                setNomineeData(nominees);
            } else {
                setOptInId(2);
            }
        }
        setIsKycCompleted(data.is_kyc_compliant);
    }

    // handling account type dropdown data
    const _handleAccountType = (id, status) => {
        if (status == true) {
            setAccountTypeId(id);
            setAccountTypeError('');
        }
    }

    // bank details validations
    const _nomineeValidation = () => {
        if (optInId.length == 0) {
            setOptInIdError('Please select the nominee option');
            return false;
        } if (optInId == 1) {
            if (nomineeData.length == 0) {
                setOptInIdError('Please add nominees');
                return false;
            }
        }
        return true;
    }

    // handling nominee option selection
    const _handleOptNomineeSelection = (id) => {
        setOptInId(id);
        if (id == 2) {
            let prev_data = [...nomineeData];
            setNomineeData(prev_data);
        }
    }

    // handling nominee adding
    const _addNominee = () => {
        let prev_data = [...nomineeData];
        prev_data.push(EMPTY_NOMINEE);
        setNomineeData(prev_data);
        setOptInIdError('');
    }

    // handling nominee removing
    const _handleNomineeDelete = (id) => {
        let prev_data = [...nomineeData];
        let delete_index = prev_data.findIndex((item, index) => index == id);
        if (delete_index != -1) {
            prev_data.splice(delete_index, 1);
            setNomineeData([...prev_data]);
            nomineeRef.current = [...prev_data];
        }
    }

    // handle nominee list on save data
    const _onHandleDataCallback = (data, index) => {
        let temp_data = nomineeRef.current;
        temp_data[index] = data;
        nomineeRef.current = [...temp_data];
    };

    // handling primary button and nominee validations
    const _handlePrimaryButton = () => {
        let is_nominee_valid = _nomineeValidation();

        if (is_nominee_valid == false) {
            return;
        }

        if (optInId == 2) {
            _proceedToApi();  // if nominee option is 'NO', then directly calling api
            return;
        }

        let local_nominees = [...nomineeRef.current];
        console.log('local_nominees :::', local_nominees);

        setNomineeErrors([]);
        let nominee_validation = [];
        let nominee_errors = {};
        for (let i = 0; i < (local_nominees.length); i++) {
            const pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}/;
            nominee_errors = {};
            if (local_nominees[i]['name'].length == 0) {
                nominee_errors = { 'name': 'Name is required' };
            } else if (/^[a-zA-Z ]+$/.test(local_nominees[i]['name']) == false) {
                nominee_errors = { 'name': 'Enter a valid name' };
            } else if (local_nominees[i]['relationId'] == null) {
                nominee_errors = { 'relationId': 'Relation is required' };
                Keyboard.dismiss();
            } else if (local_nominees[i]['allocation'].length == 0) {
                nominee_errors = { 'allocation': 'Allocation is required' };
            } else if (/[^0-9]/g.test(local_nominees[i]['allocation'])) {
                nominee_errors = { 'allocation': 'Allocation must be number' };
            } else if (local_nominees[i]['dateofbirth'] == null || local_nominees[i]['dateofbirth'].length == 0) {
                nominee_errors = { 'dateofbirth': 'Date of birth is required' }
                Keyboard.dismiss();
            } else if (local_nominees[i]['isMinor'] == true) {
                if (local_nominees[i]['guardianName'].length == 0) {
                    nominee_errors = { 'guardianName': 'Guardian name is required' };
                } else if (/^[a-zA-Z ]+$/.test(local_nominees[i]['guardianName']) == false) {
                    nominee_errors = { 'guardianName': 'Enter a valid guardian name' };
                } else if (local_nominees[i]['guardianRelationId'] == null) {
                    nominee_errors = { 'guardianRelationId': 'Relation is required' };
                    Keyboard.dismiss();
                } else if (local_nominees[i]['panNumber'] == null) {
                    nominee_errors = { 'panNumber': 'Please enter a valid PAN details' };
                } else if (local_nominees[i]['panNumber'].length != 10) {
                    nominee_errors = { 'panNumber': 'Please enter a valid PAN details' };
                } else if (!pan_regex.test(local_nominees[i]['panNumber'])) {
                    nominee_errors = { 'panNumber': 'Given PAN number is invalid' };
                }
            }

            nominee_validation.push(nominee_errors);
            setNomineeErrors(nominee_validation);
            if (Object.keys(nominee_errors).length > 0) {
                break;
            }
        }

        // checking for allocations mismatching, allocations must be 100% validation
        if (Object.keys(nominee_errors).length == 0) {
            let allocations = local_nominees.map(item => item.allocation);
            var allocations_percentage;
            if (allocations.length > 0) {
                allocations_percentage = allocations.reduce((a, b) => Number(a) + Number(b));
                if (Number(allocations_percentage) != 100) {
                    setAllocationsMismatching(true);
                }
            }
        }

        let has_errors = nominee_validation.map((item) => Object.keys(item).length);
        let non_zero_index = has_errors.findIndex((item) => item != 0);
        if (non_zero_index == -1 && Number(allocations_percentage) == 100) {
            _proceedToApi();
        }
    }

    // handling kyc modal
    const _handleSubmit = () => {
        setKycModalVisible(false);
        navigation.popToTop();
        navigation.navigate('home');
    }

    // API - api to save the data
    const _proceedToApi = async () => {
        // let api = 'kyc/save-nominee';
        let api  ='kyc/v2/save-nominee';
        let isGet = false;
        let params = {
            skip_nominee: optInId == 2 ? true : false,
            nominee_visibility_status:97,
            nominee: []
        }
        if (optInId == 1) {
            let nominees = nomineeRef.current.map((item) => {
                console.log('item:::===>', item);
                
                // return {
                //     name: item.name,
                //     relation_id: item.relationId,
                //     dob: item.dateofbirth,
                //     allocation: Number(item.allocation),
                //     guardian_name: item.guardianName ? item.guardianName : null,
                //     guardian_relationship_id: item.guardianRelationId ? item.guardianRelationId : null,
                //     guardian_pan: item.panNumber ? item.panNumber : null,
                
                // }
            });
            params.nominee = nominees;
        }

        try {
            Keyboard.dismiss();
            setApiLoading(true);
            var response = await Service(isGet, api, params);
            console.log(api, 'response', JSON.stringify(response), params)
            if (response.status_code == 200) {
                await _getSignupProgress();
                // if (isKycCompleted == true) {
                //     // setKycModalVisible(true);
                // } else {
                    navigation.navigate('documents');
                // }
            } else {
                Toast.show({ type: 'failure', text1: response.message })
            }
            setApiLoading(false);
        } catch (error) {
            // console.log(api + ' error |', error);
            setApiLoading(false);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.WHITE} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexGrowOne]}>

                {/* navigation bar */}
                <View style={[Styles.paddingHorizontal16]}>
                    <CustomNavBar navigationEnabled={true}
                        title={'Account setup'}
                        rightIcon={null} />
                </View>

                <ScrollView style={[Styles.flexOne]}
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[Styles.paddingHorizontal16]}
                    overScrollMode={'never'}>

                    {/* progress indicator */}
                    <KYCStepsCard step={4}
                        isKycCompleted={false} />

                    <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize16, Styles.lineHeight24]}>
                        Nominee details
                    </Text>

                    {/* Opt-in nominee */}
                    <RadioGroup data={YES_NO_DATA}
                        isMandatory={true}
                        label={'Do you want to opt-in nominee?'}
                        selectedId={optInId}
                        error={optInIdError}
                        onChange={_handleOptNomineeSelection} />

                    {/* nominees details */}
                    {
                        optInId == 1 &&
                        nomineeData.map((item, index) => {
                            return (
                                <View key={index} style={[Styles.marginBottom24]}>
                                    <NomineeDetailCard data={item}
                                        index={index}
                                        dataCallback={_onHandleDataCallback}
                                        onDelete={_handleNomineeDelete}
                                        error={nomineeErrors}
                                        isAllocationMismatched={allocationsMismatching}
                                        handleAllocationMismatch={() => setAllocationsMismatching(false)} />
                                </View>
                            )
                        })
                    }

                    {/* add nominee button */}
                    {
                        nomineeData.length < 3 && optInId == 1 &&
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            disabled={nomineeData.length == 3}
                            onPress={() => _addNominee()}>
                            <Text style={[Styles.manropeBold, Styles.colorPrimary, Styles.fontSize14, Styles.lineHeight20, Styles.textAlignCenter]}>
                                +Add another nominee
                            </Text>
                        </TouchableOpacity>
                    }

                    {/* fixed height to avoid button from blocking */}
                    <View style={[Styles.marginBottom16]} />
                </ScrollView>

                {/* primary button */}
                <View style={[Styles.padding16]}>
                    {/* <PrimaryButton label={isKycCompleted == true ? 'Create investment account' : 'Continue'} */}
                    <PrimaryButton label={'Continue'}
                        type={2}
                        loading={apiLoading}
                        onPress={_handlePrimaryButton}
                    />
                </View>
            </KeyboardAvoidingView>


            {/* modal for kyc status */}
            {
                kycModalVisible == true &&
                <KYCStatusModal show={kycModalVisible}
                    type={2}
                    onClose={_handleSubmit}
                    onSubmit={_handleSubmit} />
            }

            {/* toast */}
            <ToastView />
        </SafeAreaView>
    )
}