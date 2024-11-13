/*
 *   File : manage-nominee.js
 *   Author URI : https://evoqins.com
 *   Description :  nominee detail screen 
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useState, useEffect, useRef } from "react";
import { View, Text, KeyboardAvoidingView, TouchableOpacity, ScrollView, StatusBar } from "react-native";
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';
import { useIsFocused } from '@react-navigation/native';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { LineButton, PrimaryButton } from "../../Components/Button";
import { ListEmptyComponent } from "../../Components/ListEmptyComponent";
import { _getAge } from "../../../Helper/converter";
import NomineeDetail from "../../Components/Card/nominee";
import { _getProfile, _sendAuthenticationOtp } from "../../../Helper";
import { Service } from "../../../Service";
import { ToastView } from "../../Components/Toast";
import { VerifyOtpModal } from "../../Components/Modal";
import { Store } from "../../../Store";

const EMPTY_NOMINEE = {
    allocation: null,
    dob: null,
    guardian_name: null,
    guardian_relationship_id: null,
    name: null,
    nominee_id: null,
    relation_id: null,
    is_minor: false,
    is_valid: null
};

export default function ManageNominee(props) {

    // reference declaration
    const scrollRef = useRef(null);
    const nomineeRef = useRef([]);

    // navigation declaration
    const navigation = useNavigation();

    const SIGNUP_PROGRESS_DATA = Store.getState().Reducer.SIGNUP_PROGRESS;

    // useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [nomineeData, setNomineeData] = useState([]);
    const [allocationsMismatching, setAllocationsMismatching] = useState(false);
    const [nomineeErrors, setNomineeErrors] = useState([]);
    const [nomineeActiveSections, setNomineeActiveSections] = useState([0]);
    const [otpModalVisible, setOtpModalVisible] = useState(false);
    const [timer, setTimer] = useState(30);
    const [modalLoader, setModalLoader] = useState(false);
    const [updateNominee, setUpdateNominee] = useState([]);

    useEffect(() => {
        let data = props.route.params.data.map((item) => {
            return {
                ...item,
                is_minor: item.guardian_name == null ? false : true
            }
        });
        setNomineeData(data);
    }, [props.route.params.data]);

    //handling the statusbar
    function FocusAwareStatusBar(props) {
        const isFocused = useIsFocused();

        return isFocused ? <StatusBar {...props} /> : null;
    }

    // // resend timer
    // useEffect(() => {
    //     if (timer > 0) {
    //         setTimeout(() => setTimer(timer - 1), 1000);
    //     }
    // }, [timer]);

    // handling nominees
    function _addNewNominee() {
        let nominee_length = nomineeRef.current.length;
        setNomineeActiveSections([nominee_length]);      // opening the new nominee and closing the remaining

        let temp_array = [...nomineeRef.current];
        temp_array.push(EMPTY_NOMINEE);
        setNomineeData([...temp_array]);
        nomineeRef.current = [...temp_array];
    };

    // handling nominee accordian sections
    const _handleNomineeActiveSections = (index) => {
        let temp_array = [...nomineeActiveSections];
        let active_index = temp_array.findIndex((item) => item == index);
        if (active_index == -1) {
            setNomineeActiveSections([index]);
        } else {
            setNomineeActiveSections([]);
        }
    }

    // handle nominee list on save data
    const _onHandleDataCallback = (data, index) => {
        let update_nominee = data;
        setUpdateNominee([update_nominee]);
        let temp_data = nomineeRef.current;
        temp_data[index] = data;
        nomineeRef.current = [...temp_data];
    };

    // handle delete nominee
    function _handleDeleteNominee(slected_nominee_index) {
        let temp_array = [...nomineeData];
        let index = temp_array.findIndex((item, index) => index == slected_nominee_index);
        if (index != -1) {
            temp_array.splice(index, 1);
            setNomineeData([...temp_array]);
            nomineeRef.current = [...temp_array];
        }
    }

    //handling save button
    async function _handleSaveButton() {
        let local_nominees = [...nomineeRef.current];
        setNomineeErrors([]);
        let nominee_validation = [];
        let nominee_errors = {};

        for (let i = 0; i < local_nominees.length; i++) {
            const pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}/;
            nominee_errors = {};
            if (local_nominees[i]['name'].length == 0) {
                nominee_errors = { 'name': 'Name is required' };
            } else if (/^(?! )[A-Za-z\s]+$/.test(local_nominees[i]['name']) == false) {
                nominee_errors = { 'name': 'Enter a valid name' };
            } else if (local_nominees[i]['relation_id'] == null) {
                nominee_errors = { 'relation_id': 'Relation is required' };
            } else if (local_nominees[i]['allocation'].length == 0) {
                nominee_errors = { 'allocation': 'Allocation is required' };
            } else if (/[^0-9]/g.test(local_nominees[i]['allocation'])) {
                nominee_errors = { 'allocation': 'Allocation must be number' };
            } else if (local_nominees[i]['dob'] == null || local_nominees[i]['dob'].length == 0) {
                nominee_errors = { 'dob': 'Date of birth is required' }
            } else if (local_nominees[i]['is_minor'] == true) {
                console.log('setNomineeErrors is minor::::');
                if (local_nominees[i]['guardian_name'].length == 0) {
                    nominee_errors = { 'guardian_name': 'Guardian name is required' };
                } else if (/^(?! )[A-Za-z\s]+$/.test(local_nominees[i]['guardian_name']) == false) {
                    nominee_errors = { 'guardian_name': 'Enter a valid guardian name' };
                } else if (local_nominees[i]['guardian_relationship_id'] == null) {
                    nominee_errors = { 'guardian_relationship_id': 'Relation is required' };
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
                setNomineeActiveSections([i]);     // opening the card which has error
                break;
            }
        }

        // checking for allocations mismatching, allocations must be 100% validation
        if (Object.keys(nominee_errors).length == 0) {
            let allocations = local_nominees.map(item => item.allocation);
            var allocation_percentage;
            if (allocations.length > 0) {
                allocation_percentage = allocations.reduce((a, b) => Number(a) + Number(b));
                if (Number(allocation_percentage) != 100) {
                    setAllocationsMismatching(true);
                }
            }
        }

        let has_errors = nominee_validation.map((item) => Object.keys(item).length);
        let non_zero_index = has_errors.findIndex((item) => item != 0);
        if (non_zero_index == -1 && Number(allocation_percentage) == 100) {
            let actual_data = props.route.params.data;
            const compareData = (actual_data, updateNominee) => {
                for (let i = 0; i < actual_data.length; i++) {
                    for (let key in actual_data[i]) {
                        if (String(actual_data[i][key]) !== String(updateNominee[i][key])) {
                            return false;
                        }
                    }
                }
                return true;
            }
            if (compareData(actual_data, updateNominee)) {
                navigation.goBack();
            } else {
                setOtpModalVisible(true);
                // _getNomineeOtp();
            }
        };
    };

    // handling cancel button
    function _handleCancelButton() {
        navigation.goBack();
    };

    //Function to handle the otp modal
    const _handleCloseOtpModal = (status) => {
        setOtpModalVisible(status);
    }

    // // handle resend otp
    // const _getNomineeOtp = async () => {
    //     setTimer(30);
    //     let params = {
    //         type: 'Nominee'
    //     }
    //     let otp_response = await _sendAuthenticationOtp(params);
    //     console.log('otp response ::::', JSON.stringify(otp_response));
    //     if (otp_response.status == true) {
    //         Toast.show({ type: 'success', text1: 'otp has sent successfully' });
    //     } else {
    //         Toast.show({ type: 'failure', text1: otp_response.message });
    //     }
    // }

    // handle resend otp
    // const _handleResendOTP = async () => {
    //     setTimer(30);
    //     // _getOTP(true);
    //     let params = {
    //         type: 'Nominee'
    //     }
    //     let otp_response = await _sendAuthenticationOtp(params);
    //     console.log('resend otp ::::', JSON.stringify(otp_response));

    //     if (otp_response.status == true) {
    //         Toast.show({ type: 'success', text1: 'otp re-sent successfully' });
    //     } else {
    //         Toast.show({ type: 'failure', text1: otp_response.message });
    //     }
    // }

    // API - update bank details
    async function _updateNominee(otp) {
        setModalLoader(true);
        let api = 'profile/upsert-nominee';
        let get = false;
        let params = {
            is_nominee_available: (nomineeData.length > 0),
            otp: otp,
            nominee: []
        }

        let nominees = nomineeRef.current.map((item) => {
            return {
                name: item.name,
                nominee_id: item.nominee_id,
                relation_id: item.relation_id,
                dob: item.dob,
                allocation: Number(item.allocation),
                guardian_name: item.guardian_name ? item.guardian_name : null,
                guardian_relationship_id: item.guardian_relationship_id ? item.guardian_relationship_id : null,
                guardian_pan: item.guardian_pan ? item.guardian_pan : null
            }
        });
        params.nominee = nominees;

        try {
            setApiLoading(true);
            let response = await Service(get, api, params);
            console.log('response updatenominee....', JSON.stringify(response), params)
            if (response.status_code == 200) {
                // _getProfile();
                navigation.navigate('settings');
                Toast.show({ type: 'success', text1: response.message });
                setModalLoader(false);
            } else {
                setOtpModalVisible(false);
                Toast.show({ type: 'failure', text1: response.message });
                setModalLoader(false);
            }
            setApiLoading(false);
        } catch (err) {
            // console.log('err', err);
            setApiLoading(false);
            setModalLoader(false);
        }
    };

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.justifyFlexEnd, { backgroundColor: 'transparent' }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            {/* <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.MODAL} /> */}
            <FocusAwareStatusBar barStyle={'dark-content'} backgroundColor={COLORS.MODAL} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexGrowOne]}>
                <View style={[Styles.backgroundColorWhite, Styles.borderTopRightRadius16, Styles.flexGrowOne, Styles.paddingBottom16, Styles.borderTopLeftRadius16, Styles.paddingHorizontal16, Styles.marginTop62]}>

                    {/* nav bar of the screen */}
                    <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop16, Styles.marginBottom16]}>
                        <Text style={[Styles.fontSize18, Styles.lineHeight23, Styles.manropeSemiBold, Styles.colorBlackTheme]}>
                            Nominee details
                        </Text>

                        {
                            // [ 'Add new' button ]
                            (nomineeData.length < 3) &&
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                disabled={apiLoading}
                                onPress={() => _addNewNominee()}>
                                <Text style={[Styles.fontSize14, Styles.lineHeight20, Styles.manropeBold, Styles.colorPrimary]}>
                                    +Add new
                                </Text>
                            </TouchableOpacity>
                        }
                    </View>

                    <ScrollView style={[Styles.flexOne]}
                        keyboardShouldPersistTaps={'always'}
                        bounces={false}
                        showsVerticalScrollIndicator={false}
                        overScrollMode={'never'}
                        ref={scrollRef}
                        onContentSizeChange={() => {
                            if (nomineeErrors.length == 0) {
                                scrollRef.current.scrollToEnd();
                            }
                        }}>

                        {/* nominee details */}
                        <View style={[Styles.paddingBottom16]}>
                            {
                                nomineeData.map((item, index) => {
                                    return (
                                        <NomineeDetail index={index}
                                            key={index}
                                            data={item}
                                            error={nomineeErrors}
                                            isAllocationMismatched={allocationsMismatching}
                                            isActive={nomineeActiveSections.includes(index)}
                                            handleNomineeActiveSections={_handleNomineeActiveSections}
                                            dataCallback={_onHandleDataCallback}
                                            onDeleteNominee={_handleDeleteNominee}
                                            handleAllocationMismatch={() => setAllocationsMismatching(false)} />
                                    )
                                })
                            }
                        </View>
                        {
                            nomineeData == 0 &&
                            <View style={[Styles.alignItemsCenter, Styles.paddingTop32]}>
                                <View style={[Styles.center]}>
                                    <ListEmptyComponent
                                        image={require("../../../Assets/images/empty.png")}
                                        text='No nominee details' />
                                </View>
                            </View>
                        }
                        <View style={[Styles.marginBottom18]} />
                    </ScrollView>

                    {/* cancel and save button */}
                    <View style={[Styles.row, Styles.paddingTop16, Styles.backgroundColorWhite, Styles.spaceBetween, Styles.justifyFlexEnd]}>
                        <View style={[Styles.flexTwo, Styles.marginRight16]}>
                            <LineButton label={'Cancel'}
                                color={COLORS.ERR_RED}
                                onPress={_handleCancelButton} />
                        </View>
                        <View style={[Styles.flexTwo]}>
                            <PrimaryButton type={2}
                                label='Save'
                                loading={apiLoading}
                                onPress={_handleSaveButton} />
                        </View>
                    </View>
                </View>
            </KeyboardAvoidingView>
            {
                otpModalVisible == true &&
                <VerifyOtpModal show={otpModalVisible}
                    apiLoader={modalLoader}
                    type={'Nominee'}
                    onClose={() => _handleCloseOtpModal(false)}
                    // onResendOtp={() => _handleResendOTP()}
                    onSubmit={_updateNominee}
                />
            }

            {/* Toast view */}
            <ToastView/>
        </SafeAreaView>
    );
}
