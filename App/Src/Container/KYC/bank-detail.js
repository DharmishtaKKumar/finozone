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
import { _getGeneralData, _getSignupProgress } from "../../../Helper";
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
        document_id: null,
        guardian_document_id: null,
        document_name: null,
        guardian_document_name: null,
        phone_number: null,
        guardian_phone: null,
        email_id: null,
        guardian_email_id: null,
        guardian_country_id: null,
        country_id: null,
        guardian_addressline1: null,
        nominee_addressline1: null,
        state_id: null,
        state_name: null,
        guardian_state_id: null,
        guardian_state_name: null,
        city_id: null,
        city_name: null,
        guardian_city_id: null,
        guardian_city_name: null,
        guardian_pincode: null,
        nominee_pincode: null,
        nominee_id: null,
        relation_id: null,
        is_valid: null
    }
];

export default function BankDetail() {

    // reference declaration
    const accountNumberRef = useRef();
    const IFSCCodeRef = useRef();
    const accountHolderNameRef = useRef();
    const nomineeRef = useRef([]);

    // navigation declaration
    const navigation = useNavigation();

    // useStates declaration
    const [apiLoading, setApiLoading] = useState(false);
    const [isKycCompleted, setIsKycCompleted] = useState(null);
    const [kycModalVisible, setKycModalVisible] = useState(false);
    const [accountNumber, setAccountNumber] = useState('');
    const [accountNumberError, setAccountNumberError] = useState('');
    const [accountHolderName, setAccountHolderName] = useState('');
    const [accountHolderNameError, setAccountHolderNameError] = useState('');
    const [accountTypes, setAccountTypes] = useState(Store.getState().Reducer.GENERAL_DATA.bank_account_types);
    const [accountTypeId, setAccountTypeId] = useState(null);
    const [accountTypeError, setAccountTypeError] = useState('');
    const [IFSCCode, setIFSCCode] = useState('');
    const [IFSCCodeError, setIFSCCodeError] = useState('');
    const [optInId, setOptInId] = useState(YES_NO_DATA[0].id);
    const [optInIdError, setOptInIdError] = useState('');
    const [nomineeData, setNomineeData] = useState(EMPTY_NOMINEE);
    const [allocationsMismatching, setAllocationsMismatching] = useState(false);
    const [nomineeErrors, setNomineeErrors] = useState([]);
    const [generalData, setGeneralData] = useState(Store.getState().Reducer.GENERAL_DATA);
    const [countryData, setCountryData] = useState([]);
    const [stateData, setStateData] = useState([]);

    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            _updateDetails();
            // _getUserData();
        });
        return subscribe;
    }, [navigation]);

    useEffect(() => {
        _getCountries();
    }, []);

    // clearing errors
    useEffect(() => {
        setAccountNumberError('');
    }, [accountNumber]);

    useEffect(() => {
        setAccountHolderNameError('');
    }, [accountHolderName]);

    useEffect(() => {
        setIFSCCodeError('');
    }, [IFSCCode]);

    useEffect(() => {
        setOptInIdError('');
    }, [optInId]);

    const _getUserData = async () => {
        // let general_data = await _getGeneralData();
        // console.log('general_data:;', general_data);
        // setTitleData(Store.getState().Reducer.GENERAL_DATA);
    };


    // updating signup progress details
    const _updateDetails = () => {
        let data = Store.getState().Reducer.SIGNUP_PROGRESS;
        if (data['status'] != 'PERSONAL_DETAIL_ADDED') {
            let bank_details = data.bank_details;
            setAccountNumber(bank_details.account_number);
            setAccountTypeId(bank_details.account_type_id);
            setAccountHolderName(bank_details.account_holder_name);
            setIFSCCode(bank_details.ifsc);
            if (data.nominee.length != 0) {
                setOptInId(1);
                let nominees = data.nominee.map(({
                    relation_id: relationId,
                    dob: dateofbirth,
                    guardian_name: guardianName,
                    guardian_relationship_id: guardianRelationId,
                    guardian_phone: guardianPhone,
                    phone_number: phone,
                    guardian_email_id: guardianEmail,
                    email_id: email,
                    guardian_document_id: guardianDocumentId,
                    document_id: documentId,
                    guardian_document_name: guardianDocumentName,
                    document_name: documentName,
                    guardian_country_id: guardianCountryId,
                    country_id: countryId,
                    guardian_addressline1: guardianAddressline1,
                    nominee_addressline1: addressline1,
                    guardian_state_id: guardianStateId,
                    guardian_state_name: guardianStateName,
                    state_id: stateId,
                    state_name: stateName,
                    guardian_city_id: guardianCityId,
                    guardian_city_name: guardianCityName,
                    city_id: cityId,
                    city_name: cityName,
                    guardian_pincode: guardianPincode,
                    pincode: pincode,
                    guardian_pan: panNumber,
                    ...rest
                }) => ({
                    relationId,
                    dateofbirth,
                    guardianName,
                    guardianRelationId,
                    panNumber,
                    guardianPhone,
                    phone,
                    guardianEmail,
                    email,
                    guardianDocumentId,
                    documentId,
                    guardianDocumentName,
                    documentName,
                    guardianCountryId,
                    countryId,
                    guardianAddressline1,
                    addressline1,
                    guardianStateId,
                    stateId,
                    guardianCityId,
                    cityId,
                    guardianPincode,
                    pincode,
                    ...rest
                }));
                setNomineeData(nominees);
            } else {
                setOptInId(2);
            }
        }
        setIsKycCompleted(data.is_kyc_compliant);
    }

    // handling nominee option selection
    const _handleOptNomineeSelection = (id) => {
        console.log('id ::', id);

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

    // handling account type dropdown data
    const _handleAccountType = (id, status) => {
        if (status == true) {
            setAccountTypeId(id);
            setAccountTypeError('');
        }
    }

    // handle nominee list on save data
    const _onHandleDataCallback = (data, index) => {
        let temp_data = nomineeRef.current;
        temp_data[index] = data;
        nomineeRef.current = [...temp_data];
    };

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

    // bank details validations
    const _bankValidations = () => {
        let IFSC_Regex = /^(?=.*[a-zA-Z])(?=.*[0-9])[a-zA-Z0-9]+$/;
        if (accountNumber.length == 0) {
            setAccountNumberError('Account number cannot be empty');
            accountNumberRef.current.focus();
            return false;
        } if (accountTypeId == null || accountTypeId.length == 0) {
            setAccountTypeError('Bank account type is required');
            Keyboard.dismiss();
            return false;
        } if (accountHolderName.length == 0) {
            setAccountHolderNameError('Account holder name is required');
            accountHolderNameRef.current.focus();
            return false;
        } if (/^[a-zA-Z ]+$/.test(accountHolderName) == false) {
            setAccountHolderNameError('Enter a valid account holder name');
            accountHolderNameRef.current.focus();
            return false;
        } if (IFSC_Regex.test(IFSCCode) == false) {
            setIFSCCodeError('Enter a valid IFSC code');
            IFSCCodeRef.current.focus();
            return false;
        } if (optInId.length == 0) {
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


    // handling primary button and nominee validations
    const _handlePrimaryButton = () => {

        let is_bank_valid = _bankValidations();
        // if (is_bank_valid == true) {
        //     _saveBankDetail();
        // }
        if (is_bank_valid == false) {
            return;
        }

        if (optInId == 2) {
            _saveBankDetail();
            // _proceedToApi();  // if nominee option is 'NO', then directly calling api
            return;
        }

        let local_nominees = [...nomineeRef.current];

        setNomineeErrors([]);
        let nominee_validation = [];
        let nominee_errors = {};
        for (let i = 0; i < (local_nominees.length); i++) {
            const pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}/;
            const phone_regex = /^[6-9]\d{9}$/gi;
            const email_regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/;
            const pincode_regex = /^[1-9][0-9]{5}$/;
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
                if (local_nominees[i]['guardianname'].length == 0) {
                    nominee_errors = { 'guardianname': 'Guardian name is required' };
                } else if (/^[a-zA-Z ]+$/.test(local_nominees[i]['guardianname']) == false) {
                    nominee_errors = { 'guardianname': 'Enter a valid guardian name' };
                } else if (local_nominees[i]['guardianrelationid'] == null) {
                    nominee_errors = { 'guardianrelationid': 'Relation is required' };
                    Keyboard.dismiss();
                } else if (local_nominees[i]['guardiandocumentid'] == null) {
                    nominee_errors = { 'guardiandocumentid': 'Document is required' };
                    Keyboard.dismiss();
                } else if (local_nominees[i]['guardiandocumentname'].length == 0) {
                    nominee_errors = { 'guardiandocumentname': 'Please enter a document number' };
                } else if (local_nominees[i]['guardianphone'] == null) {
                    nominee_errors = { 'guardianphone': 'Please enter your phone number' };
                } else if (local_nominees[i]['guardianphone'].length != 10) {
                    nominee_errors = { 'guardianphone': 'Please enter a valid phone number' };
                } else if (!phone_regex.test(local_nominees[i]['guardianphone'])) {
                    nominee_errors = { 'guardianphone': 'Given phone number is invalid' };
                } else if (local_nominees[i]['guardianemailid'] == null) {
                    nominee_errors = { 'guardianemailid': 'Please enter your Email Id' };
                } else if (!email_regex.test(local_nominees[i]['guardianemailid'])) {
                    nominee_errors = { 'guardianemailid': 'Please enter a valid email id' };
                } else if (local_nominees[i]['guardiancountryid'] == null) {
                    nominee_errors = { 'guardiancountryid': 'Country is required' };
                    Keyboard.dismiss();
                } else if (local_nominees[i]['guardianaddressline'].length == 0) {
                    nominee_errors = { 'guardianaddressline': 'Please enter the address' }
                } else if (local_nominees[i]['guardianstateid'] == null) {
                    nominee_errors = { 'guardianstateid': 'State is required' };
                    Keyboard.dismiss();
                } else if (local_nominees[i]['graudianstatename'] == null || local_nominees[i]['graudianstatename'].length == 0) {
                    nominee_errors = { 'graudianstatename': 'State is required' };
                    Keyboard.dismiss();
                } else if (local_nominees[i]['guardiancityid'] == null) {
                    console.log('09');
                    nominee_errors = { 'guardiancityid': 'City is required' };
                    Keyboard.dismiss();
                } else if (local_nominees[i]['guardiancityname'].length == 0 || local_nominees[i]['guardiancityname'] == null) {
                    nominee_errors = { 'guardiancityname': 'City is required' };
                    Keyboard.dismiss();
                } else if (local_nominees[i]['guardianpincode'].length == 0) {
                    nominee_errors = { 'guardianpincode': 'Please enter your pincode' };
                } else if (!pincode_regex.test(local_nominees[i]['guardianpincode'])) {
                    nominee_errors = { 'guardianpincode': 'Please enter a valid pincode' };
                }
            } else {
                if (local_nominees[i]['documentid'] == null) {
                    nominee_errors = { 'documentid': 'Document is required' };
                    Keyboard.dismiss();
                } else if (local_nominees[i]['documentname'].length == 0) {
                    nominee_errors = { 'documentname': 'Please enter a document number' };
                } else if (local_nominees[i]['phonenumber'].length == 0) {
                    nominee_errors = { 'phonenumber': 'Please enter your phone number' };
                } else if (local_nominees[i]['phonenumber'].length != 10) {
                    nominee_errors = { 'phonenumber': 'Please enter a valid phone number' };
                } else if (!phone_regex.test(local_nominees[i]['phonenumber'])) {
                    nominee_errors = { 'phonenumber': 'Given phone number is invalid' };
                } else if (local_nominees[i]['emailid'].length == 0) {
                    console.log('786786');
                    nominee_errors = { 'emailid': 'Please enter your Email Id' };
                } else if (!email_regex.test(local_nominees[i]['emailid'])) {
                    nominee_errors = { 'emailid': 'Please enter a valid email id' };
                } else if (local_nominees[i]['countryid'] == null) {
                    nominee_errors = { 'countryid': 'Country is required' };
                    Keyboard.dismiss();
                } else if (local_nominees[i]['addressline'].length == 0) {
                    nominee_errors = { 'addressline': 'Please enter the address' }
                } else if (local_nominees[i]['stateid'] == null) {
                    nominee_errors = { 'stateid': 'State is required' };
                    Keyboard.dismiss();
                } else if (local_nominees[i]['statename'] == '' || local_nominees[i]['statename'].length == 0) {
                    nominee_errors = { 'statename': 'State is required' };
                    Keyboard.dismiss();
                } else if (local_nominees[i]['cityid'] == null) {
                    nominee_errors = { 'cityid': 'City is required' };
                    Keyboard.dismiss();
                } else if (local_nominees[i]['cityname'] == '' || local_nominees[i]['cityname'].length == 0) {
                    nominee_errors = { 'cityname': 'City is required' };
                    Keyboard.dismiss();
                } else if (local_nominees[i]['nomineepincode'].length == 0) {
                    nominee_errors = { 'nomineepincode': 'Please enter your pincode' };
                } else if (!pincode_regex.test(local_nominees[i]['nomineepincode'])) {
                    nominee_errors = { 'nomineepincode': 'Please enter a valid pincode' };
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
            // _proceedToApi();
            _saveBankDetail();
        }
    }

    // handling kyc modal
    const _handleSubmit = () => {
        setKycModalVisible(false);
        navigation.popToTop();
        navigation.navigate('home');
    }

    // API - api to get the countries list
    const _getCountries = async () => {
        let isGet = true;
        let api = 'general/countries';
        let params = null;

        try {
            var response = await Service(isGet, api, params);
            // console.log(api + ' response |', JSON.stringify(response));
            if (response.status_code == 200) {
                let data = response.data.countries;
                setCountryData(data);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            _getStates();
        } catch (error) {
            console.log(api + ' error |', error);
        }
    };

    // API - api to get the states list
    const _getStates = async () => {
        let api = 'general/states';
        let isGet = true;
        let params = null;

        try {
            // setScreenLoader(true);
            var response = await Service(isGet, api, params);
            // console.log(api + ' response |', response);
            if (response.status_code == 200) {
                let data = response.data;
                let states_data = data.map(({ name, ...rest }) => ({ display_name: name, ...rest }));
                setStateData(states_data);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            // setScreenLoader(false);
        } catch (error) {
            console.log(api + ' error |', error);
            // setScreenLoader(false);
        }
    };

    //API to save the bank details
    const _saveBankDetail = async () => {
        let api = 'kyc/save-bank';
        let isGet = false;
        let params = {
            account_number: accountNumber,
            account_holder_name: accountHolderName,
            account_type: accountTypeId,
            ifsc: IFSCCode
        }
        try {
            Keyboard.dismiss();
            setApiLoading(true);
            var response = await Service(isGet, api, params);
            console.log('response', JSON.stringify(response), params)
            if (response.status_code == 200) {
                await _getSignupProgress();
                navigation.navigate('nominee-details');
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
                    <KYCStepsCard step={3}
                        isKycCompleted={isKycCompleted} />

                    <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize16, Styles.lineHeight24]}>
                        Bank details
                    </Text>

                    <View style={[Styles.marginTop4, Styles.marginBottom16]}>
                        <Text style={[Styles.manropeRegular, Styles.colorGunSmokeGrey, Styles.fontSize14, Styles.lineHeight24]}>
                            Enter your bank details. We will do a penny drop verification, where an amount will deposit to your account.
                        </Text>
                    </View>

                    {/* bank account number input */}
                    <CustomTextInput label='Bank account number'
                        value={accountNumber}
                        error={accountNumberError}
                        inputRef={accountNumberRef}
                        isMandatory={true}
                        keyboardType={'number-pad'}
                        returnKeyType={'done'}
                        maxLength={18}
                        placeHolder='Enter the account number'
                        onSubmitEditing={() => accountNumberRef.current.blur()}
                        onChangeText={val => {
                            setAccountNumber(val);
                        }} />

                    {/* account type */}
                    <DropdownList name={'Account type'}
                        label={'Select account type'}
                        error={accountTypeError}
                        isMandatory={true}
                        data={accountTypes}
                        selectedId={accountTypeId}
                        onSelect={_handleAccountType} />

                    {/* bank account holder name input */}
                    <CustomTextInput label='Account holder name'
                        value={accountHolderName}
                        error={accountHolderNameError}
                        inputRef={accountHolderNameRef}
                        isMandatory={true}
                        keyboardType={'default'}
                        returnKeyType={'next'}
                        placeHolder='John Honai'
                        autoCapitalize={'words'}
                        onSubmitEditing={() => IFSCCodeRef.current.focus()}
                        onChangeText={val => {
                            setAccountHolderName(val);
                        }} />

                    {/* IFSC code input */}
                    <CustomTextInput label='IFSC code'
                        value={IFSCCode}
                        error={IFSCCodeError}
                        inputRef={IFSCCodeRef}
                        isMandatory={true}
                        keyboardType={'default'}
                        returnKeyType={'done'}
                        maxLength={11}
                        autoCapitalize={'characters'}
                        placeHolder='Enter the IFSC code'
                        onSubmitEditing={() => IFSCCodeRef.current.blur()}
                        onChangeText={val => {
                            setIFSCCode(val);
                        }} />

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
                                        general_data={generalData}
                                        country_data={countryData}
                                        state_data={stateData}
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