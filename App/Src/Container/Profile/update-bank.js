/*
 *   File : update-bank.js
 *   Author URI : https://evoqins.com
 *   Description : screen for Update Bank
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef } from "react";
import { View, Text, Platform, KeyboardAvoidingView, TouchableOpacity, ScrollView, Keyboard, StatusBar } from 'react-native';
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';
import { useIsFocused } from '@react-navigation/native';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { _formatToRupees } from "../../../Helper/converter";
import { CustomTextInput, DropdownList } from "../../Components/FormElement";
import { PrimaryButton, LineButton } from "../../Components/Button";
import { Store } from "../../../Store";
import { Service } from "../../../Service";
import { ToastView } from "../../Components/Toast";

export default function UpdateBank(props) {

    // useRef variables 
    const navigation = useNavigation();
    const accountNumberRef = useRef();
    const IFSCCodeRef = useRef();
    const accountHolderNameRef = useRef();

    // useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [accountNumber, setAccountNumber] = useState('');
    const [accountNumberError, setAccountNumberError] = useState('');
    const [accountHolderName, setAccountHolderName] = useState('');
    const [accountHolderNameError, setAccountHolderNameError] = useState('');
    const [accountTypes, setAccountTypes] = useState(Store.getState().Reducer.GENERAL_DATA.bank_account_types);
    const [accountTypeId, setAccountTypeId] = useState(null);
    const [accountTypeError, setAccountTypeError] = useState('');
    const [IFSCCode, setIFSCCode] = useState('');
    const [IFSCCodeError, setIFSCCodeError] = useState('');

    // callback for data 
    useEffect(() => {
        if (props.route.params.data != undefined) {
            setAccountHolderName(props.route.params.data.account_holder_name);
            setAccountTypeId(props.route.params.data.account_type);
            setAccountNumber(props.route.params.data.account_number);
            setIFSCCode(props.route.params.data.ifsc);
        }
    }, [props.route.params.data]);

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
        setAccountTypeError('');
    }, [accountTypeId]);


    // handling account type dropdown data
    const _handleAccountType = (id, status) => {
        if (status == true) {
            setAccountTypeId(id);
            setAccountTypeError('');
        }
    };

    // handling closing
    const _goBack = () => {
        navigation.goBack();
    };

    //handling the statusbar
    function FocusAwareStatusBar(props) {
        const isFocused = useIsFocused();

        return isFocused ? <StatusBar {...props} /> : null;
    }


    // validate fields
    function _validateFields() {
        let name_regex = /^(?! )[A-Za-z\s]+$/;
        if (accountNumber.length == 0) {
            setAccountNumberError('Account number is required');
            accountNumberRef.current.focus();
            return false;
        }
        if (accountTypeId == null || accountTypeId.length == 0) {
            setAccountTypeError('Account type is required');
            return false;
        }
        if (accountHolderName.length == 0) {
            setAccountHolderNameError('Account holder name is required');
            accountHolderNameRef.current.focus();
            return false;
        }
        if (name_regex.test(accountHolderName) == false) {
            setAccountHolderNameError('Enter a valid account holder name');
            accountHolderNameRef.current.focus();
            return false;
        }
        if (/^[A-Za-z]{4}\d{7}$/.test(IFSCCode).length == 0) {
            setIFSCCodeError('Enter a valid IFSC code');
            IFSCCodeRef.current.focus();
            return false;
        }
        return true;
    };

    // handling cancel button
    function _handleCancelButton() {
        navigation.goBack();
    };

    // handling save button
    function _handleSaveButton() {
        let is_valid = _validateFields();

        if (is_valid) {
            Keyboard.dismiss();
            _updateBank();
        }
    };

    // API - update bank details
    async function _updateBank() {
        let get = false;
        let api = 'profile/bank/update';
        let params = {
            account_number: accountNumber,
            account_holder_name: accountHolderName,
            account_type: accountTypeId,
            ifsc: IFSCCode,
        }

        try {
            setApiLoading(true);
            let response = await Service(get, api, params);
            // console.log(api, 'response |', response);
            if (response.status_code == 200) {
                if (response.data.mandate_url != null) {
                    navigation.replace('webview', {
                        url: response.data.mandate_url,
                        title: 'Create Mandate',
                        type: 1,
                    });
                } else {
                    navigation.goBack();
                    Toast.show({ type: 'success', text1: 'Bank details updated successfully' });
                }
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (err) {
            // console.log('err', err);
        }
    };



    return (
        <SafeAreaView style={[Styles.flexOne]}>
            {/* status bar */}
            {/* <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.MODAL} /> */}
            
            <FocusAwareStatusBar barStyle={'dark-content'} backgroundColor={COLORS.MODAL} />


            <SafeAreaView style={[Styles.flexOne, Styles.justifyFlexEnd, { backgroundColor: 'transparent' }]}
                forceInset={CONSTANTS.forceInset}>



                <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                    enabled={true}
                    style={[Styles.flexOne, Styles.justifyFlexEnd]}>

                    <View style={[Styles.backgroundColorWhite, Styles.borderTopRightRadius16, Styles.flexOne, Styles.borderTopLeftRadius16, Styles.paddingHorizontal16, Styles.maxHeightFull70, Styles.justifyFlexEnd]}>

                        {/* header and closing the modal */}
                        <View style={[Styles.row, Styles.spaceBetween, Styles.paddingVertical16]}>
                            <Text style={[Styles.manropeSemiBold, Styles.fontSize18, Styles.lineHeight23, Styles.colorRaisinBlack]}>
                                Edit bank details
                            </Text>

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                hitSlop={Styles.hitSlop5}
                                onPress={() => _goBack()}>
                                <Icon name={'close'}
                                    size={CONSTANTS.Width24}
                                    color={COLORS.THEME_BLACK} />
                            </TouchableOpacity>
                        </View>

                        <ScrollView keyboardShouldPersistTaps={'always'}
                            bounces={false}
                            showsVerticalScrollIndicator={false}
                            style={[Styles.flexOne]}
                            contentContainerStyle={[Styles.flexGrowOne]}
                            overScrollMode={'never'}>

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
                        </ScrollView>

                        {/* cancel and save button */}
                        <View style={[Styles.row, Styles.backgroundColorWhite, Styles.paddingVertical16, Styles.spaceBetween, Styles.justifyFlexEnd]}>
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

                {/* toast */}
                <ToastView />
            </SafeAreaView>
        </SafeAreaView>
    )
}