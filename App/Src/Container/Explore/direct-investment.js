/*
 *   File : direct-investment.js
 *   Author URI : https://evoqins.com
 *   Description : screen for investment for mutual funds directly
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState, useEffect, useRef } from "react";
import { View, Text, ScrollView, StatusBar, ActivityIndicator, TouchableOpacity, KeyboardAvoidingView, Platform, Image, Keyboard } from 'react-native';
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";

//manual imports
import { CustomNavBar, CustomTab } from "../../Components/Header";
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { AmountTextInput, Slider } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";
import { Store } from "../../../Store";
import { Service } from "../../../Service";
import { _formatToRupees, _getSignupProgress } from "../../../Helper";
import { InvestSuccessModal } from "../../Components/Modal";

const TABS_DATA = [
    {
        id: 1,
        name: 'SIP',
        disabled: false,
    },
    {
        id: 2,
        name: 'Lumpsum',
        disabled: false,
    }
];

export default function DirectInvestment(props) {

    const PROGRESS_DATA = Store.getState().Reducer.SIGNUP_PROGRESS;

    // navigation declaration
    const navigation = useNavigation();

    // reference declaration
    const sipRef = useRef();
    const lumpsumRef = useRef();

    // useState variables
    const [activeTab, setActiveTab] = useState(props.route.params.activeTab ? props.route.params.activeTab : 1);
    const [data, setData] = useState(props.route.params?.data);
    const [screenLoading, setScreenLoading] = useState(false);
    const [apiLoading, setApiLoading] = useState(false)
    const [summaryData, setSummaryData] = useState({});
    const [sip, setSip] = useState(0);
    const [sipError, setSipError] = useState('');
    const [stepSIP, setStepSIP] = useState(0);
    const [modalVisible, setModalVisible] = useState(false);
    const [stepSIPSlider, setStepSIPSlider] = useState({
        'min': 0,
        'max': 50,
    });
    const [lumpsum, setLumpsum] = useState(0);
    const [lumpsumError, setLumpsumError] = useState('');
    const [mandateStatus, setMandateStatus] = useState(false);
    const [paramsData, setParamsData] = useState(props.route.params);

    useEffect(() => {
        setData(props.route.params?.data);
        console.log('props.route.params?.data', props.route.params?.data)
    }, [props.route.params.data]);

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            let available_investments = props.route.params.data.available_investments;
            TABS_DATA[0].disabled = !available_investments.sip_invest;
            TABS_DATA[1].disabled = !available_investments.lumpsum_invest;
            // if (available_investments.sip_invest == false) {
            //     setActiveTab(2);
            // }
            if (paramsData?.data?.flow === 'BASKET') {
                _getBasketInvestmentSummary();
            } else {
                _getFundInvestmentSummary();
            }
        });
        return unsubscribe;
    }, []);

    // clearing errors
    useEffect(() => {
        setSipError('');
    }, [sip, activeTab]);

    useEffect(() => {
        setLumpsumError('');
    }, [lumpsum, activeTab]);

    // selected_data
    const _handleSelectTab = (item) => {
        setActiveTab(item.id);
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

    // inputs validation
    const _validateFields = () => {

        let min_lumpsum = summaryData.min_investments.lumpsum;
        let min_sip = summaryData.min_investments.sip;
        if (data.available_investments.sip_invest == true && activeTab == 1) {
            if (sip == 0) {
                setSipError('SIP amount is required');
                sipRef.current.focus();
                return false;
            } else if (sip < summaryData.min_investments.sip) {
                setSipError(`Minimum SIP ₹${_formatToRupees(min_sip)} required`);
                sipRef.current.focus();
                return false;
            }
        }
        if (data.available_investments.lumpsum_invest == true && activeTab == 2) {
            if (lumpsum == 0) {
                setLumpsumError('Lumpsum amount is required');
                lumpsumRef.current.focus();
                return false;
            } else if (lumpsum < summaryData.min_investments.lumpsum) {
                setLumpsumError(`Minimum Lumpsum amount of ₹${_formatToRupees(min_lumpsum)} required`);
                lumpsumRef.current.focus();
                return false;
            }

        }
        return true;
    }

    // handling primary button
    const _handlePrimaryButton = async () => {
        let is_valid = _validateFields();
        Keyboard.dismiss();
        if (is_valid == true && (PROGRESS_DATA.status == 'INVESTED' || PROGRESS_DATA.status == 'VERIFIED' || PROGRESS_DATA.status == 'ACCOUNT_CREATED')) {
            let data = {
                id: summaryData.id,
                type: props.route.params.data.type,
                name: summaryData.name,
                lumpsum: { amount: lumpsum },
                sip: { amount: sip, step_sip: stepSIP },
                // lumpsum: activeTab == 1 ? null : { amount: lumpsum },
                // sip: activeTab == 1 ? { amount: sip, step_sip: stepSIP } : null,
                sip_dates: summaryData.sip_dates,
                mandate_status: summaryData.mandate_status,
            };
            navigation.navigate('invest', {
                from: props.route.params?.data?.flow == 'BASKET' ? 'basket' : 'mf',
                data: data,
                // mandate_status: mandateStatus
            });
        }
    }

    // API - get basket investment summary
    const _getBasketInvestmentSummary = async () => {
        let api = 'baskets/summary';
        let is_get = false;
        let params = {
            basket_id: paramsData?.data?.id,
        };

        try {
            setScreenLoading(true);
            let response = await Service(is_get, api, params);
            console.log(api, 'response |summary', response, params);
            if (response.status_code == 200) {
             
                let { data } = response;

                let sip_dates_format = [];
                if (data.sip_dates != null) {
                    let sip_dates = data.sip_dates.split(',');
                    sip_dates_format = sip_dates.map((item) => Number(item));
                }

                let mf_data = {
                    id: props.route.params.data.id,
                    name: data?.basket,
                    type: props.route.params.data.type,
                    image: data.image,
                    nav: null,
                    sip_dates: sip_dates_format,
                    min_investments: {
                        sip: data?.min_investment?.min_invest_sip,
                        lumpsum: data?.min_investment?.min_invest,
                    },
                    mandate_status: data.mandate_status,
                };
                setSummaryData(mf_data);
                // setMandateStatus(data.mandate_status);
            }
            setScreenLoading(false);
        } catch (error) {
            console.log(api + 'catch error |', error);
        }
    }

    // API - api to get the fund details;
    const _getFundInvestmentSummary = async () => {
        let api = 'mf/summary';
        let is_get = false;
        let params = {
            mf_id: props.route.params.data.id,
            type: props.route.params.data.type
        };

        try {
            setScreenLoading(true);
            let response = await Service(is_get, api, params);
            console.log(api, 'response |summary', response, params);
            if (response.status_code == 200) {
                let { data } = response;

                let sip_dates_format = [];
                if (data.sip_dates != null) {
                    let sip_dates = data.sip_dates.split(',');
                    sip_dates_format = sip_dates.map((item) => Number(item));
                }

                let mf_data = {
                    id: props.route.params.data.id,
                    name: data.name,
                    type: props.route.params.data.type,
                    image: data.image,
                    nav: data.nav,
                    sip_dates: sip_dates_format,
                    min_investments: data.min_investment,
                    mandate_status: data.mandate_status,
                };
                setSummaryData(mf_data);
                // setMandateStatus(data.mandate_status);
            }
            setScreenLoading(false);
        } catch (error) {
            console.log(api + ' error |', error);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.WHITE} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={true}
                style={[Styles.flexOne]}>

                {/* navigation bar */}
                <View style={[Styles.paddingHorizontal16]}>
                    <CustomNavBar navigationEnabled={true}
                        title={'Start investment'} />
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
                                style={[Styles.flexOne]}
                                contentContainerStyle={[Styles.flexGrowOne]}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}>

                                <View style={[Styles.padding16, Styles.marginTop24, Styles.backgroundColorGreyWhite, Styles.borderRadius8, Styles.marginHorizontal16]}>

                                    {/* image and name */}
                                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                                        <Image source={{ uri: summaryData.image }}
                                            style={[Styles.heightWidth36, Styles.marginRight8]}
                                            resizeMode='contain' />
                                        <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize16, Styles.lineHeight20, Styles.fullWidth90]}
                                            numberOfLines={2}>
                                            {summaryData.name}
                                        </Text>
                                    </View>

                                    {/* nav */}
                                    {
                                        (summaryData?.nav != null) && (
                                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8]}>
                                                <Text style={[Styles.manropeSemiBold, Styles.colorLiteGrey, Styles.fontSize14, Styles.lineHeight20]}>
                                                    NAV
                                                </Text>
                                                <View style={[Styles.marginLeft8]}>
                                                    <Text style={[Styles.manropeSemiBold, Styles.colorSuccessGreen, Styles.fontSize14, Styles.lineHeight20]}>
                                                        ₹{summaryData.nav}
                                                    </Text>
                                                </View>
                                            </View>
                                        )
                                    }
                                </View>

                                {/*  select tab bar  */}
                                <View style={[Styles.marginVertical16]}>
                                    <CustomTab activeTab={activeTab}
                                        data={TABS_DATA}
                                        disabled={screenLoading}
                                        onSelectTab={_handleSelectTab} />
                                </View>

                                {
                                    (data.available_investments.sip_invest == true && activeTab == 1) &&
                                    <View style={[Styles.padding16]}>
                                        <AmountTextInput label='SIP amount'
                                            labelColor={COLORS.THEME_BLACK}
                                            placeHolder={summaryData?.min_investments?.sip.toString()}
                                            value={sip}
                                            error={sipError}
                                            inputRef={sipRef}
                                            keyboardType={'number-pad'}
                                            maxLength={7}
                                            returnKeyType={'done'}
                                            isMandatory={true}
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
                                            onValuesChange={(value) => _handleSlider(value)} />
                                    </View>
                                }
                                {
                                    (data.available_investments.lumpsum_invest == true && activeTab == 2) &&
                                    <View style={[Styles.padding16]}>
                                        <AmountTextInput label='Lumpsum amount'
                                            labelColor={COLORS.THEME_BLACK}
                                            // placeHolder='5,000'
                                            placeHolder={summaryData?.min_investments?.lumpsum.toString()}
                                            value={lumpsum}
                                            error={lumpsumError}
                                            inputRef={lumpsumRef}
                                            keyboardType={'number-pad'}
                                            maxLength={7}
                                            returnKeyType={'done'}
                                            isMandatory={true}
                                            onSubmitEditing={() => lumpsumRef.current.blur()}
                                            onChangeText={(value) => {
                                                setLumpsum(value);
                                            }} />
                                    </View>
                                }

                            </ScrollView>
                            <View style={[Styles.padding16]}>
                                <PrimaryButton label={'Invest Now'}
                                    loading={apiLoading}
                                    onPress={_handlePrimaryButton} />
                            </View>
                        </View>
                    )
                }
            </KeyboardAvoidingView>

            {
                <InvestSuccessModal show={modalVisible}
                    title={'Investment successful'}
                    description={'Your goal investment order payment has been successful. You can track the order in the orders listing. Wait for T+5 days to get the allocation updated in your account. '}
                    onClose={_closeModal}
                    label={'View Order'}
                    onPrimaryButton={_onNavigation} />
            }
        </SafeAreaView>
    )
}