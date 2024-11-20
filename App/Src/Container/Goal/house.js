/*
    File : house.js
    Author URI : https://evoqins.com
    Description : house goal screen
    Integrations : react-native-toast-message
    Version : v1.1
*/

import React, { useRef, useEffect, useState, } from 'react';
import { SafeAreaView, KeyboardAvoidingView, ScrollView, Platform, StatusBar, View, Text, Image, Keyboard } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';

// manual imports
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { CustomNavBar } from '../../Components/Header';
import { AmountTextInput, Slider } from '../../Components/FormElement';
import { InvestmentStyle, GoalFunds } from '../../Components/Card';
import { _formatToRupees } from '../../../Helper/converter';
import { GoalReturnsChart } from '../../Components/Charts';
import { PrimaryButton } from '../../Components/Button';
import { ActivityIndicator } from 'react-native';
import { ToastView } from "../../Components/Toast";
import { _checkKycStatus, _getCorpus, _getFdReturns, _getFinvestoReturns, _getGoalDetails, _setGoalDetails } from '../../../Helper';
import { Store } from '../../../Store';

export default function House(props) {

    const USER_DETAIL = Store.getState().Reducer.USER_DATA;

    //useRef variables
    const lumpsumRef = useRef();
    const sipRef = useRef();

    // navigation declaration
    const navigation = useNavigation();

    // useState variables
    const [goalId, setGoalId] = useState(props.route.params.goal_id);
    const [screenLoading, setScreenLoading] = useState(true);
    const [apiLoading, setApiLoading] = useState(false);
    const [userData, setUserData] = useState({});
    const [lumpsum, setLumpsum] = useState(0);
    const [lumpsumError, setLumpsumError] = useState('');
    const [sip, setSIP] = useState(0);
    const [sipError, setSipError] = useState('');
    const [tenure, setTenure] = useState(5);
    const [tenureSlider, setTenureSlider] = useState({});
    const [stepSIPSlider, setStepSIPSlider] = useState({});
    const [stepSIP, setStepSIP] = useState(6);
    const [investmentStyleId, setInvestmentStyleId] = useState(1);
    const [adminData, setAdminData] = useState({});
    const [fundsList, setFundsList] = useState([]);
    const [returnsData, setReturnsData] = useState({});
    const [returnsPercentage, setReturnsPercentage] = useState(null);
    const [fdReturnsPercentage, setFdReturnsPercentage] = useState(null);
    const [corpus, setCorpus] = useState(0);
    const [fdValue, setFdValue] = useState(0);
    const [targetValue, setTargetValue] = useState(0);

    useEffect(() => {
        _getDetails();
    }, []);

    // clear lumpsum error
    useEffect(() => {
        setLumpsumError('');
    }, [lumpsum]);

    // clear sip error
    useEffect(() => {
        setSipError('');
    }, [sip]);

    // returns calculations
    useEffect(() => {
        if (sip > 0 || lumpsum > 0) {
            let target_value = _getFinvestoReturns(sip, lumpsum, returnsPercentage, tenure, stepSIP);
            setTargetValue(target_value);
            let invested_value = _getCorpus(sip, lumpsum, tenure, stepSIP);
            setCorpus(invested_value);
            let fd_value = _getFdReturns(sip, lumpsum, fdReturnsPercentage, tenure, stepSIP);
            setFdValue(fd_value);
        }
    }, [sip, lumpsum, returnsPercentage, tenure, stepSIP]);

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
    };

    // handle slider change
    const _handleSlider = (value, type) => {
        if (type == 1) {
            setTenure(value);
        } else if (type == 2) {
            setStepSIP(value);
        }
    };

    // handling validation 
    const _validateFields = () => {
        if (lumpsum == 0 && sip == 0) {
            Toast.show({ type: 'failure', text1: 'Either SIP or lumpsum amount is required' });
            return false;
        }
        return true;
    };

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
                investment_style: investmentStyleId
            }

            try {
                let response = await _setGoalDetails(params);
                console.log('response |', JSON.stringify(response));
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
        };
    }

    // API - api to get the goal details
    const _getDetails = async () => {
        let params = {
            goal_id: goalId,
            is_invested: false
        }

        try {
            let response = await _getGoalDetails(params);
            console.log('response |', JSON.stringify(response), params);
            if (response.status == true) {
                let data = response.data;
                let returns = data.returns;

                setAdminData(data.admin_configured);
                setUserData(data.user_configured);
                setTenureSlider({
                    'min': data.admin_configured.meta_data.tenure.min,
                    'max': data.admin_configured.meta_data.tenure.max,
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
                    setTenure(configuration.tenure);
                    setSIP(configuration.sip);
                    setStepSIP(configuration.step_sip);
                    setLumpsum(configuration.lumpsum);
                } else {
                    setTenure(data.admin_configured.meta_data.tenure.default);
                }
            } else {
                Toast.show({ type: 'failure', text1: response.data });
            }
            setScreenLoading(false);
        } catch (error) {
            // console.log('goal details error |', error);
            setScreenLoading(false);
        }
    };

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
         forceInset={[CONSTANTS.forceInset]}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.WHITE}/>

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
                            <ScrollView bounces={false}
                                showsVerticalScrollIndicator={false}
                                keyboardShouldPersistTaps='always'
                                overScrollMode={'never'}
                                style={[Styles.flexOne, Styles.paddingHorizontal16]}
                                contentContainerStyle={[Styles.flexGrowOne]}>

                                {/* navigation bar */}
                                <CustomNavBar navigationEnabled={true}
                                    title={null}
                                    rightIcon={null} />

                                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderRadius16, Styles.padding16, Styles.borderWidth1, Styles.borderColorGreyishWhite]}>

                                    {/* background image */}
                                    <Image source={require('../../../Assets/images/goal-detail-bg.png')}
                                        style={[Styles.width120, Styles.height117, Styles.position, Styles.right0, Styles.topMinus14]}
                                        resizeMode={'contain'} />

                                    {/* goal title */}
                                    <View style={[Styles.row, Styles.spaceBetween, Styles.marginBottom16]}>
                                        <Text style={[Styles.manropeBold, Styles.fontSize24, Styles.lineHeight30, Styles.colorBlackTheme, Styles.flexOne]}
                                            numberOfLines={2}>
                                            {adminData.name}
                                        </Text>
                                        <Image source={{ uri: adminData.icon }}
                                            style={[Styles.heightWidth56]} />
                                    </View>


                                    {/* lumpsum input */}
                                    <AmountTextInput label='Lumpsum amount'
                                        placeHolder='25,000'
                                        value={lumpsum}
                                        error={lumpsumError}
                                        inputRef={lumpsumRef}
                                        keyboardType={'number-pad'}
                                        maxLength={7}
                                        returnKeyType={Platform.OS == 'android' ? 'next' : 'done'}
                                        isMandatory={true}
                                        onSubmitEditing={() => sipRef.current.focus()}
                                        onChangeText={(value) => {
                                            setLumpsum(value);
                                        }} />

                                    {/* sip input */}
                                    <AmountTextInput label='SIP amount'
                                        placeHolder='10,000'
                                        value={sip}
                                        error={sipError}
                                        inputRef={sipRef}
                                        keyboardType={'number-pad'}
                                        maxLength={7}
                                        returnKeyType={'done'}
                                        isMandatory={true}
                                        onSubmitEditing={() => sipRef.current.blur()}
                                        onChangeText={(value) => {
                                            setSIP(value);
                                        }} />

                                    {/* turnover slider */}
                                    <Text style={[Styles.manropeRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorSecondaryGrey]}>
                                        Tenure
                                        <Text style={[Styles.manropeBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlackTheme]}>
                                            {''} {tenure} year{tenure > 1 && 's'}
                                        </Text>
                                    </Text>
                                    <Slider min={tenureSlider['min']}
                                        max={tenureSlider['max']}
                                        values={[tenure]}
                                        step={1}
                                        type={2}
                                        sliderLength={CONSTANTS.Width296}
                                        onValuesChange={(value) => _handleSlider(value, 1)} />

                                    {/* SIP slider */}
                                    <Text style={[Styles.manropeRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorSecondaryGrey, Styles.marginTop16]}>
                                        Increase my SIP annually
                                        <Text style={[Styles.manropeBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlackTheme]}>
                                            {''} {stepSIP}%
                                        </Text>
                                    </Text>
                                    <Slider min={stepSIPSlider['min']}
                                        max={stepSIPSlider['max']}
                                        values={[stepSIP]}
                                        step={1}
                                        type={3}
                                        sliderLength={CONSTANTS.Width296}
                                        onValuesChange={(value) => _handleSlider(value, 2)} />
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
        </SafeAreaView >
    )
}