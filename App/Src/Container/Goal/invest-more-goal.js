/*
 *   File : invest-more-goal.js
 *   Author URI : https://evoqins.com
 *   Description : screen for invest more popup of goals
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef } from "react";
import { View, Text, ScrollView, StatusBar, Platform, KeyboardAvoidingView, TouchableOpacity, ActivityIndicator, Keyboard } from 'react-native';
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';
import { useIsFocused } from '@react-navigation/native';

// manual imports
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { _formatToRupees } from "../../../Helper";
import { AmountTextInput, Slider } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";
import { ToastView } from "../../Components/Toast";
import { Service } from "../../../Service";
import { InvestSuccessModal } from "../../Components/Modal";

export default function InvestMoreGoal(props) {

    // reference declaration
    const lumpsumRef = useRef();
    const sipRef = useRef();

    // navigation declaration
    const navigation = useNavigation();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [goalData, setGoalData] = useState({});
    const [lumpsum, setLumpsum] = useState(0);
    const [lumpsumError, setLumpsumError] = useState('');
    const [sip, setSip] = useState(0);
    const [sipError, setSipError] = useState('');
    const [stepSIP, setStepSIP] = useState(6);
    const [modalVisible, setModalVisible] = useState(false);
    const [stepSIPSlider, setStepSIPSlider] = useState({
        'min': 0,
        'max': 50,
    });

    useEffect(() => {
        _getGoalSummaryDetails();
    }, []);

    // clear lumpsum error
    useEffect(() => {
        setLumpsumError('');
    }, [lumpsum]);

    // clear sip error
    useEffect(() => {
        setSipError('');
    }, [sip]);

    //handling the statusbar
    function FocusAwareStatusBar(props) {
        const isFocused = useIsFocused();

        return isFocused ? <StatusBar {...props} /> : null;
    }

    // handling closing
    const _goBack = () => {
        navigation.goBack();
    }

    // handle slider change
    const _handleSlider = (value) => {
        setStepSIP(value);
    }

    //handling close invest modal
    const _closeModal = () => {
        setModalVisible(false);
    }


    const _onNavigation = () => {
        setModalVisible(false);
        navigation.popToTop();
        navigation.navigate('orders')
    }

    // sip and lumpsum validation
    const _validateFields = () => {
        // if (sip == 0 && lumpsum == 0) {
        //     Toast.show({ type: 'failure', text1: 'SIP or lumpsum are required' });
        //     return false;
        // }
        // if (sip != 0) {
        //     if (/^[0-9]+$/.test(sip) == false || isNaN(sip) == true) {
        //         setSipError('Enter a valid SIP');
        //         sipRef.current.focus();
        //         return false;
        //     }
        // }
        // if (lumpsum != 0) {
        //     if (/^[0-9]+$/.test(lumpsum) == false || isNaN(lumpsum) == true) {
        //         setLumpsumError('Enter a valid lumpsum');
        //         lumpsumRef.current.focus();
        //         return false;
        //     }
        // }
        // return true;
        if (lumpsum == 0) {
            setLumpsumError('Enter a valid lumpsum');
            lumpsumRef.current.focus();
            return false;
        }
        return true;
    }

    // API - handling primary button and api to invest
    const _handlePrimaryButton = async () => {
        let is_valid = _validateFields();
        if (is_valid == true) {
            setModalVisible(true);
        }
        // if (is_valid == true) {
        //     Keyboard.dismiss();
        //     let sip_dates = goalData.sip_dates.split(',');
        //     let sip_dates_format = sip_dates.map((item) => Number(item));

        //     let data = {
        //         id: props.route.params.id,
        //         type: 'REINVEST',
        //         name: goalData.name,
        //         lumpsum: lumpsum > 0 ? { amount: lumpsum } : null,
        //         sip: sip > 0 ? { amount: sip, step_sip: stepSIP } : null,
        //         tenure: goalData.tenure,
        //         investment_style_id: goalData.investment_style_id,
        //         sip_dates: sip_dates_format
        //     };
        //     navigation.navigate('invest', {
        //         from: 'goal',
        //         data: data
        //     });
        // }
    }

    // API - api to get the goal details
    const _getGoalSummaryDetails = async () => {
        let is_get = false;
        let api = 'goal/summary';
        let params = {
            goal_id: props.route.params.id,
            type: 'REINVEST'
        };

        try {
            setScreenLoading(true);
            let response = await Service(is_get, api, params);
            // console.log(api + ' response |', JSON.stringify(response), params);
            if (response.status_code == 200) {
                let { data } = response;
                let goal_data = {
                    name: data.goal,
                    target_amount: data.target,
                    investment_style_id: data.investment_style_id,
                    investment_style: data.investment_style_id == 1 ? 'Conservative' : data.investment_style_id == 2 ? 'Balanced' : data.investment_style_id == 3 ? 'Aggressive' : '',
                    tenure: data.tenure,
                    sip_dates: data.sip_dates
                }
                setGoalData(goal_data);
            }
            setScreenLoading(false);
        } catch (error) {
            // console.log('goal details error |', error);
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
                style={[Styles.flexOne, Styles.justifyFlexEnd]}>

                <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16, { minHeight: '90%' }]}>

                    {/* name and closing */}
                    <View style={[Styles.rowSpace, Styles.padding16]}>
                        <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize18, Styles.lineHeight24, Styles.fullWidth70]}>
                            Invest more
                        </Text>

                        <TouchableOpacity
                            activeOpacity={CONSTANTS.activeOpacity}
                            hitSlop={Styles.hitSlop5}
                            onPress={() => _goBack()}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width24}
                                color={COLORS.THEME_BLACK} />
                        </TouchableOpacity>
                    </View>

                    {
                        screenLoading == true ? (
                            <View style={[Styles.flexOne, Styles.center]}>
                                <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                            </View>
                        ) : (
                            <View style={[Styles.flexOne]}>
                                <ScrollView bounces={false}
                                    showsVerticalScrollIndicator={false}
                                    contentContainerStyle={[Styles.flexGrowOne, Styles.paddingHorizontal16]}
                                    keyboardShouldPersistTaps={'always'}>
                                    <View style={[Styles.padding16, Styles.marginBottom16, Styles.backgroundColorGreyWhite, Styles.borderRadius8, Styles.row, Styles.flexWrap]}>
                                        <View style={[Styles.marginBottom16, Styles.fullWidth]}>
                                            <View style={[Styles.marginBottom4]}>
                                                <Text style={[Styles.manropeRegular, Styles.colorSecondary, Styles.fontSize14, Styles.lineHeight20]}>
                                                    Goal
                                                </Text>
                                            </View>
                                            <Text style={[Styles.manropeBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                                                {goalData.name}
                                            </Text>
                                        </View>
                                        <View style={[Styles.fullWidth50]}>
                                            <View style={[Styles.marginBottom4]}>
                                                <Text style={[Styles.manropeRegular, Styles.colorSecondary, Styles.fontSize14, Styles.lineHeight20]}>
                                                    Target
                                                </Text>
                                            </View>
                                            <Text style={[Styles.manropeBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                                                ₹{_formatToRupees(goalData.target_amount)}
                                            </Text>
                                        </View>
                                        <View style={[Styles.fullWidth50]}>
                                            <View style={[Styles.marginBottom4]}>
                                                <Text style={[Styles.manropeRegular, Styles.colorSecondary, Styles.fontSize14, Styles.lineHeight20]}>
                                                    Investment style
                                                </Text>
                                            </View>
                                            <Text style={[Styles.manropeBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                                                {goalData.investment_style}
                                            </Text>
                                        </View>
                                    </View>

                                    {/* lumpsum input */}
                                    <AmountTextInput label='Lumpsum you want to invest now'
                                        placeHolder='50,000'
                                        value={lumpsum}
                                        error={lumpsumError}
                                        inputRef={lumpsumRef}
                                        labelColor={COLORS.THEME_BLACK}
                                        keyboardType={'number-pad'}
                                        maxLength={7}
                                        returnKeyType={Platform.OS == 'android' ? 'next' : 'done'}
                                        onSubmitEditing={() => sipRef.current.focus()}
                                        onChangeText={(value) => {
                                            setLumpsum(value);
                                        }} />

                                    {/* sip input */}
                                    {/* <AmountTextInput label='Monthly SIP amount'
                                        placeHolder='5,000'
                                        value={sip}
                                        error={sipError}
                                        inputRef={sipRef}
                                        labelColor={COLORS.THEME_BLACK}
                                        keyboardType={'number-pad'}
                                        maxLength={7}
                                        returnKeyType={'done'}
                                        onSubmitEditing={() => sipRef.current.blur()}
                                        onChangeText={(value) => {
                                            setSip(value);
                                        }} />

                                    <View style={[Styles.rowCenter]}>
                                        <Text style={[Styles.manropeRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorGunSmokeGrey, Styles.marginTop16]}>
                                            Increase my SIP annually
                                            <Text style={[Styles.manropeBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack]}>
                                                {''} {stepSIP}%
                                            </Text>
                                        </Text>
                                    </View>
                                    <Slider min={stepSIPSlider['min']}
                                        max={stepSIPSlider['max']}
                                        values={[stepSIP]}
                                        step={1}
                                        type={3}
                                        sliderLength={CONSTANTS.Width328}
                                        onValuesChange={(value) => _handleSlider(value)} /> */}
                                </ScrollView>

                                <View style={[Styles.paddingHorizontal16, Styles.paddingBottom16]}>
                                    <PrimaryButton label={'Continue'}
                                        loading={false}
                                        type={2}
                                        onPress={_handlePrimaryButton} />
                                </View>
                            </View>
                        )
                    }
                </View>
            </KeyboardAvoidingView>

            {/* toaster */}
            <ToastView />

            {
                <InvestSuccessModal show={modalVisible}
                    title={'Investment successful'}
                    description={'Your goal investment order payment has been successful. You can track the order in the orders listing. Wait for T+5 days to get the allocation updated in your account. '}
                    onClose={_closeModal}
                    label={'Order'}
                    onPrimaryButton={_onNavigation} />
            }
        </SafeAreaView >
    )
}