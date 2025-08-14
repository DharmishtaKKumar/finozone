/*
 *   File : reset-pin.js
 *   Author URI : https://evoqins.com
 *   Description : forgot Pin screen
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useState, useRef, useEffect } from "react";
import { View, KeyboardAvoidingView, ScrollView, Platform, StatusBar, Keyboard } from 'react-native'
import SafeAreaView from 'react-native-safe-area-view';
import Toast from 'react-native-toast-message';
import { useNavigation } from "@react-navigation/native";

//manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Authbanner } from "../../Components/Banner";
import { PrimaryButton } from "../../Components/Button";
import { PhoneTextInput } from "../../Components/FormElement";
import { Service } from "../../../Service";
import { ToastView } from "../../Components/Toast";

export default function ForgotPin(props) {

    //navigation declaration
    const navigation = useNavigation();

    // reference declaration
    const phoneRef = useRef();

    // useStates declaration
    const [phone, setPhone] = useState(props.route.param != undefined ? props.route.params.phone : '');
    const [phoneError, setPhoneError] = useState('');
    const [apiLoading, setApiLoading] = useState(false);

    useEffect(() => {
        setPhoneError('');
    }, [phone]);

    //handling phone number
    const _handlePhone = (value) => {
        if (value.length == 10) {
            phoneRef.current.blur();
        }
        setPhone(value);
    };

    // inputs validation
    const _validateInputs = () => {
        let phone_regex = /^[6-9]\d{9}$/gi;
        if (phone.length == 0) {
            setPhoneError('Mobile number is required');
            return false;
        } else if (phone.length != 10) {
            setPhoneError('Enter a valid mobile number');
            return false;
        } else if (!phone_regex.test(phone)) {
            setPhoneError('Enter a valid mobile number');
            return false;
        }
        return true;
    };

    // function - handle get otp
    const _handlePrimaryButton = () => {
        let valid = _validateInputs();
        if (valid && apiLoading == false) {
            setApiLoading(true);
            _reset();
            Keyboard.dismiss();
        }
    };

    // API - auth login
    async function _reset() {
        let country_code = '+91';
        let get = false;
        let api = 'auth/get-login-otp';
        let token = null;
        let params = {
            country_code: country_code,
            phone_number: phone,
            type: 'RESET'
        };

        try {
            let response = await Service(get, api, params, token, true);
           console.log(api, 'RESET PIN', response, params);
           
            if (response.status_code == 200) {
                navigation.navigate('verifyOtp', {
                    phone: phone,
                    isLogin: false,
                    isReset: true

                });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (err) {
            setApiLoading(false);
        }
    };

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.WHITE} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={true}
                style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}>

                <ScrollView style={[Styles.flexOne, Styles.marginBottom24]}
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[Styles.flexGrowOne, Styles.spaceBetween]}
                    overScrollMode={'never'}>

                    <View>
                        {/* auth banner */}
                        <Authbanner image={require('../../../Assets/images/login-banner.png')}
                            title='Confirm your number'
                            description='Enter your registered phone number to reset your pin'
                            imageResizMode={'contain'}
                            navigationEnabled={true} />

                        <View style={[Styles.paddingHorizontal16, Styles.marginTop16]}>

                            {/* phone input */}
                            <PhoneTextInput label={'Mobile number'}
                                isMandatory={true}
                                editable={true}
                                phone_country_code={true}
                                inputRef={phoneRef}
                                placeholder={'9876543210'}
                                error={phoneError}
                                onChangeStatus={true}
                                onChangeValue={_handlePhone} />
                        </View>
                    </View>
                </ScrollView>
                <View style={[Styles.paddingHorizontal16, Styles.paddingBottom66]}>
                    {/* continue button  */}
                    <PrimaryButton label='Get OTP'
                        loading={apiLoading}
                        type={2}
                        onPress={_handlePrimaryButton} />
                </View>

            </KeyboardAvoidingView>
            <ToastView />
        </SafeAreaView>
    );
};