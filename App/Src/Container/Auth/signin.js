/*
 *   File : signin.js
 *   Author URI : https://evoqins.com
 *   Description : signin screen
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef, Fragment } from "react";
import { View, Text, StatusBar, KeyboardAvoidingView, ScrollView, TouchableOpacity, Keyboard } from "react-native";
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

//manual imports
import { Authbanner } from "../../Components/Banner";
import { PrimaryButton } from "../../Components/Button";
import { PhoneTextInput } from "../../Components/FormElement";
import { Service } from "../../../Service";
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { ToastView } from "../../Components/Toast";

export default function Login(props) {

    // reference declarations
    const phoneRef = useRef();
    const navigation = useNavigation();

    // useStates declarations
    const [phone, setPhone] = useState('');
    const [phoneError, setPhoneError] = useState('');
    const [apiLoading, setApiLoading] = useState(false);

    useEffect(() => {
        setPhoneError('');
        if (phone.length == 10) {
            // _handlePrimaryButton();
        }
    }, [phone]);

    //handling phone number
    const _handlePhone = (value) => {
        if (value.length == 10) {
            phoneRef.current.blur();
        }
        setPhone(value);
    };

    // phone number validation
    const _validatePhone = () => {
        let phone_regex = /^[6-9]\d{9}$/gi;
        if (phone.length == 0) {
            setPhoneError('Mobile number is required');
            return false;
        } else if (phone.length != 10) {
            setPhoneError('Enter a valid mobile number');
            return false;
        } else if (phone_regex.test(phone) == false) {
            setPhoneError('Enter a valid mobile number');
            return false;
        }
        return true;
    };

    //navigation to signup screen 
    const _navigateToSignUp = () => {
        navigation.navigate('signUp');
    };

    // handle get otp
    const _handlePrimaryButton = () => {
        if (!apiLoading) {
            let valid = _validatePhone();
            if (valid) {
                Keyboard.dismiss();
                setApiLoading(true);
                _getOTP();
            } else {
                setApiLoading(false);
            }
        }
    };

    //handing back to home
    const _goBack = () => {
        navigation.navigate('home');
    }

    /*
     * if the number is not registered with us, will navigate to 'signUp' screen from else block
     */
    // API - Get OTP
    async function _getOTP() {
        let country_code = '+91';
        let get = false;
        let api = 'auth/get-login-otp';
        let token = null;
        let params = {
            country_code: country_code,
            phone_number: phone,
            // type: props.route.params?.token
            type: null,
        };

        try {
            let response = await Service(get, api, params, token, true);
            console.log(api, 'SIGNIN', response, params);

            if (response.status_code == 200) {
                navigation.navigate('verifyOtp', {
                    phone: phone,
                    isLogin: true,
                    isReset: false
                });

            } else {
                if (response.status_code == 400) {
                    if (response.data.flow == 'SIGNUP') {
                        navigation.navigate('signUp', { phone: phone });
                        // Toast.show({ type: 'failure', text1: response.message });
                    } else {
                        Toast.show({ type: 'failure', text1: response.data.message });
                    }
                }
            }

            setTimeout(() => {
                setApiLoading(false);
            }, 500);

        } catch (err) {
            // console.log('Something went wrong while fetching data.', err);
            setApiLoading(false);
        }
    };

    return (
        <SafeAreaView style={[Styles.flexOne, , Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'}
                backgroundColor={COLORS.WHITE} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorWhite]}>

                <ScrollView style={[Styles.flexOne,Styles.marginBottom24]}
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    overScrollMode={'never'}>

                    <View style={[Styles.paddingLeft16]}>
                        <TouchableOpacity hitSlop={Styles.hitSlop5}
                            activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _goBack()}
                            style={[Styles.marginTop20]}>
                            <Icon name='arrow-left'
                                size={CONSTANTS.Width16}
                                color={COLORS.THEME_BLACK} />
                        </TouchableOpacity>
                    </View>

                    <Fragment>
                        {/* auth banner */}
                        <Authbanner image={require('../../../Assets/images/login-banner.png')}
                            title='Welcome'
                            description='Invest through MFnxt and stride to your wealth creation.'
                            imageResizMode={'contain'}
                            navigationEnabled={false} />

                        <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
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

                    </Fragment>
                </ScrollView>

            <View style={[Styles.paddingHorizontal16, Styles.paddingTop10, Styles.paddingBottom24]}>
                {/* continue button  */}
                <PrimaryButton label='Get OTP'
                    loading={apiLoading}
                    type={2}
                    onPress={_handlePrimaryButton} />

                <View style={[Styles.row, Styles.alignItemsCenter, Styles.justifyCenter, Styles.marginTop16]}>
                    <View style={[Styles.row, Styles.marginRight4]}>
                        <Text style={[Styles.colorBlackTheme, Styles.fontSize12, Styles.manropeBold, Styles.lineHeight26]}>
                            New to MFnxt?
                        </Text>
                    </View>
                    <TouchableOpacity style={[Styles.row]}
                        onPress={() => _navigateToSignUp()}>
                        <Text style={[Styles.colorPrimary, Styles.fontSize12, Styles.manropeBold, Styles.lineHeight26]}>
                            Register
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>

            </KeyboardAvoidingView>
            {/* toast component */}
            <ToastView />
        </SafeAreaView>
    );
};