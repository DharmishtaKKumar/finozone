/*
 *   File : edit-sip.js
 *   Author URI : https://evoqins.com
 *   Description : screen for edit sip popup
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef } from "react";
import { View, Text, TouchableOpacity, StatusBar, Platform, KeyboardAvoidingView, Keyboard, ScrollView } from 'react-native';
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';
import { useIsFocused } from '@react-navigation/native';

// manual imports
import { CONSTANTS, Styles, COLORS } from "../../../Theme";
import { AmountTextInput, CustomTextInput } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";
import { InvestSuccessModal, SIPCalender } from "../../Components/Modal";
import { Service } from "../../../Service";
import { ToastView } from "../../Components/Toast";
import { _sendAuthenticationOtp } from "../../../Helper";

export default function EditSip(props) {

    // reference declarations
    const sipRef = useRef();
    const otpRef = useRef();

    // navigation declaration
    const navigation = useNavigation();

    // useState variables
    const [editData, setEditData] = useState(props.route.params.data);
    const [sip, setSip] = useState(0);
    const [sipError, setSipError] = useState('');
    const [sipDate, setSipDate] = useState(null);
    const [sipDatesAllowed, setSipDatesAllowed] = useState([]);
    const [afterDate, setAfterDate] = useState('');
    const [sipCalendarVisible, setSipCalendarVisible] = useState(false);
    const [apiLoading, setApiLoading] = useState(false);
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [timer, setTimer] = useState(30);
    const [modalVisible, setModalVisible] = useState(false);

    useEffect(() => {
        let params = {
            type: 'Edit SIP'
        }
        _sendAuthenticationOtp(params);
        // _getOTP(false);
    }, []);

    // resend timer
    useEffect(() => {
        if (timer > 0) {
            setTimeout(() => setTimer(timer - 1), 1000);
        }
    }, [timer]);

    // retaining the data in the forms
    useEffect(() => {
        setEditData(props.route.params.data);
        setSip(props.route.params.data.amount);
        setSipDate(props.route.params.data.sip_date);
        setSipDatesAllowed(props.route.params.data.sip_dates);
    }, [props.route.params.data]);

    useEffect(() => {
        _setAfterDate();
    }, [sipDate]);

    // clearing errors
    useEffect(() => {
        setSipError('');
    }, [sip]);

    useEffect(() => {
        setOtpError('');
    }, [otp])

    // function to set text after sip date
    const _setAfterDate = () => {
        if (sipDate == 1 || sipDate == 21) {
            setAfterDate('st');
        } else if (sipDate == 2 || sipDate == 22) {
            setAfterDate('nd');
        } else if (sipDate == 3 || sipDate == 23) {
            setAfterDate('rd');
        } else {
            setAfterDate('th');
        }
    }

    //handling the statusbar
    function FocusAwareStatusBar(props) {
        const isFocused = useIsFocused();

        return isFocused ? <StatusBar {...props} /> : null;
    }

    //  handling back button
    const _goBack = () => {
        navigation.goBack();
    }

    // handling opening and closing of sip calendar
    const _openSipCalendar = () => {
        setSipCalendarVisible(true);
    }

    // handling sip date picker
    function _handleDatePicker(date) {
        setSipDate(date.toString());
        setSipCalendarVisible(false);
    }

    const _closeModal = () => {
        setModalVisible(false);
    }

    const _onNavigation = () => {
        setModalVisible(false);
        navigation.goBack();
    }

    // form validation
    const _validateFields = () => {
        if (sip == 0) {
            setSipError('SIP cannot be empty');
            sipRef.current.focus();
            return false;
        }
        if (sip != 0) {
            if (/^[0-9]+$/.test(sip) == false || isNaN(sip) == true) {
                setSipError('Enter a valid SIP');
                sipRef.current.focus();
                return false;
            }
        }
        if (otp.length == 0) {
            setOtpError('Please enter OTP');
            otpRef.current.focus();
            return false;
        }
        if (otp.length != 4) {
            setOtpError('OTP must be of 4 digit');
            otpRef.current.focus();
            return false;
        }
        return true;
    }

    // API - api to resend the 2fa otp
    const _handleResendOTP = async () => {
        setTimer(30);
        // _getOTP(true);
        let params = {
            type: 'Edit SIP'           //   "MF", "Goal"
        }
        let otp_response = await _sendAuthenticationOtp(params);
        if (otp_response.status == true) {
            Toast.show({ type: 'success', text1: 'OTP re-sent successfully' });
        } else {
            Toast.show({ type: 'failure', text1: otp_response.message });
        }
    }

    // handling save button
    const _handlePrimaryButton = async () => {
        let is_valid = _validateFields();

        if (is_valid == true) {
            Keyboard.dismiss();

            Toast.show({ type: 'success', text1: 'SIP updated successfully' });
            setTimeout(()=> {
                navigation.goBack();
            }, 2000);
            
            return;

            let is_get = false;
            let api = 'sip/edit';
            let params = {
                sip_id: editData.id,
                sip_date: Number(sipDate),
                amount: sip,
                type: null,
                otp: otp
            };

            try {
                setApiLoading(true);
                let response = await Service(is_get, api, params);
                console.log(api + ' response |', response, params);
                if (response.status_code == 200) {
                    Toast.show({ type: 'success', text1: 'SIP cancelled successfully' });
                    setModalVisible(true);
                    // _goBack();
                } else {
                    Toast.show({ type: 'failure', text1: response.message });
                    setApiLoading(false);
                }
            } catch (error) {
                setApiLoading(false);
                // console.log(api + ' error |', error);
            }
        }
    }

    // API - api to get the otp
    const _getOTP = async (is_resend) => {
        let api = 'consent/generate-2fa';
        let is_get = false;
        let params = {
            type: 'Edit SIP'           //   "MF", "Goal"
        }

        try {
            let response = await Service(is_get, api, params);
            // console.log(api + ' response |', response, params);
            if (response.status_code == 200) {
                if (is_resend == true) {
                    Toast.show({ type: 'success', text1: 'otp re-sent successfully' });
                }
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            // console.log(api + ' error |', error);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.justifyFlexEnd]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            {/* <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.MODAL} /> */}
            <FocusAwareStatusBar barStyle={'dark-content'} backgroundColor={COLORS.MODAL} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.padding16, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>

                <View style={[Styles.rowSpaceCenter, Styles.marginBottom16]}>
                    <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize18, Styles.lineHeight24]}>
                        Edit SIP
                    </Text>

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        hitSlop={Styles.hitSlop5}
                        onPress={() => _goBack()}>
                        <Icon name={'close'}
                            size={CONSTANTS.Width24}
                            color={COLORS.THEME_BLACK} />
                    </TouchableOpacity>
                </View>

                <ScrollView bounces={false}
                    showsVerticalScrollIndicator={false}
                    style={[Styles.flexOne]}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    keyboardShouldPersistTaps={'always'}>

                    <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize16, Styles.lineHeight22]}>
                        Customize your SIP details
                    </Text>

                    <View style={[Styles.borderRadius8, Styles.borderWidth1, Styles.borderColorLiteDarkGreyish, Styles.marginVertical16, Styles.padding16]}>
                        <Text style={[Styles.manropeMedium, Styles.colorSecondary, Styles.fontSize14, Styles.lineHeight20]}>
                            Name:
                        </Text>
                        <View style={[Styles.marginTop4]}>
                            <Text style={[Styles.manropeRegular, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight26]}>
                                {editData.name}
                            </Text>
                        </View>
                    </View>

                    {/* sip input */}
                    <AmountTextInput label='Monthly SIP amount '
                        placeHolder='5,000'
                        value={sip}
                        error={sipError}
                        inputRef={sipRef}
                        keyboardType={'number-pad'}
                        maxLength={7}
                        returnKeyType={'done'}
                        onSubmitEditing={() => sipRef.current.blur()}
                        onChangeText={(value) => {
                            setSip(value);
                        }} />

                    <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.colorGunSmokeGrey, Styles.manropeSemiBold]}>
                        Monthly SIP date <Text style={[Styles.fontSize10, Styles.colorGunSmokeGrey, Styles.manropeRegular]}>(Same date every month)</Text>
                    </Text>

                    {/* sip date */}
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _openSipCalendar()}
                        style={[Styles.marginTop16, Styles.height52, , Styles.paddingHorizontal16, Styles.borderRadius8, Styles.rowSpaceCenter, Styles.borderColorLiteDarkGreyish, Styles.borderWidth1]}>
                        <Text style={[Styles.manropeRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlackTheme]}>
                            {sipDate == null ? 'Choose a new date' : `${sipDate}${afterDate} of every month`}
                        </Text>

                        <Icon name={'calendar'}
                            size={CONSTANTS.Width24}
                            color={COLORS.GUN_SMOKE_GREY} />
                    </TouchableOpacity>

                    {/* otp confirmation */}
                    <View style={[Styles.padding16, Styles.borderRadius8, Styles.backgroundColorZircon, Styles.marginVertical16]}>
                        <View style={[Styles.rowCenter, Styles.marginBottom4]}>
                            <Text style={[Styles.manropeSemiBold, Styles.colorSecondary, Styles.fontSize14, Styles.lineHeight20]}>
                                Confirmation OTP
                            </Text>
                            <Icon name={'info'}
                                size={CONSTANTS.Width24}
                                color={COLORS.THEME_BLACK}
                                style={[Styles.marginLeft8]} />
                        </View>

                        {/* otp input */}
                        <CustomTextInput label=''
                            value={otp}
                            error={otpError}
                            inputRef={otpRef}
                            keyboardType={'number-pad'}
                            returnKeyType={'done'}
                            placeHolder='Eg: 1267'
                            maxLength={4}
                            onChangeText={val => {
                                setOtp(val);
                            }} />

                        <View style={[Styles.row, Styles.justifyFlexEnd]}>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                disabled={timer > 0}
                                onPress={() => _handleResendOTP()}>
                                <Text style={[Styles.manropeBold, Styles.colorPrimary, Styles.fontSize14, Styles.lineHeight24]}>
                                    Resend OTP
                                </Text>
                            </TouchableOpacity>
                            {
                                timer > 0 &&
                                <Text style={[Styles.colorBlackTheme, Styles.fontSize12, Styles.manropeBold, Styles.lineHeight26]}>
                                    {' '}in {timer} seconds
                                </Text>
                            }
                        </View>
                    </View>
                </ScrollView>

                <View style={[Styles.marginBottom8]}>
                    <PrimaryButton label={'Save'}
                        loading={apiLoading}

                        type={2}
                        onPress={_handlePrimaryButton} />
                </View>
            </KeyboardAvoidingView>

            {
                // sip date picker
                sipCalendarVisible == true &&
                <SIPCalender show={sipCalendarVisible}
                    datesAllowed={sipDatesAllowed}
                    defaultDate={sipDate}
                    onClose={() => setSipCalendarVisible(false)}
                    onSelectDate={_handleDatePicker} />
            }

            {

                <InvestSuccessModal show={modalVisible}
                    title={'Investment successful'}
                    description={'Your goal investment order payment has been successful. You can track the order in the orders listing. Wait for T+5 days to get the allocation updated in your account. '}
                    onClose={_closeModal}
                    label={'Go back'}
                    onPrimaryButton={_onNavigation} />
            }

            {/* toaster */}
            <ToastView />
        </SafeAreaView>
    )
}