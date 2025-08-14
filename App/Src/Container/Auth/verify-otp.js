/*
 *   File : verify-otp.js
 *   Author URI : https://evoqins.com
 *   Description : otp confirming screen
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef } from "react";
import { View, Text, KeyboardAvoidingView, Platform, ScrollView, StatusBar, Keyboard, TouchableOpacity } from 'react-native'
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

//manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Authbanner } from "../../Components/Banner";
import { PrimaryButton } from "../../Components/Button";
import { OtpInput } from "../../Components/FormElement";
import { Service } from "../../../Service";
import { ToastView } from "../../Components/Toast";

export default function VerifyOtp(props) {

    // navigation declaration
    const navigation = useNavigation();

    // reference declaration
    const otpRef = useRef();

    // useState declaration
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [timer, setTimer] = useState(30);
    const [phone, setPhone] = useState(props.route.params.phone);
    const [resend, setResend] = useState(false);
    const [invalidPin, setInvalidPin] = useState(false);        //? //? boolean-variable => handle clear pin-Input-field
    
    useEffect(() => {
        setOtpError('');
        if (otp.length == 4) {
            // _handlePrimaryButton();
        }
    }, [otp]);

    // resend timer
    useEffect(() => {
        if (timer > 0) {
            setTimeout(() => setTimer(timer - 1), 1000);
        } else {
            setResend(true);
        }
    }, [timer]);

    useEffect(() => {
        if (resend == 'RESEND') {
            setInvalidPin(true);

            if (props.route.params.isLogin == true) {
                _resendNewSigninOtp(true);
            } else if (props.route.params.isReset == true) {
                _resendNewSigninOtp(false)
            } else {
                _resendNewSignupOtp();
            }

        }
    }, [resend]);

    // callback - reset invalid pin variable
    useEffect(() => {
        if (invalidPin === true) {
            setTimeout(() => {
                setInvalidPin(false);
            }, 900);
        }
    },[invalidPin]);

    //handling resend otp
    const _resendOTP = () => {
        setResend('RESEND');
        setTimer(30);
    };

    //validation
    const _validateField = () => {
        if (otp.length == 0) {
            setOtpError('OTP cannot be empty')
            return false;
        } else if (otp.length != 4) {
            setOtpError('Invalid OTP');
            setInvalidPin(true);
            return false;
        }
        return true;
    };

    //handling otp 
    const _handleOTP = (status, otp) => {
        setOtp(otp);
        if (status) {
            otpRef.current.blur();
        }
    };

    // handle get otp
    const _handlePrimaryButton = () => {
        if (!apiLoading) {
            let valid = _validateField();
            if (valid) {
                setApiLoading(true);
                Keyboard.dismiss();
                _verifyOtp();
            } else {
                setApiLoading(false);
            }
        }
    };

    // API - resend signup
    async function _resendNewSignupOtp() {
        let country_code = '+91';
        let get = false;
        let api = 'auth/get-signin-otp';
        let token = null;
        let params = {
            country_code: country_code,
            phone_number: phone,
            name: props.route.params.name,
            type: true ? resend : 'RESET'
            // type: resend
        };

        try {
            let response = await Service(get, api, params, token);
            console.log(api, 'VERIFY OTP', response, params);
            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: 'OTP has send successfully' })
            } else {
                Toast.show({ type: 'failure', text1: 'failure' })
            }
        } catch (err) {
            // console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    };

    // API - resend login
    async function _resendNewSigninOtp() {
        let country_code = '+91';
        let get = false;
        let api = 'auth/get-login-otp';
        let token = null;
        let params = {
            country_code: country_code,
            phone_number: phone,
            type: true ? resend : 'RESET'
        };

        try {
            let response = await Service(get, api, params, token);
            console.log(api, 'VERIFY OTP', response , params);
            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: 'OTP has send successfully' })
            } else {
                Toast.show({ type: 'failure', text1: 'failure' })
            }

        } catch (err) {
            // console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    };

    // API - Verify otp
    async function _verifyOtp() {
        let country_code = '+91';
        let get = false;
        let api = 'auth/verify-phone-otp';
        let token = null;
        let params = {
            country_code: country_code,
            phone_number: phone,
            otp: otp,
            type: props.route.params.isReset ? 'RESET' : null
        };
        try {
            let response = await Service(get, api, params, token, true);
            console.log('verify phone otp --->', response, params);
            
            // let refresh_token = response.data.refresh_token;
            if (response.status_code == 200) {
                if (response.data.is_auth_configured == true) {
                    if (props.route.params.isReset == false) {
                        navigation.replace('unlock', {
                            'phone': phone,
                            'isReset': false,
                            'token': response.data.refresh_token
                        });
                        return;
                    }
                    navigation.replace("configurePin", { 'token': response.data.refresh_token });
                } else {
                    navigation.replace("configurePin", { 'token': response.data.refresh_token });
                }
            }
            else {
                Toast.show({ type: 'failure', text1: response.message });
                setApiLoading(false);
                setInvalidPin(true);
            }

            setTimeout(() => {
                setApiLoading(false);
            }, 500)

        } catch (err) {
            // console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    };

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'}
                backgroundColor={COLORS.WHITE} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorWhite]}>

                <ScrollView style={[Styles.flexOne, Styles.marginBottom24]}
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[Styles.flexGrowOne, Styles.spaceBetween]}
                    overScrollMode={'never'}>

                    <View>
                        {/* auth banner */}
                        <Authbanner image={require('../../../Assets/images/otp-banner.png')}
                            title='OTP Verification'
                            description='Enter the 4 digit OTP received on your registered phone number'
                            imageResizMode={'stretch'}
                            navigationEnabled={true} />

                        <View style={[Styles.paddingHorizontal16, Styles.marginTop16]}>
                            <OtpInput label={'Enter your OTP'}
                                isMandatory={true}
                                error={otpError}
                                pinInvalid={invalidPin}     //? props to handle clear pin-Input-field
                                inputRef={otpRef}
                                autoFocus={true}
                                onChangeValue={_handleOTP} />
                        </View>
                    </View>
                </ScrollView>
                <View style={[Styles.paddingHorizontal16, Styles.marginBottom16]}>
                    {/* continue button  */}
                    <PrimaryButton label='Continue'
                        loading={apiLoading}
                        type={2}
                        onPress={_handlePrimaryButton} />

                    <View style={[Styles.row, Styles.paddingHorizontal68, Styles.textAlignCenter, Styles.spaceBetween, Styles.justifyCenter, Styles.alignItemsCenter, Styles.justifyCenter, Styles.marginTop16]}>
                        <View style={[Styles.flexTwo, Styles.textAlignCenter, Styles.justifyCenter, Styles.alignItemsCenter]}>
                            <TouchableOpacity
                                activeOpacity={CONSTANTS.activeOpacity}
                                disabled={resend == false}
                                onPress={() => _resendOTP()}>
                                <Text style={[Styles.colorPrimary, Styles.fontSize12, Styles.manropeBold, Styles.lineHeight26]}>
                                    Re-send OTP
                                </Text>
                            </TouchableOpacity>
                        </View>
                        {
                            timer > 0 &&
                            <View style={[Styles.width70, Styles.flexTwo]}>
                                <Text style={[Styles.colorBlackTheme, Styles.fontSize12, Styles.manropeBold, Styles.lineHeight26]}>
                                    in {timer} seconds
                                </Text>
                            </View>
                        }
                    </View>
                </View>

            </KeyboardAvoidingView>
            <ToastView />
        </SafeAreaView >
    );
};