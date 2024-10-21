/*
 *   File : verify-otp-modal.js
 *   Author URI : https://evoqins.com
 *   Description : modal component for verify otp 
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState, useEffect, createRef } from "react";
import { View, Text, TouchableOpacity, Modal, TouchableWithoutFeedback, KeyboardAvoidingView, Keyboard } from 'react-native';
import { useNavigation } from "@react-navigation/native";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { OtpInput } from "../FormElement";
import { LineButton, PrimaryButton } from "../Button";
import { Service } from "../../../Service";
import Toast from "react-native-toast-message";

export default function VerifyOtpModal(props) {

        // navigation declarations
        const navigation = useNavigation();
        
    //create Ref variable
    const otpRef = createRef();

    //useState variables
    const [visible, setVisible] = useState(props.show);
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [second, setSecond] = useState(0);
    const [keyBoardOffsetHeight, setKeyboardOffsetHeight] = useState(0);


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
        setSecond(30);
    }, []);

    useEffect(() => {
        setVisible(props.show);
    }, [props.show]);

    // Set timer
    useEffect(() => {
        if (second > 0) {
            setTimeout(() => setSecond(second - 1), 1000);
        }
    }, [second]);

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
    const _handleResend = () => {
        setSecond(30);
        _handleResendOtp();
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

    //Function to submit the otp button
    const _handleSubmitOtp = (status) => {
        if (status == true) {
        let valid = _validateFields();
        if(valid == true) {
            Keyboard.dismiss();
            _verifyEmail(otp);
                // props.onSubmit(otp);
            }
        }
    }

    // API - Api to verify the email
    const _verifyEmail = async (otp) => {
        let api = 'kyc/verify-email';
        let is_get = false;
        let params = {
            email_otp: otp
        }
        try {
            var response = await Service(is_get, api, params);
            console.log(api, 'response :::', JSON.stringify(response), params);
            if (response.status_code == 200) {
                setVisible(false);
                navigation.navigate('webview', {
                    url: response.data.kyc_registration_url,
                    type: 2,
                });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                // console.log('failure');
            }
        }
        catch (error) {
            console.log('error ::', error);
        }
    }

       // API - Api to resend the otp
    const _handleResendOtp = async () => {
        let api = 'kyc/resend-otp';
        let is_get = false;
        let params = {
            email: props.emailId
        }
        try {
            var response = await Service(is_get, api, params);
            console.log(api, 'response :::', JSON.stringify(response), params);
            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: response.message });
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
            transparent
            visible={visible}
            onRequestClose={() => null}>

            <TouchableWithoutFeedback>
                <View style={[Styles.flexGrowOne, Styles.backgroundColorModal]} />
            </TouchableWithoutFeedback>

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={Platform.OS === 'ios' ? true : keyBoardOffsetHeight != 0}
                style={[Styles.flexOne, Styles.backgroundColorBlur]}
                keyboardShouldPersistTaps={'always'}>

            <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorModal]}>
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
                        An OTP has been sent to your registered mobile number.
                    </Text>

                    <OtpInput label={'Enter your OTP'}
                        isMandatory={true}
                        error={otpError}
                        inputRef={otpRef}
                        autoFocus={true}
                        onChangeValue={_handleOtp} />

                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginHorizontal16]}>
                        <View>
                            {
                                (second > 0) ?
                                    <Text style={[Styles.manropeRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorLightBlack, Styles.textAlignCenter]}>
                                        Time remaining {second} {(second > 1) ? 'seconds' : 'second'}
                                    </Text>
                                    :
                                    null
                            }
                        </View>

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            disabled={second > 0}
                            onPress={() => _handleResend(false)}>
                            <Text style={[Styles.manropeSemiBold, Styles.fontSize14, Styles.lineHeight26, Styles.underLine, Styles.paddingRight16, (second > 0) ? Styles.colorLightBlack : Styles.colorPrimary]}>
                                Re-send OTP
                            </Text>
                        </TouchableOpacity>
                    </View>

                    <View style={[ Styles.backgroundColorWhite, Styles.row,  Styles.marginTop16]}>
                        <View style={[Styles.flexOne, Styles.marginRight8]}>
                            <LineButton label={'Cancel'}
                                color={COLORS.PRIMARY_COLOR}
                                onPress={() => _handleCancelOtp(false)} />
                        </View>
                        <View style={[Styles.flexOne, Styles.marginlRight8]}>
                            <PrimaryButton label='Submit'
                                type={2}
                                onPress={() => _handleSubmitOtp(true)} />
                        </View>
                    </View>
                </View>
            </View>
            </KeyboardAvoidingView>
        </Modal>
    )
}