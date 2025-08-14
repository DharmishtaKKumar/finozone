/*
 *   File : signup.js
 *   Author URI : https://evoqins.com
 *   Description : signup screen
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useState, useRef, useEffect } from "react";
import { View, Text, KeyboardAvoidingView, ScrollView, Platform, StatusBar, Keyboard, TouchableOpacity } from 'react-native'
import SafeAreaView from 'react-native-safe-area-view';
import Toast from 'react-native-toast-message';
import { useNavigation } from "@react-navigation/native";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Authbanner } from "../../Components/Banner";
import { PrimaryButton } from "../../Components/Button";
import { CustomTextInput, PhoneTextInput } from "../../Components/FormElement";
import { Service } from "../../../Service";
import { ToastView } from "../../Components/Toast";

export default function SignUp(props) {

    //navigation declaration
    const navigation = useNavigation();

    // reference declaration
    const nameRef = useRef();
    const phoneRef = useRef();

    // useStates declaration
    const [name, setName] = useState('');
    const [phone, setPhone] = useState(props.route.params != undefined ? props.route.params.phone.toString() : '');
    const [nameError, setNameError] = useState('');
    const [phoneError, setPhoneError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [apiLoading, setApiLoading] = useState(false);

    useEffect(() => {
        setNameError('');
    }, [name]);

    useEffect(() => {
        setPhoneError('');
    }, [phone]);

    // Text input functions for focus
    const _onFocusAnimation = data => {
        setFocusId(data);
    };

    //handling phone inputs
    const _handlePhone = (value) => {
        if (value.length == 10) {
            phoneRef.current.blur();
        }
        setPhone(value);
    };

    // inputs validation
    const _validateInputs = () => {
        // const name_regex = /^[-a-zA-Z]+(\s+[-a-zA-Z]+)*$/;
        let phone_regex = /^[6-9]\d{9}$/gi;
        if (name.length == 0) {
            setNameError('Name is required');
            return false;
        } else if (name.length <= 1) {
            setNameError('Enter a valid name');
            return false;
        } else if (/^[a-zA-Z ]+$/.test(name) == false) {
            setNameError('Enter a valid name');
            return false;
        } else if (phone.length == 0) {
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

    //navigating to signin
    const _navigateToSignIn = () => {
        navigation.navigate('signIn');
    };

    // function - handle get otp
    const _handlePrimaryButton = () => {
        Keyboard.dismiss();
        let valid = _validateInputs();

        if (valid) {
            if (apiLoading == false) {
                setApiLoading(true);
                _login();
            }
        }
    };

    // API - auth login
    async function _login() {
        let country_code = '+91';
        let get = false;
        let api = 'auth/get-signin-otp';
        let token = null;
        let params = {
            name: name,
            country_code: country_code,
            phone_number: phone,
            type: null,
        };

        try {
            let response = await Service(get, api, params, token, true);
            console.log(api, 'SIGNUP', response, params);
            if (response.status_code == 200) {
                navigation.navigate('verifyOtp', {
                    phone: phone,
                    isLogin: true,
                    isReset: false
                });
            } else if (response.status_code == 400) {
                if (response.data.flow == 'LOGIN') {
                    navigation.navigate('signIn', { phone: phone });
                } else {
                    Toast.show({ type: 'failure', text1: response.message });
                }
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
            <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.WHITE} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorWhite]}>

                <ScrollView style={[Styles.flexOne,Styles.marginBottom24]}
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[Styles.flexGrowOne, Styles.spaceBetween]}
                    overScrollMode={'never'}>

                    <View>
                        {/* auth banner */}
                        <Authbanner image={require('../../../Assets/images/login-banner.png')}
                            title='Welcome'
                            description='Create your MFnxt account'
                            imageResizMode={'contain'}
                            navigationEnabled={true} />

                        <View style={[Styles.paddingHorizontal16, Styles.marginTop16]}>

                            {/* name input */}
                            <CustomTextInput label='Enter your name'
                                isMandatory={true}
                                value={name}
                                error={nameError}
                                inputRef={nameRef}
                                keyboardType={'default'}
                                returnKeyType={'next'}
                                placeHolder='John Honai'
                                onFocus={() => _onFocusAnimation('name')}
                                autoCapitalize={'words'}
                                autoFocus={true}
                                onSubmitEditing={() => phoneRef.current.focus()}
                                onChangeText={val => {
                                    setName(val);
                                }} />

                            {/* phone input */}
                            <PhoneTextInput label={'Mobile number'}
                                isMandatory={true}
                                value={phone}
                                phone_country_code={true}
                                editable={true}
                                inputRef={phoneRef}
                                placeholder={'9876543210'}
                                error={phoneError}
                                onChangeStatus={true}
                                onChangeValue={_handlePhone} />
                        </View>
                    </View>
                </ScrollView>

                <View style={[Styles.paddingHorizontal16]}>
                    {/* continue button  */}
                    <PrimaryButton label='Get OTP'
                        loading={apiLoading}
                        type={2}
                        onPress={_handlePrimaryButton} />

                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingBottom24, Styles.paddingTop16, Styles.justifyCenter]}>
                        <View style={[Styles.row, Styles.marginRight4]}>
                            <Text style={[Styles.colorBlackTheme, Styles.fontSize12, Styles.manropeBold, Styles.lineHeight26]}>
                                Already have an account?
                            </Text>
                        </View>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _navigateToSignIn()}>
                            <Text style={[Styles.colorPrimary, Styles.fontSize12, Styles.manropeBold, Styles.lineHeight26]}>
                                Signin
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </KeyboardAvoidingView>
            <ToastView />
        </SafeAreaView>
    );
};