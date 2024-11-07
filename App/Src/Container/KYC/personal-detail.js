/*
 *   File : personal-detail.js
 *   Author URI : https://evoqins.com
 *   Description : personal details screen
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef } from "react";
import { View, Text, KeyboardAvoidingView, ScrollView, Platform, StatusBar, ActivityIndicator, Keyboard } from 'react-native'
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { PrimaryButton } from "../../Components/Button";
import { CustomTextInput, RadioGroup, CustomDatePicker } from "../../Components/FormElement";
import { CustomNavBar } from "../../Components/Header";
import { KYCStepsCard } from "../../Components/Card";
import { Store } from "../../../Store";
import { _getAge } from "../../../Helper/converter";
import { Service } from "../../../Service";
import { _getSignupProgress, _getGeneralData } from "../../../Helper";
import { ToastView } from "../../Components/Toast";
import { PhoneTextInput } from "../../Components/FormElement";
import { VerifyOtpModal } from "../../Components/Modal";

export default function PersonalDetail() {

    // navigation declarations
    const navigation = useNavigation();

    const USER_DETAIL = Store.getState().Reducer.USER_DATA;

    // reference declarations
    const nameRef = useRef();
    const panRef = useRef();
    const dateOfBirthRef = useRef();
    const emailRef = useRef();
    const phoneRef = useRef();

    // useState declarations
    const [apiLoading, setApiLoading] = useState(false);
    const [screenLoading, setScreenLoading] = useState(false);
    const [isKycCompleted, setIsKycCompleted] = useState(null);
    const [isInitialStep, setIsInitialStep] = useState(false);
    const [maxDate, setMaxDate] = useState('');
    const [name, setName] = useState('');
    const [nameError, setNameError] = useState('');
    const [panNumber, setPanNumber] = useState('');
    const [panNumberError, setPanNumberError] = useState('');
    const [phone, setPhone] = useState(USER_DETAIL.phone.number ? USER_DETAIL.phone.number : '');
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [dateOfBirthError, setDateOfBirthError] = useState('');
    const [minorStatus, setMinorStatus] = useState(false);
    const [genderData, setGenderData] = useState([]);
    const [genderId, setGenderId] = useState(null);
    const [genderIdError, setGenderIdError] = useState('');
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');
    const [isEmailVerified, setIsEmailVerified] = useState(false);
    const [otpModalVisible, setOtpModalVisible] = useState(false);
    const [emailOtp, setEmailOtp] = useState('');
    const [keyBoardOffsetHeight, setKeyboardOffsetHeight] = useState(0);

    useEffect(() => {
        let today = new Date();
        let year = today.getFullYear() - 18;
        let month = today.getMonth();
        let day = today.getDate();
        var hours = today.getHours() - 6;
        var min = today.getMinutes() - 30;
        var sec = today.getSeconds();
        let max_date = new Date(year, month, day, ' ', hours, min, sec);
        setMaxDate(max_date);
    }, []);

    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            _updateDetails();
        });
        return subscribe;
    }, [navigation]);

    // clearing errors
    useEffect(() => {
        setNameError('');
    }, [name]);

    useEffect(() => {
        setPanNumberError('');
    }, [panNumber]);

    useEffect(() => {
        setEmailError('');
    }, [email]);

    useEffect(() => {
        setGenderIdError('');
    }, [genderId]);


    // updating signup progress details
    const _updateDetails = async () => {
        setScreenLoading(false);
        let general_data = await _getGeneralData();
        if (general_data.status == true) {
            setGenderData(general_data.data.genders);
            setGenderId(general_data.data.genders[0].id);
        }

        await _getSignupProgress();
        let data = Store.getState().Reducer.SIGNUP_PROGRESS;
        if (data['status'] != 'LOGGED_IN') {
            setPanNumber(data.pan != null ? data.pan : '');
            setDateOfBirth(data.dob != null ? data.dob : '');
            setGenderId(data.gender_id != null ? data.gender_id : genderData[0].id);
            setEmail(data.email != null ? data.email : '');
        }
        setName(data.name);
        setIsKycCompleted(data.is_kyc_compliant != null ? data.is_kyc_compliant : false);
        setIsInitialStep(data.pan == null ? true : false);
        setIsEmailVerified(data.is_email_verified);
        // if pan is not recorded in the signup progress then 3 steps is assigned
        // if pan is recorded, based on the is_kyc_complaint value steps will be assigned
        setScreenLoading(false);
    };

    // handling gender selection
    const _handleGenderSelection = (id) => {
        setGenderId(id);
    }

    // confirmation of date
    const _handleUpdateDOB = (type, data) => {
        setDateOfBirthError('');
        setDateOfBirth(data.string);

        let age = _getAge(data.date);  // checking minor status
        if (age < 18) {
            setMinorStatus(true)
        } else {
            setMinorStatus(false);
        }
    }

    // validating all the fields
    const validateFields = () => {
        const pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}/;
        let phone_regex = /^[6-9]\d{9}$/gi;
        if (panNumber.length == 0) {
            setPanNumberError('PAN number is required');
            panRef.current.focus();
            return false;
        }
        if (panNumber.length != 10) {
            setPanNumberError('Enter a valid PAN number');
            panRef.current.focus();
            return false;
        }
        if (!pan_regex.test(panNumber)) {
            setPanNumberError('Enter a valid PAN number');
            panRef.current.focus();
            return false;
        }
        if (email.length == 0) {
            setEmailError('Email is required');
            emailRef.current.focus();
            return false;
        }
        if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/.test(email)) {
            setEmailError('Invalid email');
            emailRef.current.focus();
            return false;
        }
        return true;
    };

    // API - api to save the details entered
    const _handlePrimaryButton = async () => {
        const is_valid = validateFields();
        Keyboard.dismiss();
        if (is_valid == true) {
            _checkPan();
            // setOtpModalVisible(true);
            // navigation.navigate('kyc-status', {
            //     kycStatus: 'success',
            //     data: {
            //         panNumber: panNumber,
            //         email: email,
            //         phone: phone
            //     }
            // });
        }
    };

    const _handleCloseOtpModal = (status) => {
        setOtpModalVisible(status);
    }

    // API - Api to check the kyc pan
    const _checkPan = async () => {
        let api = 'kyc/check-pan';
        let is_get = false;
        let params = {
            pan: panNumber,
            email: email
        }
        try {
            var response = await Service(is_get, api, params);
            console.log(api, 'response :::', JSON.stringify(response), params);
            if (response.status_code == 200) {
                if (response.data.is_email_verified == false) {
                    setOtpModalVisible(true);
                } else {
                    navigation.navigate('webview', {
                        url: response.data.kyc_registration_url,
                        type: 2,
                    });
                }
                setApiLoading(false);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setApiLoading(false);
            }
        }
        catch (error) {
            console.log('error ::', error);
            setApiLoading(false);
        }
    }

    // API - Api to verify the email
    const _verifyEmail = async (otp) => {
        console.log('_verifyEmail ::', otp);
        let api = 'kyc/verify-email';
        let is_get = false;
        let params = {
            email_otp: otp
        }
        try {
            var response = await Service(is_get, api, params);
            console.log(api, 'response :::', JSON.stringify(response), params);
            if (response.status_code == 200) {
                if (response.data.kyc_registration_url != null) {
                    setOtpModalVisible(false);
                    // navigation.navigate('webview', {
                    //     url: response.data.kyc_registration_url,
                    //     type: 2,
                    // });
                    navigation.navigate('addressDetail');
                } else {
                    setOtpModalVisible(false);
                    navigation.navigate('addressDetail');
                    console.log(' kyc_registration_url is null :::');
                }

            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setEmailOtp('');
            }
            setApiLoading(false);
        }
        catch (error) {
            console.log('error ::', error);
            setApiLoading(false);
        }
    }

    // API - Api to resend the otp
    const _handleResendOtp = async () => {
        let api = 'kyc/resend-otp';
        let is_get = false;
        let params = {
            email: email
        }
        try {
            var response = await Service(is_get, api, params);
            console.log(api, 'response :::', JSON.stringify(response), params);
            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: 'OTP sent successfully' });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            console.log('error ', error);
        }
    }
    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'}
                backgroundColor={COLORS.WHITE} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexGrowOne]}>

                {/* navigation bar */}
                <View style={[Styles.paddingHorizontal16]}>
                    <CustomNavBar navigationEnabled={true}
                        title={'Account setup'}
                        rightIcon={null} />
                </View>

                {
                    screenLoading == true ? (
                        <View style={[Styles.flexOne, Styles.center]}>
                            <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                        </View>
                    ) : (
                        <View style={[Styles.flexOne]}>
                            <ScrollView style={[Styles.flexOne]}
                                keyboardShouldPersistTaps={'always'}
                                bounces={false}
                                showsVerticalScrollIndicator={false}
                                contentContainerStyle={[Styles.paddingHorizontal16]}
                                overScrollMode={'never'}>

                                {/* progress indicator */}
                                {/* <KYCStepsCard step={1}
                                    isKycCompleted={isKycCompleted}
                                    initialSteps={isInitialStep} /> */}

                                <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize16, Styles.lineHeight24]}>
                                    Personal details
                                </Text>

                                <View style={[Styles.marginTop4, Styles.marginBottom16]}>
                                    <Text style={[Styles.manropeRegular, Styles.colorGunSmokeGrey, Styles.fontSize14, Styles.lineHeight24]}>
                                        SEBI requires us to collect this information as part of the mandatory KYC process.
                                    </Text>
                                </View>

                                {/* pan card number input */}
                                <CustomTextInput label='PAN'
                                    value={panNumber}
                                    error={panNumberError}
                                    inputRef={panRef}
                                    isMandatory={true}
                                    keyboardType={'default'}
                                    returnKeyType={'done'}
                                    placeHolder='ANFJS1231J'
                                    autoCapitalize={'characters'}
                                    maxLength={10}
                                    onSubmitEditing={() => panRef.current.blur()}
                                    onChangeText={val => {
                                        setPanNumber(val);
                                    }} />

                                <PhoneTextInput label={'Enter phone number linked with PAN'}
                                    value={phone}
                                    editable={false}
                                    isMandatory={true}
                                    inputRef={phoneRef}
                                    onChangeStatus={false} />

                                {/* email Id input */}
                                <CustomTextInput label='Email ID'
                                    value={email}
                                    error={emailError}
                                    inputRef={emailRef}
                                    isMandatory={true}
                                    keyboardType={'email-address'}
                                    returnKeyType={'done'}
                                    autoCapitalize={'none'}
                                    placeHolder='johndoe@gmail.com'
                                    onSubmitEditing={() => emailRef.current.blur()}
                                    onChangeText={val => {
                                        setEmail(val);
                                    }} />

                                {/* {
                                    isEmailVerified == false &&
                                    <Text numberOfLines={2}
                                        style={[Styles.manropeRegular, Styles.colorSecondary, Styles.fontSize12, Styles.lineHeight18]}>
                                        We will send an OTP to the email for the verification purpose.
                                    </Text>
                                } */}

                                {/* fixed height to avoid button from blocking */}

                                <View style={[Styles.row, Styles.center, Styles.backgroundColorDarkerGreen, Styles.paddingVertical12, Styles.paddingHorizontal16, Styles.borderRadius8]}>
                                    <Icon name={'confirm'}
                                        size={CONSTANTS.Width24}
                                        color={COLORS.WHITE}
                                        style={[Styles.paddingRight8]} />
                                    <Text style={[Styles.fontSize12, Styles.lineHeight18, Styles.manropeMedium, Styles.colorWhite, Styles.flexOne]}>
                                        To proceed, you'll be redirected to the NSE account opening process. This step is required to start investing through our platform.
                                    </Text>
                                </View>
                                <View style={[Styles.marginBottom16]} />
                            </ScrollView>

                            {/* primary button */}
                            <View style={[Styles.padding16]}>
                                <PrimaryButton label={'Continue'}
                                // label={'Continue to NSE'}
                                    loading={apiLoading}
                                    type={2}
                                    onPress={_handlePrimaryButton} />
                            </View>
                        </View>
                    )
                }
            </KeyboardAvoidingView>


            {
                otpModalVisible == true &&
                <VerifyOtpModal show={otpModalVisible}
                    onClose={() => _handleCloseOtpModal(false)}
                    onResendOtp={() => _handleResendOtp()}
                    onSubmit={_verifyEmail}
                />
            }

            {/* Toast view */}
            <ToastView />
        </SafeAreaView>
    )
}