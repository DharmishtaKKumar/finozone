/*
 *   File : settings.js
 *   Author URI : https://evoqins.com
 *   Description : settings screen 
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useState, useRef } from "react";
import { View, Text, SafeAreaView, StatusBar, TouchableOpacity, ActivityIndicator, FlatList, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";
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
    const currentpinRef = useRef();
    const newpinRef = useRef();
    const repeatpinRef = useRef();

    // navigation declaration
    const navigation = useNavigation();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [apiLoading, setApiLoading] = useState(false);
    const [currentpin, setCurrentpin] = useState('');
    const [currentpinError, setCurrentpinError] = useState('');
    const [newpin, setNewpin] = useState('');
    const [newpinError, setNewpinError] = useState('');
    const [repeatpin, setRepeatpin] = useState('');
    const [repeatpinError, setRepeatpinError] = useState('');
    const [userData, setUserData] = useState(Store.getState().Reducer.USER_DATA);

    // clearing issues
    useEffect(() => {
        setCurrentpinError('');
    }, [currentpin]);

    useEffect(() => {
        setNewpinError('');
    }, [newpin]);

    useEffect(() => {
        setRepeatpinError('');
    }, [repeatpin]);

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
    function _handleEditBank() {
        navigation.navigate('updateBank', { data: userData.bank });
    };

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
        setCurrentpin('');
        setNewpin('');
        setRepeatpin('');
    }

    // validating update pin
    const _validate = () => {
        if (currentpin.length == 0) {
            setCurrentpinError('Enter current PIN');
            currentpinRef.current.focus();
            return false;
        }
        if (currentpin.length != 4) {
            setCurrentpinError('Invalid current PIN');
            currentpinRef.current.focus();
            return false;
        }
        if (newpin.length == 0) {
            setNewpinError('Enter new PIN');
            newpinRef.current.focus();
            return false;
        }
        if (/^[0-9]+$/.test(newpin) == false) {
            setNewpinError('PIN must be of numbers');
            newpinRef.current.focus();
            return false;
        }
        if (newpin.length != 4) {
            setNewpinError('Invalid new PIN');
            newpinRef.current.focus();
            return false;
        }
        if (newpin != repeatpin) {
            setRepeatpinError('New PIN and repeat new PIN should be same');
            repeatpinRef.current.focus();
            return false;
        }
        return true;
    };

    // API - updating pin
    async function _updatePin() {
        let get = false;
        let api = 'profile/update-pin';
        let params = {
            current_pin: currentpin,
            new_pin: newpin
        };

        try {
            setApiLoading(true)
            let response = await Service(get, api, params);
            // console.log('response //', response);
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
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}>
            
            {/* custom navbar */}
            <View style={[Styles.paddingHorizontal16]}>
                <CustomNavBar navigationEnabled={true}
                    title={'Account setting'} />
            </View>

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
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
                                                {
                                                    (userData.signup_progress_status == 'INVESTED' || userData.signup_progress_status == 'ACCOUNT_CREATED') ?
                                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                            onPress={() => _handleEditBank()}>
                                                            <Text style={[Styles.fontSize14, Styles.lineHeight20, Styles.manropeBold, Styles.colorPrimary]}>
                                                                Edit
                                                            </Text>
                                                        </TouchableOpacity>
                                                        :
                                                        null
                                                }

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
                                userData.signup_progress_status == 'LOGGED_IN' || userData.signup_progress_status == 'OTP_REQUESTED' || userData.signup_progress_status == 'PERSONAL_DETAIL_ADDED' ? null : (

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
                                    value={currentpin}
                                    error={currentpinError}
                                    inputRef={currentpinRef}
                                    keyboardType={'number-pad'}
                                    placeHolder='Current PIN'
                                    isMandatory={true}
                                    maxLength={4}
                                    returnKeyType={Platform.OS == 'android' ? 'next' : 'done'}
                                    onSubmitEditing={() => newpinRef.current.focus()}
                                    onChangeText={val => {
                                        setCurrentpinError('');
                                        setCurrentpin(val);
                                    }} />

                                {/* new pin */}
                                <CustomTextInput label='New PIN'
                                    value={newpin}
                                    error={newpinError}
                                    inputRef={newpinRef}
                                    keyboardType={'number-pad'}
                                    placeHolder='New PIN'
                                    returnKeyType={Platform.OS == 'android' ? 'next' : 'done'}
                                    maxLength={4}
                                    isMandatory={true}
                                    onSubmitEditing={() => repeatpinRef.current.focus()}
                                    onChangeText={val => {
                                        setNewpinError('');
                                        setNewpin(val);
                                    }} />

                                {/* repeat pin */}
                                <CustomTextInput label='Repeat New PIN'
                                    value={repeatpin}
                                    error={repeatpinError}
                                    inputRef={repeatpinRef}
                                    keyboardType={'number-pad'}
                                    placeHolder='Repeat new PIN'
                                    returnKeyType={'done'}
                                    maxLength={4}
                                    isMandatory={true}
                                    onSubmitEditing={() => repeatpinRef.current.blur()}
                                    onChangeText={val => {
                                        setRepeatpinError('');
                                        setRepeatpin(val);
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