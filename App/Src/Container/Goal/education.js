/*
 *   File : education.js
 *   Author URI : https://evoqins.com
 *   Description : education goal screen
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef, useCallback } from "react";
import { View, Text, ScrollView, StatusBar, Platform, KeyboardAvoidingView, TouchableOpacity, Image, ImageBackground, ActivityIndicator, Keyboard } from 'react-native';
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { CustomNavBar } from "../../Components/Header";
import { AmountTextInput, Slider } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";
import { _formatToRupees } from "../../../Helper/converter";
import { InvestmentStyle, GoalFunds } from '../../Components/Card';
import { GoalReturnsChart } from '../../Components/Charts';
import { _checkKycStatus, _getCorpus, _getFdReturns, _getFinvestoReturns, _getGoalDetails, _setGoalDetails } from "../../../Helper";
import { ToastView } from "../../Components/Toast";
import { Store } from "../../../Store";

export default function Education(props) {

    const USER_DETAIL = Store.getState().Reducer.USER_DATA;
    
    // reference declaration
    const lumpsumRef = useRef();
    const SIPRef = useRef();

    // navigation declaration
    const navigation = useNavigation();

    // useState declaration
    const [screenLoading, setScreenLoading] = useState(true);
    const [apiLoading, setApiLoading] = useState(false);
    const [goalId, setGoalId] = useState(props.route.params.goal_id);
    const [adminData, setAdminData] = useState({});
    const [userData, setUserData] = useState({});
    const [returnsData, setReturnsData] = useState({});
    const [lumpsum, setLumpsum] = useState(0);
    const [lumpsumError, setLumpsumError] = useState('');
    const [sip, setSIP] = useState(0);
    const [SIPError, setSIPError] = useState('');
    const [currentAge, setCurrentAge] = useState(5);
    const [currentAgeError, setCurrentAgeError] = useState('');
    const [currentAgeSlider, setCurrentAgeSlider] = useState({});
    const [educationAge, setEducationAge] = useState(15);
    const [educationAgeError, setEducationAgeError] = useState('');
    const [educationAgeSlider, setEducationAgeSlider] = useState({});
    const [tenure, setTenure] = useState(null);
    const [stepSIP, setStepSIP] = useState(6);
    const [stepSIPSlider, setStepSIPSlider] = useState({});
    const [fundsList, setFundsList] = useState([]);
    const [returnsPercentage, setReturnsPercentage] = useState(null);
    const [fdReturnsPercentage, setFdReturnsPercentage] = useState(null);
    const [investmentStyleId, setInvestmentStyleId] = useState(1);
    const [corpus, setCorpus] = useState(0);
    const [fdValue, setFdValue] = useState(0);
    const [targetValue, setTargetValue] = useState(0);

    useEffect(() => {
        _getDetails();
    }, []);

    useEffect(() => {
        _updateTenure();
    }, [educationAge, currentAge]);

    // clear lumpsum error
    useEffect(() => {
        setLumpsumError('');
    }, [lumpsum]);

    // clear sip error
    useEffect(() => {
        setSIPError('');
    }, [sip]);

    useEffect(() => {
        if (sip > 0 || lumpsum > 0) {
            let final_value = _getFinvestoReturns(sip, lumpsum, returnsPercentage, tenure, stepSIP);
            setTargetValue(final_value);
            let invested_value = _getCorpus(sip, lumpsum, tenure, stepSIP);
            setCorpus(invested_value);
            let fd_value = _getFdReturns(sip, lumpsum, fdReturnsPercentage, tenure, stepSIP);
            setFdValue(fd_value);
        } else {
            setCorpus(0);
            setTargetValue(0);
            setFdValue(0);
        }
    }, [sip, lumpsum, returnsPercentage, tenure, stepSIP]);

    // handling retirement age slider
    const _handleSlider = (value, type) => {
        if (type == 1) {
            setCurrentAge(value);
        } else if (type == 2) {
            setEducationAge(value);
        } else if (type == 3) {
            setStepSIP(value);
        }
    }

    // function to update the tenure
    const _updateTenure = useCallback(() => {
        let tenure = educationAge - currentAge;
        setTenure(tenure);
        if (tenure <= 0) {
            setEducationAgeError('current age should be less than the education age');
            // setLumpsum(0);
            // setSIP(0);
        } else {
            setEducationAgeError('');
        }
    });

    // handling investment style change
    const _handleInvestmentStyleChange = (id) => {
        setInvestmentStyleId(id);
        if (returnsData != null) {
            if (Object.keys(returnsData).length != 0) {
                setFundsList(returnsData[id.toString()].fund_list);
                setReturnsPercentage(returnsData[id.toString()].finozone);
                setFdReturnsPercentage(returnsData[id.toString()].fd);
            }
        }
    }

    // sip and lumpsum validation
    const _validateFields = () => {
        if (sip == 0 && lumpsum == 0) {
            Toast.show({ type: 'failure', text1: 'Either SIP or lumpsum amount is required' });
            return false;
        }
        if (tenure <= 0) {
            Toast.show({ type: 'failure', text1: 'Child education must starts after current age' });
            return false;
        }
        return true;
    }

    // API - api to set goal, handling primary button
    const _handlePrimaryButton = async () => {
        let is_valid = _validateFields();
        if (is_valid == true) {
            Keyboard.dismiss();
            setApiLoading(true);
            let kyc_status = await _checkKycStatus();

            let params = {
                general_data: {
                    is_inflation_enabled: false,
                    tenure: tenure
                },
                goal_id: goalId,
                target_value: targetValue,
                lumpsum: {
                    amount: lumpsum
                },
                sip: {
                    amount: sip,
                    step_sip: stepSIP
                },
                investment_style: investmentStyleId,
                additional_data: {
                    current_age: currentAge,
                    education_age: educationAge
                }
            }

            try {
                let response = await _setGoalDetails(params);
                // console.log('response |', JSON.stringify(response));
                if (response.status == true) {

                    // first saving the goal data and checking for kyc status and
                    // navigating to kyc screens if not kyc completed
                    if (kyc_status == 1) {
                        let data = {
                            id: goalId,
                            type: null,
                        };
                        navigation.navigate('invest', {
                            from: 'goal',
                            data: data
                        });
                    } else if (kyc_status == 2) {
                        Toast.show({ type: 'success', text1: 'Your KYC is under verification. We will update you on the status soon.' });
                    } else if (kyc_status == 3) {
                        Toast.show({ type: 'success', text1: 'Please complete E-sign' });
                    } else if (kyc_status == 4) {
                        // if (USER_DETAIL.signup_progress_status == 'EMAIL_VERIFIED') {
                            // navigation.navigate('addressDetail'); 
                            navigation.navigate('personalDetail');
                        // } else {
                        //     navigation.navigate('personalDetail');
                        // }
                    }
                } else {
                    Toast.show({ type: 'failure', text1: response.data });
                }
                setApiLoading(false);
            } catch (error) {
                // console.log('set goal details error |', error);
                setApiLoading(false);
            }
        }
    }

    // API - api to get the goal details
    const _getDetails = async () => {
        let params = {
            goal_id: goalId,
            is_invested: false
        }
        try {
            let response = await _getGoalDetails(params);
            // console.log('response |', JSON.stringify(response));
            if (response.status == true) {
                let data = response.data;
                let returns = data.returns;

                setAdminData(data.admin_configured);
                setUserData(data.user_configured);
                setCurrentAgeSlider({
                    'min': data.admin_configured.meta_data.from.min,
                    'max': data.admin_configured.meta_data.from.max,
                });
                setEducationAgeSlider({
                    'min': data.admin_configured.meta_data.to.min,
                    'max': data.admin_configured.meta_data.to.max,
                });
                setStepSIPSlider({
                    'min': data.admin_configured.meta_data.step_sip.min,
                    'max': data.admin_configured.meta_data.step_sip.max,
                });

                setReturnsData(returns);
                setInvestmentStyleId(data.investment_style);
                setFundsList(returns[data.investment_style.toString()].fund_list);
                setReturnsPercentage(returns[data.investment_style.toString()].finozone);
                setFdReturnsPercentage(returns[data.investment_style.toString()].fd);

                if (data.is_configured) {
                    let configuration = data.user_configured;
                    setSIP(configuration.sip);
                    setStepSIP(configuration.step_sip);
                    setLumpsum(configuration.lumpsum);
                    setCurrentAge(configuration.additional_data.current_age != undefined && configuration.additional_data.current_age);
                    setEducationAge(configuration.additional_data.education_age != undefined && configuration.additional_data.education_age);
                } else {
                    setCurrentAge(data.admin_configured.meta_data.from.default);
                    setEducationAge(data.admin_configured.meta_data.to.default);
                }
            } else {
                Toast.show({ type: 'failure', text1: response.data });
            }
            setScreenLoading(false);
        } catch (error) {
            // console.log('goal details error |', error);
            setScreenLoading(false);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.WHITE} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexGrowOne]}>

                {
                    screenLoading == true ? (
                        <View style={[Styles.flexOne, Styles.center]}>
                            <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                        </View>
                    ) : (
                        <View style={[Styles.flexOne]}>
                            <ScrollView style={[Styles.flexOne, Styles.paddingHorizontal16]}
                                contentContainerStyle={[Styles.flexGrowOne]}
                                showsVerticalScrollIndicator={false}
                                scrollEnabled={true}
                                bounces={false}
                                keyboardShouldPersistTaps={'always'}
                                overScrollMode={'never'}>

                                {/* navigation bar */}
                                <CustomNavBar navigationEnabled={true}
                                    title={null}
                                    rightIcon={null} />

                                <View style={[Styles.padding16, Styles.backgroundColorWhite, Styles.borderRadius16, Styles.borderWidth1, Styles.borderColorGreyishWhite]}>

                                    {/* background image */}
                                    <Image source={require('../../../Assets/images/goal-detail-bg.png')}
                                        style={[Styles.width120, Styles.height117, Styles.position, Styles.right0, Styles.topMinus14]}
                                        resizeMode={'contain'} />

                                    <View style={[Styles.rowSpaceCenter, Styles.marginBottom16]}>
                                        <Text style={[Styles.manropeBold, Styles.colorBlackTheme, Styles.fontSize24, Styles.lineHeight30, Styles.flexOne]}
                                            numberOfLines={2}>
                                            {adminData.name}
                                        </Text>
                                        <Image source={{ uri: adminData.icon }}
                                            // defaultSource={{ uri: adminData.icon }}
                                            style={[Styles.heightWidth56]} />
                                    </View>

                                    {/* lumpsum */}
                                    <AmountTextInput label='Lumpsum amount'
                                        value={lumpsum}
                                        error={lumpsumError}
                                        inputRef={lumpsumRef}
                                        keyboardType={'number-pad'}
                                        maxLength={7}
                                        returnKeyType={Platform.OS == 'android' ? 'next' : 'done'}
                                        placeHolder='50,000'
                                        onSubmitEditing={() => SIPRef.current.focus()}
                                        onChangeText={val => {
                                            setLumpsum(val);
                                        }} />

                                    {/* SIP */}
                                    <AmountTextInput label='SIP amount'
                                        value={sip}
                                        error={SIPError}
                                        inputRef={SIPRef}
                                        keyboardType={'number-pad'}
                                        maxLength={7}
                                        returnKeyType={'done'}
                                        placeHolder='5,000'
                                        onSubmitEditing={() => SIPRef.current.blur()}
                                        onChangeText={val => {
                                            setSIP(val);
                                        }} />

                                    {/* current age slider */}
                                    <View style={[Styles.rowCenter, Styles.marginBottom8]}>
                                        <Text style={[Styles.manropeRegular, Styles.colorGunSmokeGrey, Styles.fontSize14, Styles.lineHeight20]}>
                                            Current age of child {' '}
                                            <Text style={[Styles.colorBlackTheme, Styles.manropeBold]}>
                                                {currentAge} {currentAge > 1 ? 'years' : 'year'}
                                            </Text>
                                        </Text>
                                    </View>
                                    <Slider min={currentAgeSlider['min']}
                                        max={currentAgeSlider['max']}
                                        values={[currentAge]}
                                        step={1}
                                        type={2}
                                        sliderLength={CONSTANTS.Width296}
                                        error={currentAgeError}
                                        onValuesChange={(value) => _handleSlider(value, 1)} />

                                    {/* retirement age slider */}
                                    <View style={[Styles.rowCenter, Styles.marginBottom8]}>
                                        <Text style={[Styles.manropeRegular, Styles.colorGunSmokeGrey, Styles.fontSize14, Styles.lineHeight20]}>
                                            Education age of my child starts at {' '}<Text style={[Styles.colorBlackTheme, Styles.manropeBold]}>{educationAge} {educationAge > 1 ? 'years' : 'year'}</Text>
                                        </Text>
                                    </View>
                                    <Slider min={educationAgeSlider['min']}
                                        max={educationAgeSlider['max']}
                                        values={[educationAge]}
                                        step={1}
                                        type={2}
                                        sliderLength={CONSTANTS.Width296}
                                        error={educationAgeError}
                                        onValuesChange={(value) => _handleSlider(value, 2)} />

                                    {/* SIP step up slider */}
                                    <View style={[Styles.rowCenter, Styles.marginBottom8]}>
                                        <Text style={[Styles.manropeRegular, Styles.colorGunSmokeGrey, Styles.fontSize14, Styles.lineHeight20]}>
                                            Increase my SIP annually{' '} <Text style={[Styles.colorBlackTheme, Styles.manropeBold]}>{stepSIP}%</Text>
                                        </Text>
                                    </View>
                                    <Slider min={stepSIPSlider['min']}
                                        max={stepSIPSlider['max']}
                                        values={[stepSIP]}
                                        step={1}
                                        type={3}
                                        sliderLength={CONSTANTS.Width296}
                                        onValuesChange={(value) => _handleSlider(value, 3)} />
                                </View>

                                {/* investment styles selection */}
                                <InvestmentStyle selectedId={investmentStyleId}
                                    onChange={_handleInvestmentStyleChange} />

                                {/* investment funds */}
                                <GoalFunds data={fundsList} />

                                {/* investment value and returns chart */}
                                {
                                    corpus > 0 &&
                                    <GoalReturnsChart data={{
                                        fd: fdValue,
                                        finvesto: targetValue,
                                        corpus: corpus,
                                        finvesto_returns_p: returnsPercentage,
                                        investment_style_id: investmentStyleId
                                    }} />
                                }
                                {/* <View style={[Styles.marginBottom56]} /> */}
                            </ScrollView>

                            {/* primary button */}
                            <View style={[Styles.padding16]}>
                                <PrimaryButton label={'Invest Now'}
                                    loading={apiLoading}
                                    type={2}
                                    onPress={_handlePrimaryButton} />
                            </View>
                        </View>
                    )
                }

            </KeyboardAvoidingView>

            {/* toaster */}
            <ToastView />
        </SafeAreaView>
    )
}