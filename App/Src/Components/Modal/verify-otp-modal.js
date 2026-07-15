/*
 *   File : verify-otp-modal.js
 *   Author URI : https://evoqins.com
 *   Description : modal component for verify otp 
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState, useEffect, createRef, useRef } from "react";
import { View, Text, TouchableOpacity, Modal, TouchableWithoutFeedback, KeyboardAvoidingView, Keyboard, Platform } from 'react-native';
import { useNavigation } from "@react-navigation/native";
import { openInbox } from "react-native-email-link";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { OtpInput } from "../FormElement";
import { LineButton, PrimaryButton } from "../Button";
import Toast from "react-native-toast-message";
import { toastConfig } from "../../../Navigator/router";
import { _sendAuthenticationOtp } from "../../../Helper";
import { Service } from "../../../Service";
import { SafeAreaView } from "react-native-safe-area-context";

export default function VerifyOtpModal(props) {

    // navigation declarations
    const navigation = useNavigation();

    //create Ref variable
    const otpRef = createRef();

    //useState variables
    const [visible, setVisible] = useState(props.show);
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [invalidOtp, setInvalidOtp] = useState(false);
    const [second, setSecond] = useState(0);
    const [keyBoardOffsetHeight, setKeyboardOffsetHeight] = useState(0);
    const [timer, setTimer] = useState(30);
    const [modalLoader, setModalLoader] = useState(false);

    useEffect(() => {
        const keyboardWillShowListener = Keyboard.addListener("keyboardDidShow", (e) => {
            setKeyboardOffsetHeight(e.endCoordinates.height);
        });
        const keyboardWillHideListener = Keyboard.addListener("keyboardDidHide", () => {
            setKeyboardOffsetHeight(0);
        });
        return () => {
            keyboardWillHideListener.remove();
            keyboardWillShowListener.remove();
        };
    }, []);

    useEffect(() => {
        if (props.type != 'email') {
            _getOtp();
        }
    }, [props.type]);

    // resend timer
    useEffect(() => {
        if (timer > 0) {
            setTimeout(() => setTimer(timer - 1), 1000);
        }
    }, [timer]);

    useEffect(() => {
        setVisible(props.show);
    }, [props.show]);

    //Function to handle the otp
    const _handleOtp = (status, data) => {
        setOtpError('');
        if (status == true) {
            setOtp(data);
        } else {
            setOtp('');
        }
    }

    //Function to handle the close button
    const _onClose = (status) => {
        props.onClose(status);
    }

    //Function to handle the resend button
    const _handleResend = (status) => {
        Keyboard.dismiss();
        // setSecond(30);
        if (props.type != 'email') {
            _handleResendOTP();
        } else {
            // setSecond(30);
            _handleResendEmailOtp();
        }
    }

    //Function to validate the otp
    function _validateFields() {
        if (otp.length != 4) {
            setOtpError('Please enter a valid OTP')
            return false;
        }
        return true;
    }

    //Function to cancel the otp
    const _handleCancelOtp = (status) => {
        props.onClose(status);
    }

    // Open the device's mail app to its INBOX (not compose) — the email OTP
    // is emailed, not sent over SMS, and users were waiting for an SMS.
    // iOS: try Gmail directly first (most users), falling back to a picker
    // of whatever mail apps are actually installed if Gmail isn't one of them.
    // Android: react-native-email-link uses a native ACTION_MAIN +
    // CATEGORY_APP_EMAIL intent — there's no per-app targeting on Android,
    // but this already opens Gmail directly on the vast majority of devices
    // since it's the default/only mail app there.
    const _openMail = async () => {
        try {
            if (Platform.OS === 'ios') {
                try {
                    await openInbox({ app: 'gmail' });
                } catch (e) {
                    await openInbox();
                }
            } else {
                await openInbox();
            }
        } catch (e) {
            Toast.show({ type: 'failure', text1: 'Please open your email app to view the OTP' });
        }
    }

    //Function to submit the otp button
    const _handleSubmitOtp = (status, otp) => {
        Keyboard.dismiss();
        let valid = _validateFields();
        if (status == true) {
            if (valid == true) {
                if (props.type != 'email') {
                    props.onSubmit(otp);
                } else {
                    _verifyEmail(otp);
                }
            }
        }
    }

    // handle resend otp
    const _getOtp = async () => {
        setTimer(30);
        let params = {
            type: props.type
        }
        let otp_response = await _sendAuthenticationOtp(params);
        console.log('otp _getOtp ::::', JSON.stringify(otp_response));
        if (otp_response.status == true) {
            Toast.show({ type: 'success', text1: 'Otp has sent successfully' });
        } else {
            Toast.show({ type: 'failure', text1: otp_response.message });
        }
    }

    // handle resend otp
    const _handleResendOTP = async () => {
        setTimer(30);
        let params = {
            type: props.type
        }
        let otp_response = await _sendAuthenticationOtp(params);
        console.log('resend otp ::::', JSON.stringify(otp_response));

        if (otp_response.status == true) {
            Toast.show({ type: 'success', text1: 'Otp re-sent successfully' });
        } else {
            Toast.show({ type: 'failure', text1: otp_response.message });
        }
    }

    // API - Api to verify the email
    const _verifyEmail = async (otp) => {
        setModalLoader(true);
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
                    console.log('23');
                    setVisible(false);
                    setModalLoader(false);
                    navigation.navigate('addressDetail');
                } else {
                    console.log('33');
                    setVisible(false);
                    setModalLoader(false);
                    navigation.navigate('addressDetail');
                }
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setModalLoader(false);
            }
        }
        catch (error) {
            console.log('error ::', error);
            // setApiLoading(false);
            setModalLoader(false);
        }
    }

    // API - Api to resend the otp
    const _handleResendEmailOtp = async (status) => {
        setTimer(30);
        let api = 'kyc/resend-otp';
        let is_get = false;
        let params = {
            email: props.emailId
        }
        try {
            var response = await Service(is_get, api, params);
            console.log(api, 'resend otp response :::', JSON.stringify(response), params);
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
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent={true}
            visible={visible}
            onRequestClose={() => null}>

            <TouchableWithoutFeedback onPress={() => _onClose(true)}>
                <View style={[Styles.flexOne, Styles.backgroundColorModal]} />
            </TouchableWithoutFeedback>

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={Platform.OS === 'ios' ? true : keyBoardOffsetHeight != 0}
                style={[Styles.flexOne, Styles.backgroundColorBlur]}
                keyboardShouldPersistTaps={'always'}>

                <SafeAreaView style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorModal]} edges={[]}>
                    <View style={[Styles.backgroundColorWhite, Styles.paddingHorizontal16, Styles.paddingVertical24, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>
                        <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
                            <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize18, Styles.lineHeight24]}>
                                Enter OTP
                            </Text>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.heightWidth22, Styles.borderRadius30, Styles.backgroundColorGreyGradient, Styles.center]}
                                onPress={() => _onClose(true)}>
                                <Icon name={'close'}
                                    size={CONSTANTS.Width16}
                                    color={COLORS.THEME_BLACK} />
                            </TouchableOpacity>
                        </View>

                        <Text style={[Styles.manropeRegular, Styles.fontSize14, Styles.lineHeight19, Styles.colorLightBlack, Styles.marginVertical16]}>
                            {props.type == 'email'
                                ? `We've sent a 4-digit OTP to your email${props.emailId ? ` (${props.emailId})` : ''}. Please check your inbox — it's sent to your email, not SMS.`
                                : 'An OTP has been sent to your registered mobile number.'}
                        </Text>

                        {props.type == 'email' && (
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom16]}
                                onPress={_openMail}>
                                <Text style={[Styles.manropeSemiBold, Styles.fontSize14, Styles.lineHeight19, Styles.colorPrimary, Styles.underLine]}>
                                    Open email app
                                </Text>
                            </TouchableOpacity>
                        )}

                        <OtpInput label={'Enter your OTP'}
                            isMandatory={true}
                            error={otpError}
                            inputRef={otpRef}
                            onFocus={false}
                            autoFocus={true}
                            pinInvalid={invalidOtp}
                            onChangeValue={_handleOtp} />

                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween]}>
                            <View>
                                {
                                    (timer > 0) ?
                                        <Text style={[Styles.manropeRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorLightBlack, Styles.textAlignCenter]}>
                                            Time remaining {timer} {(timer > 1) ? 'seconds' : 'second'}
                                        </Text>
                                        :
                                        null
                                }
                            </View>

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                disabled={timer > 0}
                                onPress={() => _handleResend(false)}>
                                <Text style={[Styles.manropeSemiBold, Styles.fontSize14, Styles.lineHeight26, Styles.underLine, Styles.paddingRight16, (timer > 0) ? Styles.colorLightBlack : Styles.colorPrimary]}>
                                    Re-send OTP
                                </Text>
                            </TouchableOpacity>
                        </View>

                        <View style={[Styles.backgroundColorWhite, Styles.row, Styles.marginTop16,]}>
                            <View style={[Styles.flexOne, Styles.marginRight8]}>
                                <LineButton label={'Cancel'}
                                    color={COLORS.PRIMARY_COLOR}
                                    onPress={() => _handleCancelOtp(false)} />
                            </View>
                            <View style={[Styles.flexOne]}>
                                <PrimaryButton label='Submit'
                                    type={2}
                                    loading={props.apiLoader ? props.apiLoader : modalLoader}
                                    onPress={() => _handleSubmitOtp(true, otp)} />
                            </View>
                        </View>
                    </View>
                </SafeAreaView>


                <Toast position='bottom'
                    bottomOffset={20}
                    config={toastConfig}
                    autoHide={true}
                    onPress={() => Toast.hide()} />
            </KeyboardAvoidingView>
        </Modal>
    )
}