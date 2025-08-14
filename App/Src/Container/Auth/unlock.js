/*
 *   File : unlock.js
 *   Author URI : https://evoqins.com
 *   Description : Unlock screen where the customer can enter PIN and 
 *   Integrations : react-native-encrypted-storage, react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef } from "react";
import { View, Text, KeyboardAvoidingView, ScrollView, Platform, StatusBar, Keyboard, TouchableOpacity, BackHandler, ActivityIndicator, Alert } from 'react-native'
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";
import EncryptedStorage from 'react-native-encrypted-storage';
import Toast from 'react-native-toast-message';

//manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Authbanner } from "../../Components/Banner";
import { PrimaryButton } from "../../Components/Button";
import { OtpInput } from "../../Components/FormElement";
import { ToastView } from "../../Components/Toast";
import { Service } from "../../../Service";
import { Store } from "../../../Store";
import { _getSignupProgress } from "../../../Helper";

export default function Unlock(props) {

    // navigation declaration
    const navigation = useNavigation();

    // reference declaration
    const pinRef = useRef();

    // useStates declaration
    const [screenLoading, setScreenLoading] = useState(true);
    const [pin, setPin] = useState('');
    const [pinError, setPinError] = useState('');
    const [invalidPin, setInvalidPin] = useState(false);        //? //? boolean-variable => handle clear pin-Input-field
    const [apiLoading, setApiLoading] = useState(false);
    const [goBackStatus, setGoBackNavigation] = useState(false);
    const [authToken, setAuthToken] = useState(props.route.params?.token ? props.route.params?.token : null);
    
    useEffect(() => {
        let refresh_token = props.route.params.token;
        _validateRefreshToken(refresh_token);

        // preventing hardware back button when api is in progress
        const backAction = () => {
            let is_logged_in = props.route.params.isLoggedIn != undefined ? props.route.params.isLoggedIn : false;
            if (goBackStatus == true) {
                setGoBackNavigation(false);
                return false
            } else {
                return is_logged_in;
            }
        };

        const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);

        return () => backHandler.remove();
    }, [goBackStatus]);

    useEffect(() => {
        setPinError('');
        if (pin.length === 4) {
            Keyboard.dismiss();
            // _handlePrimaryButton();  //? uncommented to trigger submit flow on pin.length is 4
        }
    }, [pin]);

    // callback - reset invalid pin variable
    useEffect(() => {
        if (invalidPin === true) {
            setTimeout(() => {
                setInvalidPin(false);
            }, 900);
        }
    }, [invalidPin]);

    //handling set pin
    const _handlePin = (status, pin) => {
        setPin(pin);
        if (status) {
            pinRef.current.blur();
        };
    };

    //validating pin
    const _validatePin = () => {
        if (pin.length != 4) {
            setPinError('Invalid PIN');
            setInvalidPin(true);    //? Clear pin-Input-field
            return false;
        }
        return true;
    };

    //handle forgot pin
    const _handleForgotPin = async () => {
        setGoBackNavigation(true);
        // await EncryptedStorage.clear();
        // Store.dispatch({ type: 'RESET' });
        navigation.navigate('forgotPin', { isReset: true });
    };

    //handing go back
    const _goBack = () => {
        if (props.navigationEnabled == true) {
            navigation.goBack();
        }
    }

    //handling button
    const _handlePrimaryButton = () => {
        let valid = _validatePin();
        if (valid) {
            setApiLoading(true);
            _confirmPIN();
        };
    };

    // API - api to check the refresh token validation
    const _validateRefreshToken = async (refresh_token) => {
        let get = true;
        let api = 'auth/validate-refresh-token';
        let token = refresh_token;
        let params = null;

        try {
            let response = await Service(get, api, params, token);
            console.log(api, 'response |', response);

            if (response.status_code == 200) {
                setAuthToken(refresh_token);
            } else if (response.status_code == 401) {
                await EncryptedStorage.clear();
                Store.dispatch({ type: 'RESET' });
                navigation.replace('signIn');
            }
            setScreenLoading(false);
        } catch (err) {
            console.log('err', err);
        }
    }

    // API - Confirm PIN
    async function _confirmPIN() {
        let get = false;
        let api = 'auth/verify-pin';
        let token = authToken;
        let params = {
            pin: pin
        };

        try {
            let response = await Service(get, api, params, token);
            console.log(api, response, params);

            if (response.status_code == 200) {
                Store.dispatch({ type: 'AUTH', payload: response.data.access_token });
                Store.dispatch({ type: 'UPDATE_REFRESH_TOKEN', payload: authToken });
                await EncryptedStorage.setItem('@USER_TOKEN', authToken);
                await _getSignupProgress();
                if (props.route.params?.from == 'noInternet') {
                    navigation.navigate('home')
                } else {
                    navigation.popToTop();
                };
            } else {
                Toast.show({
                    visibilityTime: 4000,
                    autoHide: true,
                    type: 'failure',
                    text1: response.message,
                    onPress: () => { Toast.hide() },
                });
                setInvalidPin(true);
            }
            setApiLoading(false);
        } catch (err) {
            console.log('Something went wrong', err);
            setApiLoading(false);
        }
    };

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'}
                backgroundColor={COLORS.WHITE} />

            {
                screenLoading == true ? (
                    <View style={[Styles.flexOne, Styles.center]}>
                        <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                    </View>
                ) : (
                    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                        enabled={true}
                        style={[Styles.flexOne, Styles.backgroundColorWhite]}>

                        <ScrollView style={[Styles.flexOne, Styles.marginBottom24]}
                            keyboardShouldPersistTaps={'always'}
                            bounces={false}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={[Styles.flexGrowOne, Styles.spaceBetween]}
                            overScrollMode={'never'}>
                            <View style={[Styles.marginTop30]}>
                                {/* auth banner */}
                                <Authbanner image={require('../../../Assets/images/unlock-pin-banner.png')}
                                    title='Happy to see you again'
                                    description='Enter your secret pin to continue. You almost there!'
                                    imageResizMode={'contain'}
                                    navigationEnabled={props.route.params.isLoggedIn == true ? false : true} />

                                <View style={[Styles.paddingHorizontal16, Styles.marginTop16]}>

                                    <OtpInput label={'Enter your pin'}
                                        isMandatory={true}
                                        error={pinError}
                                        pinInvalid={invalidPin}     //? props to handle clear pin-Input-field
                                        inputRef={pinRef}
                                        autoFocus={true}
                                        onChangeValue={_handlePin} />
                                </View>
                            </View>
                        </ScrollView>

                        <View style={[Styles.paddingHorizontal16, Styles.marginBottom16]}>
                            {/* continue button  */}
                            <PrimaryButton label='Continue'
                                loading={apiLoading}
                                type={2}
                                onPress={_handlePrimaryButton} />

                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.justifyCenter, Styles.marginTop16]}>
                                <TouchableOpacity style={[Styles.row, Styles.marginRight4]}
                                    onPress={() => _handleForgotPin()}>
                                    <Text style={[Styles.colorPrimary, Styles.fontSize12, Styles.manropeBold, Styles.lineHeight26]}>
                                        Forgot PIN?
                                    </Text>
                                </TouchableOpacity>
                                <View style={[Styles.row]}>
                                    <Text style={[Styles.colorBlackTheme, Styles.fontSize12, Styles.manropeBold, Styles.lineHeight26]}>
                                        Need Support
                                    </Text>
                                </View>
                            </View>

                            {/* toast component */}
                            <ToastView />
                        </View>
                    </KeyboardAvoidingView>
                )
            }

        </SafeAreaView>
    )
};