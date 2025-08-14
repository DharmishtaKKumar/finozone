/*
 *   File : settings.js
 *   Author URI : https://evoqins.com
 *   Description : settings screen 
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useState, useRef } from "react";
import { View, Text, StatusBar, TouchableOpacity, ActivityIndicator, FlatList, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";
import SafeAreaView from 'react-native-safe-area-view';
import Toast from 'react-native-toast-message';

// manual imports
import { CONSTANTS, Styles, COLORS } from "../../../Theme";
import { CustomNavBar } from "../../Components/Header";
import { CustomTextInput } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";
import { NomineeViewCard } from "../../Components/Card"; ``
import { _getProfile, _getGeneralData } from "../../../Helper";
import { useEffect } from "react";
import { Store } from "../../../Store";
import { Service } from "../../../Service";
import { ToastView } from "../../Components/Toast";

export default function Settings() {

    // useRef variables
    const currentPinRef = useRef();
    const newPinRef = useRef();
    const repeatPinRef = useRef();

    // navigation declaration
    const navigation = useNavigation();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [apiLoading, setApiLoading] = useState(false);
    const [currentPin, setCurrentPin] = useState('');
    const [currentPinError, setCurrentPinError] = useState('');
    const [newPin, setNewPin] = useState('');
    const [newPinError, setNewPinError] = useState('');
    const [repeatPin, setRepeatPin] = useState('');
    const [repeatPinError, setRepeatPinError] = useState('');
    const [userData, setUserData] = useState(Store.getState().Reducer.USER_DATA);

    console.log('setUserData:::', JSON.stringify(userData));

    // clearing issues
    useEffect(() => {
        setCurrentPinError('');
    }, [currentPin]);

    useEffect(() => {
        setNewPinError('');
    }, [newPin]);

    useEffect(() => {
        setRepeatPinError('');
    }, [repeatPin]);

    useEffect(() => {
        const unSubscribe = navigation.addListener('focus', () => {
            _getUserData();
        });
        return unSubscribe;
    }, [navigation]);

    const _getUserData = async () => {
        setScreenLoading(true);
        await _getGeneralData();
        await _getProfile();
        let user_data = Store.getState().Reducer.USER_DATA;
        setUserData(user_data);
        setScreenLoading(false)
    };

    // handling edit bank details
    // function _handleEditBank() {
    //     navigation.navigate('updateBank', { data: userData.bank });
    // };

    // handling edit nominees
    function _handleEditNominee() {
        navigation.navigate('managenominee', { data: userData.nominee });
    };

    // handling primary button
    function _handlePrimaryButton() {
        let valid = _validate();
        if (valid) {
            _updatePin();
        }
    };

    // handling clearing of pins
    function _clearPin() {
        setCurrentPin('');
        setNewPin('');
        setRepeatPin('');
    }

    // validating update pin
    const _validate = () => {
        if (currentPin.length == 0) {
            setCurrentPinError('Enter current PIN');
            currentPinRef.current.focus();
            return false;
        }
        if (currentPin.length != 4) {
            setCurrentPinError('Invalid current PIN');
            currentPinRef.current.focus();
            return false;
        }
        if (newPin.length == 0) {
            setNewPinError('Enter new PIN');
            newPinRef.current.focus();
            return false;
        }
        if (/^[0-9]+$/.test(newPin) == false) {
            setNewPinError('PIN must be of numbers');
            newPinRef.current.focus();
            return false;
        }
        if (newPin.length != 4) {
            setNewPinError('Invalid new PIN');
            newPinRef.current.focus();
            return false;
        }
        if (newPin != repeatPin) {
            setRepeatPinError('New PIN and repeat new PIN should be same');
            repeatPinRef.current.focus();
            return false;
        }
        return true;
    };

    // API - updating pin
    async function _updatePin() {
        let get = false;
        let api = 'profile/update-pin';
        let params = {
            current_pin: currentPin,
            new_pin: newPin
        };

        try {
            setApiLoading(true)
            let response = await Service(get, api, params);
            console.log('response //', response);
            if (response.status_code == 200) {
                navigation.navigate('home');
                Toast.show({ type: 'success', text1: 'PIN updated successfully' });
                _clearPin()
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (err) {
            setApiLoading(false);
            // console.log('err', err);
        }
    };

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]} forceInset={CONSTANTS.forceInset}>

            {/* custom navbar */}
            <View style={[Styles.paddingHorizontal16]}>
                <CustomNavBar navigationEnabled={true}
                    title={'Account setting'} />
            </View>

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={true}
                style={[Styles.flexOne]}>
                {
                    screenLoading == true ? (
                        <View style={[Styles.flexOne, Styles.center]}>
                            <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                        </View>
                    ) : (
                        <ScrollView showsVerticalScrollIndicator={false}
                            keyboardShouldPersistTaps={'always'}
                            bounces={false}
                            contentContainerStyle={[Styles.paddingHorizontal16, Styles.paddingBottom16]}
                            overScrollMode={'never'}>

                            {
                                userData.signup_progress_status == 'LOGGED_IN' || userData.signup_progress_status == 'OTP_REQUESTED' || userData.signup_progress_status == 'PERSONAL_DETAIL_ADDED' ? null : (
                                    <View>
                                        {/* Bank details card */}
                                        <View style={[Styles.backgroundColorWhite, Styles.paddingVertical16, Styles.paddingHorizontal16, Styles.borderRadius16, Styles.borderWidth1, Styles.borderColorGreyishWhite, Styles.boxShadow]}>
                                            <View style={[Styles.row, Styles.spaceBetween]}>
                                                <Text style={[Styles.fontSize18, Styles.manropeSemiBold, Styles.lineHeight24, Styles.colorBlackTheme]}>
                                                    Bank details
                                                </Text>
                                                {/* {
                                                    (userData.signup_progress_status == 'INVESTED' || userData.signup_progress_status == 'ACCOUNT_CREATED') ?
                                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                            onPress={() => _handleEditBank()}>
                                                            <Text style={[Styles.fontSize14, Styles.lineHeight20, Styles.manropeBold, Styles.colorPrimary]}>
                                                                Edit
                                                            </Text>
                                                        </TouchableOpacity>
                                                        :
                                                        null
                                                } */}

                                            </View>

                                            {/* bank details */}
                                            <View style={[Styles.marginBottom20, Styles.row, Styles.spaceBetween, Styles.paddingVertical16]}>
                                                <View style={[Styles.flexTwo]}>
                                                    <Text style={[Styles.manropeRegular, Styles.colorSecondaryGrey, Styles.fontSize14, Styles.lineHeight20]}>
                                                        Bank name
                                                    </Text>
                                                    <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                                                        {userData.bank.bank_name}
                                                    </Text>
                                                </View>
                                                <View style={[Styles.flexTwo]}>
                                                    <Text style={[Styles.manropeRegular, Styles.colorSecondaryGrey, Styles.fontSize14, Styles.lineHeight20]}>
                                                        Account number
                                                    </Text>
                                                    <View style={[Styles.row]}>
                                                        <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                                                            {`xxxxxxxxxx${String(userData.bank.account_number).slice(-4)}`}
                                                        </Text>

                                                        <Icon name='done-circle'
                                                            size={CONSTANTS.Width20}
                                                            color={COLORS.SUCCESS_GREEN} />
                                                    </View>
                                                </View>
                                            </View>
                                            <View style={[Styles.backgroundColorGreyWhite, Styles.paddingTop12, Styles.paddingBottom12, Styles.paddingHorizontal16, Styles.row, Styles.spaceBetween, Styles.borderRadius8]}>
                                                <Text style={[Styles.fontSize14, Styles.manropeRegular, Styles.lineHeight20, Styles.colorGunSmokeGrey]}>
                                                    Autopay ID
                                                </Text>
                                                <Text style={[Styles.fontSize14, Styles.manropeSemiBold, Styles.lineHeight20, Styles.colorBlackTheme]}>
                                                    {userData.bank.autopay_id}
                                                </Text>
                                            </View>
                                        </View>

                                    </View>
                                )
                            }


                            {/* Nominee details*/}
                            {
                                // userData.signup_progress_status == 'LOGGED_IN' || userData.signup_progress_status == 'OTP_REQUESTED' || userData.signup_progress_status == 'PERSONAL_DETAIL_ADDED' ? null : (
                                (userData.signup_progress_status == 'INVESTED' || userData.signup_progress_status == 'VERIFIED'|| userData.signup_progress_status == 'ACCOUNT_CREATED') &&
                                (
                                    <View style={[Styles.paddingTop16]}>
                                        <View style={[Styles.paddingVertical16, Styles.backgroundColorGreyWhite, Styles.paddingHorizontal16, Styles.borderRadius16]}>
                                            <View style={[Styles.row, Styles.spaceBetween]}>
                                                <Text style={[Styles.fontSize18, Styles.manropeSemiBold, Styles.lineHeight24, Styles.colorBlackTheme]}>
                                                    Nominee details
                                                </Text>
                                                {
                                                    (userData.signup_progress_status == 'INVESTED' || userData.signup_progress_status == 'ACCOUNT_CREATED') ?
                                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                            onPress={() => _handleEditNominee()}>
                                                            <Text style={[Styles.fontSize14, Styles.lineHeight20, Styles.manropeBold, Styles.colorPrimary]}>
                                                                +Add/Edit
                                                            </Text>
                                                        </TouchableOpacity>
                                                        :
                                                        null
                                                }

                                            </View>

                                            {/* nominee card details */}
                                            <FlatList bounces={false}
                                                overScrollMode={'never'}
                                                keyboardShouldPersistTaps='always'
                                                showsVerticalScrollIndicator={false}
                                                keyExtractor={(item, i) => `key-${i}`}
                                                data={userData.nominee}
                                                renderItem={({ item, index }) => {
                                                    return (
                                                        <NomineeViewCard data={item} />
                                                    )
                                                }} />

                                        </View>
                                    </View>
                                )
                            }


                            {/* change pin */}
                            <View style={[Styles.padding16, Styles.marginTop16, Styles.backgroundColorGreyWhite, Styles.borderRadius16]}>
                                <View style={[Styles.row, Styles.spaceBetween, Styles.paddingBottom16]}>
                                    <Text style={[Styles.fontSize18, Styles.manropeSemiBold, Styles.lineHeight24, Styles.colorBlackTheme]}>
                                        Change PIN
                                    </Text>
                                </View>

                                {/* current pin */}
                                <CustomTextInput label='Current PIN'
                                    value={currentPin}
                                    error={currentPinError}
                                    inputRef={currentPinRef}
                                    keyboardType={'number-pad'}
                                    placeHolder='Current PIN'
                                    isMandatory={true}
                                    maxLength={4}
                                    returnKeyType={Platform.OS == 'android' ? 'next' : 'done'}
                                    onSubmitEditing={() => newPinRef.current.focus()}
                                    onChangeText={val => {
                                        setCurrentPinError('');
                                        setCurrentPin(val);
                                    }} />

                                {/* new pin */}
                                <CustomTextInput label='New PIN'
                                    value={newPin}
                                    error={newPinError}
                                    inputRef={newPinRef}
                                    keyboardType={'number-pad'}
                                    placeHolder='New PIN'
                                    returnKeyType={Platform.OS == 'android' ? 'next' : 'done'}
                                    maxLength={4}
                                    isMandatory={true}
                                    onSubmitEditing={() => repeatPinRef.current.focus()}
                                    onChangeText={val => {
                                        setNewPinError('');
                                        setNewPin(val);
                                    }} />

                                {/* repeat pin */}
                                <CustomTextInput label='Repeat New PIN'
                                    value={repeatPin}
                                    error={repeatPinError}
                                    inputRef={repeatPinRef}
                                    keyboardType={'number-pad'}
                                    placeHolder='Repeat new PIN'
                                    returnKeyType={'done'}
                                    maxLength={4}
                                    isMandatory={true}
                                    onSubmitEditing={() => repeatPinRef.current.blur()}
                                    onChangeText={val => {
                                        setRepeatPinError('');
                                        setRepeatPin(val);
                                    }} />

                                {/* update button */}
                                <View style={[Styles.alignItemsFlexEnd]}>
                                    <PrimaryButton label={'    Update PIN     '}
                                        loading={apiLoading}
                                        onPress={_handlePrimaryButton} />
                                </View>
                            </View>
                        </ScrollView>
                    )
                }
            </KeyboardAvoidingView>

            {/* ToastView */}
            <ToastView />
        </SafeAreaView >
    );
}