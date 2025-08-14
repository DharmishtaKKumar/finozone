/*
 *   File : configure-pin.js
 *   Author URI : https://evoqins.com
 *   Description : configure pin screen
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useState, useRef, useEffect } from "react";
import { View, KeyboardAvoidingView, ScrollView, Platform, StatusBar } from 'react-native'
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Authbanner } from "../../Components/Banner";
import { PrimaryButton } from "../../Components/Button";
import { OtpInput } from "../../Components/FormElement";
import { Service } from "../../../Service";
import { ToastView } from "../../Components/Toast";

export default function ConfigurePin(props) {

    // reference declaration
    const navigation = useNavigation();

    // reference declaration
    const pinInputRef = useRef();
    const confirmPinInputRef = useRef();

    // useState variables
    const [newPin, setNewPin] = useState('');
    const [confirmPin, setConfirmPin] = useState('');
    const [newPinError, setNewPinError] = useState('');
    const [confirmPinError, setConfirmPinError] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [userToken, setUserToken] = useState(props.route.params.token);

    useEffect(() => {
        setNewPinError('');
    }, [newPin]);

    useEffect(() => {
        setConfirmPinError('');
    }, [confirmPin]);

    // handling new pin
    const _handleNewPin = (status, pin) => {
        setNewPin(pin);
        if (status) {
            confirmPinInputRef.current.focus();
        }
    };

    //handling confirmation of pin
    const _handleConfirmPin = (status, pin) => {
        setConfirmPin(pin);
        if (status) {
            confirmPinInputRef.current.blur();
        }
    };

    //  pins validation
    const _validatePins = () => {
        if (newPin.length != 4) {
            setNewPinError('Invalid PIN');
            return false;
        } else if (confirmPin.length != 4) {
            setConfirmPinError('Invalid PIN');
            return false;
        } else if (newPin != confirmPin) {
            setConfirmPinError('PIN does not match');
            return false;
        }
        return true;
    };

    // configure-pin API
    async function _handlePrimaryButton() {
        let valid = _validatePins();
        if (valid) {
            setApiLoading(true);
            let get = false;
            let api = 'auth/set-pin';
            // let authToken = access_token; // use created access token 
            let authToken = userToken;
            let params = {
                pin: newPin
            };

            try {
                let response = await Service(get, api, params, authToken);
                console.log(api, response);
                if (response.status_code == 200) {
                    try {
                        // navigation.popToTop();
                        navigation.replace('unlock', { 'token': userToken });
                        setApiLoading(false);
                    } catch (err) {
                        Toast.show({ type: 'failure', text1: response.message });
                    }
                } else {
                    // show error tost
                    Toast.show({ type: 'failure', text1: response.message });
                }
                setApiLoading(false);
            } catch (err) {
                // console.log('Something went wrong while fetching data. ', err);
                setApiLoading(false);
            }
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

                <ScrollView style={[Styles.flexOne, Styles.marginBottom24]}
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[Styles.flexGrowOne, Styles.spaceBetween]}
                    overScrollMode={'never'}>

                    <View>
                        {/* auth banner */}
                        <Authbanner image={require('../../../Assets/images/create-pin-banner.png')}
                            title='Create a new PIN'
                            description='Enter 4 digit PIN and get started'
                            imageResizMode={'stretch'}
                            navigationEnabled={true} />

                        <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>

                            <OtpInput label={'Set your PIN'}
                                isMandatory={true}
                                error={newPinError}
                                inputRef={pinInputRef}
                                autoFocus={true}
                                onChangeValue={_handleNewPin} />

                            <OtpInput label={'Re-enter your PIN'}
                                isMandatory={true}
                                error={confirmPinError}
                                inputRef={confirmPinInputRef}
                                autoFocus={false}
                                onChangeValue={_handleConfirmPin} />
                        </View>
                    </View>

                </ScrollView>
                <View style={[Styles.paddingHorizontal16, Styles.paddingBottom16]}>

                    {/* continue button  */}
                    <PrimaryButton label='Continue'
                        loading={apiLoading}
                        type={2}
                        onPress={_handlePrimaryButton} />
                </View>

            </KeyboardAvoidingView>
            <ToastView />
        </SafeAreaView>
    );
};