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

    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            _updateDetails();
        });
        return subscribe;
    }, [navigation]);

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

    // updating signup progress details
    const _updateDetails = () => {
        let data = Store.getState().Reducer.SIGNUP_PROGRESS;
        console.log('_getSignupProgress :::', data);
        if (data['status'] != 'PERSONAL_DETAIL_ADDED') {
            let bank_details = data.bank_details;
                setAccountNumber(bank_details.account_number);
                setAccountTypeId(bank_details.account_type_id);
                setAccountHolderName(bank_details.account_holder_name);
                setIFSCCode(bank_details.ifsc);
        }
        // setIsKycCompleted(data.is_kyc_compliant);
    }

    // handling account type dropdown data
    const _handleAccountType = (id, status) => {
        if (status == true) {
            setAccountTypeId(id);
            setAccountTypeError('');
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
        }
        return true;
    }


    // handling primary button and nominee validations
    const _handlePrimaryButton = () => {
        let is_bank_valid = _bankValidations();
        if (is_bank_valid == true) {
            _saveBankDetail();
        }
    }

    // handling kyc modal
    const _handleSubmit = () => {
        setKycModalVisible(false);
        navigation.popToTop();
        navigation.navigate('home');
    }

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

    // // API - api to save the data
    // const _proceedToApi = async () => {
    //     let api = 'kyc/save-additional-data';
    //     let isGet = false;
    //     let params = {
    //         bank_details: {
    //             account_number: accountNumber,
    //             account_holder_name: accountHolderName,
    //             account_type: accountTypeId,
    //             ifsc: IFSCCode
    //         },
    //         nominee: []
    //     }
    //     if (optInId == 1) {
    //         let nominees = nomineeRef.current.map((item) => {
    //             return {
    //                 name: item.name,
    //                 relation_id: item.relationId,
    //                 dob: item.dateofbirth,
    //                 allocation: Number(item.allocation),
    //                 guardian_name: item.guardianName ? item.guardianName : null,
    //                 guardian_relationship_id: item.guardianRelationId ? item.guardianRelationId : null
    //             }
    //         });
    //         params.nominee = nominees;
    //     }

    //     try {
    //         Keyboard.dismiss();
    //         setApiLoading(true);
    //         var response = await Service(isGet, api, params);
    //         // console.log('response', response)
    //         if (response.status_code == 200) {
    //             await _getSignupProgress();
    //             if (isKycCompleted == true) {
    //                 setKycModalVisible(true);
    //             } else {
    //                 navigation.navigate('documents');
    //             }
    //         } else {
    //             Toast.show({ type: 'failure', text1: response.message })
    //         }
    //         setApiLoading(false);
    //     } catch (error) {
    //         // console.log(api + ' error |', error);
    //         setApiLoading(false);
    //     }
    // }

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