/*
 *   File : invest.js
 *   Author URI : https://evoqins.com
 *   Description : screen for invest popup
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef, Fragment } from "react";
import { View, Text, ScrollView, StatusBar, Platform, KeyboardAvoidingView, TouchableOpacity, ActivityIndicator, Keyboard, BackHandler, NativeModules, Image } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { _formatToRupees } from "../../../Helper/converter";
import { CustomTextInput, RadioGroup } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";
import { InvestSuccessModal, SIPCalender, UpiPaymentLoaderModal, VerifyOtpModal } from "../../Components/Modal";
import { Service } from "../../../Service";
import { ToastView } from "../../Components/Toast";
import { Store } from "../../../Store";
import { _sendAuthenticationOtp } from "../../../Helper";

// Hardcoded UPI Intent URL - update with your payment provider's UPI URI
const UPI_INTENT_URL = 'upi://pay?pa=merchant@upi&pn=Merchant%20Name&am=100&cu=INR';

const UPI_IMAGES = [
    { ios: 'phonepe', image: require('../../../Assets/images/phonepe.png'), android: 'com.phonepe.app' },
    { ios: 'gpay', image: require('../../../Assets/images/googlepay.png'), android: 'com.google.android.apps.nbu.paisa.user' },
    { ios: 'paytmmp', image: require('../../../Assets/images/paytm.png'), android: 'net.one97.paytm' },
];

const RADIO_DATA = [
    // {
    //     id: 1,
    //     value: 'UPI',
    //     display_name: 'UPI'
    // },
    {
        id: 2,
        value: 'NETBANKING',
        display_name: 'Net banking'
    }
];

export default function Invest(props) {

    // useRef variables
    const otpRef = useRef();

    // Native Modules - UPI Intent
    const { UpiIntent } = NativeModules;

    // navigation declaration
    const navigation = useNavigation();

    // useStates declaration
    const [screenLoading, setScreenLoading] = useState(true);
    const [investFrom, setInvestFrom] = useState(props.route.params.from);
    const [paymentId, setPaymentId] = useState(RADIO_DATA[0].id);
    const [investData, setInvestData] = useState({});
    const [timer, setTimer] = useState(30);
    const [paymentIdError, setPaymentIdError] = useState('');
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [investStyle, setInvestStyle] = useState('');
    const [investColor, setInvestColor] = useState('');
    const [investIcon, setInvestIcon] = useState('');
    const [sipDateVisible, setSipDateVisible] = useState(false);
    const [sipDate, setSipDate] = useState('');
    const [afterDate, setAfterDate] = useState('');
    const [dateToday, setDateToday] = useState('');
    const [mandateStatus, setMandateStatus] = useState(false);
    const [amountType, setAmountType] = useState('');
    const [sipDatesAllowed, setSipDatesAllowed] = useState([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [otpModalVisible, setOtpModalVisible] = useState(false);
    const [modalLoader, setModalLoader] = useState(false);
    const [upi, setUpi] = useState('');
    const [upiError, setUpiError] = useState('');
    const [upiData, setUpiData] = useState([]);
    const [upiType, setUpiType] = useState({ type: '', pkg: '' });

    useEffect(() => {
        setInvestFrom(props.route.params.from);
    }, [props.route.params.from]);

    useEffect(() => {
        let today = new Date();
        let date_today = today.getDate();
        setDateToday(date_today);
        let tomorrow = today.getDate() + 1;
        if (tomorrow > 28) {
            setSipDate('1');
        } else {
            setSipDate(tomorrow.toString());
        }
    }, []);

    // preventing hardware back button when api is in progress
    useEffect(() => {
        const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
            return apiLoading;
        });
        return () => backHandler.remove();
    }, []);

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            if (props.route.params.from == 'goal') {
                if (props.route.params.data.type == null) {
                    _getInvestmentSummary();
                } else {
                    let data = props.route.params.data;
                    console.log('data :::', data);

                    let invest_data = {
                        name: data.name,
                        id: props.route.params.data.id,
                        lumpsum: data.lumpsum != null ? data.lumpsum.amount : 0,
                        sip: data.sip != null ? data.sip.amount : 0,
                        tenure: data.tenure,
                        step_sip: data.sip != null ? Number(data.sip.step_sip) : null,
                        investment_style_id: data.investment_style_id,
                        type: props.route.params.data.type,
                        mandate_status_data: props.route.params?.data.mandate_status
                    }
                    setInvestData(invest_data);
                    setSipDatesAllowed(props.route.params.data.sip_dates);
                    setMandateStatus(props.route.params?.data.mandate_status);
                    // setMandateStatus(true);
                    // mandate creation is only required if sip is included in the goal
                    // if (data.sip != null && data.sip.amount > 0) {
                    //     console.log('12');
                    //     _getMandateCheck(!false);
                    // } else {
                    //     setMandateStatus(true);
                    //     setScreenLoading(false);
                    // }
                    setScreenLoading(false);
                }
            } else {
                let invest_data = {
                    name: props.route.params.data.name,
                    id: props.route.params.data.id,
                    // id: 39,
                    lumpsum: props.route.params.data.lumpsum != null ? props.route.params.data.lumpsum.amount : 0,
                    sip: props.route.params.data.sip != null ? props.route.params.data.sip.amount : 0,
                    // tenure: props.route.params.data.sip != null ? props.route.params.data.sip.tenure : null,
                    step_sip: props.route.params.data.sip != null ? Number(props.route.params.data.sip.step_sip) : null,
                    type: props.route.params.data.type,
                    mandate_status_data: props.route.params?.data.mandate_status
                }
                setInvestData(invest_data);
                setSipDatesAllowed(props.route.params.data.sip_dates);
                setMandateStatus(props.route.params?.data.mandate_status);
                // if (invest_data.sip != 0 && props.route.params.mandate_status == false) {
                //     setMandateStatus(false);
                // } else {
                //     setMandateStatus(true);
                // }
                // if (invest_data.sip != null && props.route.params.mandate_status == false) {
                //     console.log('23');
                //     _getMandateCheck(!false);
                // } else {
                //     setMandateStatus(true);
                //     setScreenLoading(false);
                // }
                setScreenLoading(false);
            }
        });

        return unsubscribe;
    }, [navigation]);


    useEffect(() => {
        // setInvestData(props.route.params.data);
        if (investData.sip != 0 && investData.lumpsum != 0) {
            setAmountType('SIP and lumpsum');
        } else if (investData.sip != 0) {
            setAmountType('SIP');
        } else {
            setAmountType('lumpsum');
        }
    }, [investData]);

    useEffect(()=> {
        setUpiError('');
    }, [upi])

    // Fetch installed UPI apps on mount
    useEffect(() => {
        if (UpiIntent && typeof UpiIntent.getInstalledUpiApps === 'function') {
            _getUpiApps();
        }
    }, []);

    // resend timer
    useEffect(() => {
        if (timer > 0) {
            setTimeout(() => setTimer(timer - 1), 1000);
        }
    }, [timer]);

    useEffect(() => {
        if (investFrom == 'mf' || investFrom == 'basket') {
            return;
        }
        switch (investData.investment_style_id) {
            case 1:
                setInvestColor(COLORS.ELF_GREEN);
                setInvestStyle('Conservative');
                setInvestIcon('rupees');
                break;
            case 2:
                setInvestColor(COLORS.TEAL_BLUE);
                setInvestStyle('Balanced');
                setInvestIcon('money');
                break;
            case 3:
                setInvestColor(COLORS.BUTTON_COLOR);
                setInvestStyle('Aggressive');
                setInvestIcon('bank');
                break;
            default:
                setInvestColor(COLORS.SUCCESS_GREEN);
                setInvestStyle('Conservative');
                setInvestIcon('rupees');
                break;
        }
    }, [investData]);

    useEffect(() => {
        _setAfterDate();
    }, [sipDate]);

    // useEffect(() => {
    //     if (mandateStatus == true) {
    //         let params = {
    //             type: investFrom == 'goal' ? 'Goal' : investFrom == 'basket' ? 'Basket' : 'MF'
    //         }
    //         _sendAuthenticationOtp(params);
    //     }
    // }, [mandateStatus]);

    // clearing otp error
    useEffect(() => {
        setOtpError('');
    }, [otp])

    // handling closing
    const _goBack = () => {
        navigation.goBack();
    }

    // handling calendar
    const _openCalendar = () => {
        setSipDateVisible(true);
    }

    // handling payment methods
    const _handlePaymentChange = (id) => {
        setPaymentId(id);
    }

    // Fetch installed UPI apps from native module
    const _getUpiApps = async () => {
        try {
            const installedApps = await UpiIntent.getInstalledUpiApps();
            if (Platform.OS === 'android') {
                const appsArray = JSON.parse(installedApps);
                const upiAppLabels = {
                    "net.one97.paytm": "Paytm",
                    "com.google.android.apps.nbu.paisa.user": "Google Pay",
                    "com.phonepe.app": "PhonePe",
                    "in.amazon.mShop.android.shopping": "Amazon Pay",
                    "in.org.npci.upiapp": "BHIM",
                };
                const mappedApps = appsArray.map((pkg) => ({
                    name: upiAppLabels[pkg] || "Unknown UPI App",
                    package: pkg,
                }));
                setUpiData(mappedApps);
            } else {
                const upiAppLabels = {
                    "paytmmp": "Paytm",
                    "gpay": "Google Pay",
                    "phonepe": "PhonePe",
                    "amazonpay": "Amazon Pay",
                    "bhim": "BHIM",
                };
                const mappedApps = installedApps.map((pkg) => ({
                    name: upiAppLabels[pkg] || pkg,
                    package: pkg,
                }));
                setUpiData(mappedApps);
            }
        } catch (e) {
            console.warn("Error fetching UPI apps:", e);
        }
    };

    // Handle UPI app selection
    const _handleUpiSelect = (pkg, type, name) => {
        setUpiType({ type, pkg });
        setUpiError('');
        Keyboard.dismiss();
    };

    // Open UPI app with hardcoded intent URL
    const _handleOpenUpi = async () => {
        if (!UpiIntent) {
            Toast.show({ type: 'failure', text1: 'UPI Intent not available' });
            return;
        }
        try {
            const uri = UPI_INTENT_URL;
            if (upiType.pkg && upiType.pkg !== 'other') {
                await UpiIntent.launchApp(uri, upiType.pkg);
            } else {
                await UpiIntent.launchUpi(uri);
            }
            Toast.show({ type: 'success', text1: 'Opening UPI app' });
        } catch (error) {
            Toast.show({ type: 'failure', text1: error.message || 'Failed to open UPI app' });
        }
    }

    const _handleCloseOtpModal = (status) => {
        setOtpModalVisible(status);
    }

    //handling close invest modal
    const _closeModal = () => {
        let type = investFrom;
        setModalVisible(false);
        if (type == 'goal') {
            navigation.navigate('life-goals');
        } else if (type == 'basket') {
            navigation.popToTop();
        } else {
            navigation.navigate('explore-fund');
        }
    }

    const _onNavigation = () => {
        setModalVisible(false);
        navigation.popToTop();
        navigation.navigate('orders')
    }

    // handle resend otp
    const _handleResendOTP = async () => {
        setTimer(30);
        // _getOTP(true);
        let params = {
            type: investFrom == 'goal' ? 'Goal' : investFrom == 'basket' ? 'Basket' : 'MF'
        }
        let otp_response = await _sendAuthenticationOtp(params);
        if (otp_response.status == true) {
            Toast.show({ type: 'success', text1: 'otp re-sent successfully' });
        } else {
            Toast.show({ type: 'failure', text1: otp_response.message });
        }
    }

    // handling sip date picker
    function _handleDatePicker(date) {
        setSipDate(date.toString());
        setSipDateVisible(false);
    }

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

    // fields validation
    const _validateFields = () => {
        if (otp.length == 0) {
            setOtpError('Please enter otp');
            // otpRef.current.focus();
            return false;
        }
        if (otp.length != 4) {
            setOtpError('Otp must be of 4 digit');
            // otpRef.current.focus();
            return false;
        }
        return true;
    }

    // API - investment summary api
    const _getInvestmentSummary = async () => {
        let api = 'goal/summary';
        let is_get = false;
        let params = {
            goal_id: props.route.params.data.id,
            type: props.route.params.data.type
        }

        try {
            setScreenLoading(true);
            let response = await Service(is_get, api, params);
            console.log(api, 'response', JSON.stringify(response));
            if (response.status_code == 200) {
                let data = response.data;
                let invest_data = {
                    name: data.goal,
                    id: props.route.params.data.id,
                    lumpsum: data.lumpsum != null ? data.lumpsum.amount : 0,
                    sip: data.sip != null ? data.sip.amount : 0,
                    tenure: data.tenure,
                    step_sip: data.sip != null ? Number(data.sip.step_sip) : null,
                    investment_style_id: data.investment_style_id,
                    type: props.route.params.data.type,
                    mandate_status_data: data.mandate_status
                }
                setInvestData(invest_data);
                let sip_dates = data.sip_dates.split(',');
                let sip_dates_format = sip_dates.map((item) => Number(item));
                setSipDatesAllowed(sip_dates_format);

                if (data.sip != null && data.sip.amount > 0 && investData.mandate_status_data == false) {
                    console.log('_getMandateCheck 2');
                    _getMandateCheck(true, data.sip.amount);
                } else {
                    setMandateStatus(invest_data.mandate_status_data);
                    setScreenLoading(false);
                }
            }
        } catch (error) {
            // console.log(api + ' error |', error);
            setScreenLoading(false);
        }
    }


    // API - handling primary button and api to invest
    const _handlePrimaryButton = async () => {
        Keyboard.dismiss();
        // if (paymentId == 1 && upi?.length == 0) {
        //     setUpiError('Please Enter the UPI ID');
        //     return
        // }
        // if (investData.sip != 0 && mandateStatus == false) {
        if (investData.mandate_status_data == false && investData.sip != 0) {
            console.log('_getMandateCheck 1');
            
            _getMandateCheck(true, investData.sip);
            return;
        } else if (otp == 0) {
            setOtpModalVisible(true);
        }

        // let is_valid = _validateFields();
        // if (is_valid == true) {
        //     _investApi();
        // }
    }


    // API - to invest 
    const _investApi = async (otp) => {
       setModalLoader(true);
        let api = investFrom == 'goal' ? 'goal/invest' : investFrom == 'basket' ? 'baskets/v2/invest' : 'mf/v2/invest';
        let is_get = false;
        let params = investFrom == 'basket'?{
            type: props.route.params.data.type,
            basket_id: props.route.params.data.id,
            lumpsum: null,
            payment_type: paymentId == 1 ? 'UPI' : 'NETBANKING',
            sip: null,
            otp: otp,
            upi_id: null
            // upi_id: paymentId == 1 ? upi : null
        }
        :{
            type: props.route.params.data.type,
            // goal_id: investData.id,
            lumpsum: null,
            payment_type: paymentId == 1 ? 'UPI' : 'NETBANKING',
            sip: null,
            otp: otp,
            upi_id: null
            // upi_id: paymentId == 1 ? upi : null
        }

        if (investData.lumpsum != 0) {
            params.lumpsum = {
                amount: investData.lumpsum
            }
        }

        if (investFrom == 'goal') {
            params.goal_id = investData.id
            if (investData.sip != 0) {
                params.sip = {
                    amount: investData.sip,
                    date: Number(sipDate)
                }
            } else {
                params.sip = null
            }
        } else if (investFrom == 'basket') {
            params.basket_id = investData.id
            if (investData.sip != 0) {
                params.sip = {
                    amount: investData.sip,
                    date: Number(sipDate),
                    step_sip: investData.step_sip,
                    // tenure: investData.tenure
                }
            } else {
                params.sip = null
            }
        } else {
            params.mf_id = investData.id
            if (investData.sip != 0) {
                params.sip = {
                    amount: investData.sip,
                    date: Number(sipDate),
                    step_sip: investData.step_sip,
                    // tenure: investData.tenure
                }
            } else {
                params.sip = null
            }
        }

        try {
            setApiLoading(true);
            let response = await Service(is_get, api, params);
            console.log(api, ' invest api |', JSON.stringify(response), params);
            if (response.status_code == 200) {


                // sip - sip_confirmation_link
                // if (params.sip !== null) {
                //     setOtpModalVisible(false);
                //     setApiLoading(false);
                //     setModalLoader(false);
                //     console.log("response.data?.sip_confirmation_link,", response.data?.sip_confirmation_link)
                //     navigation.navigate('webview', {
                //         url: response.data.sip_confirmation_link,
                //         title: 'Confirmation',
                //         type: 5,
                //         paymentId: paymentId,
                //         orderId: response.data.order_id,
                //         from: investFrom,
                //         paramsData: params,
                //         amountType: amountType,
                //         paymentType: paymentId == 1 ? 'UPI' : 'NETBANKING',
                //         upiId: null,
                //         // upiId: paymentId == 1 ? upi : null,
                //     });
                //     return;
                // }


                setModalLoader(false);
                // setModalVisible(true);
                let payment_url = response?.data?.payment_url;
                navigation.navigate('webview', {
                    url: payment_url,
                    title: 'Payment',
                    type: 3,
                    from: investFrom,
                    paramsData: params,
                    amountType: amountType,
                    orderId: response?.data?.order_id ?? '',
                });



                //==============



                // if (paymentId == 1) {
                //     setOtpModalVisible(false);
                //     console.log("payment_url:::", payment_url);
                    
                //     console.log("response.data --->", response.data)
                //     navigation.navigate('webview', {
                //         url: payment_url,
                //         title: 'Payment',
                //         type: 6,
                //         from: investFrom,
                //         paramsData: params,
                //         amountType: amountType,
                //         orderId: response?.data?.order_id ?? '',
                //     });
                // } else if (payment_url != null && payment_url?.length != 0) {
                //     setOtpModalVisible(false);
                //     navigation.navigate('webview', {
                //         url: payment_url,
                //         title: 'Payment',
                //         type: 3,
                //         from: investFrom,
                //         paramsData: params,
                //         amountType: amountType
                //     });
                // }
                setApiLoading(false);
                setModalLoader(false);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setModalLoader(false);
                setApiLoading(false);
                // }
            }
        } catch (error) {
            setApiLoading(false);
            setModalLoader(false);
            setOtpModalVisible(false);
            console.log(api + ' error |', error);
        }
    }

    // API - api to check or create the mandate
    const _getMandateCheck = async (is_create, invest_amt) => {
        //let api = 'mandate/check';
        let api = 'mandate/v2/check';
        let is_get = false;
        let params = {
            create: is_create,
            amount: is_create == true ? invest_amt : null
        }

        if (is_create == true) {
            setApiLoading(true);
        }

        try {
            let response = await Service(is_get, api, params);
            console.log(api + ' response |========================', response, params);
            if (response.status_code == 200) {
                setMandateStatus(response.data.status);
                if (is_create) {
                    if (response.data.mandate_url != null) {
                        navigation.navigate('webview', {
                            url: response.data.mandate_url,
                            title: 'Create Mandate',
                            type: 'MANDATE',
                            from: investFrom,
                            paramsData: investData,
                            mandateId: response.data?.mandate_id,
                            callBackUrl: response.data?.status_url
                        });
                    } else {
                        Toast.show({ type: 'failure', text1: 'unable to create mandate, please try again later' });
                    }
                    setApiLoading(false);
                }
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                if (is_create) {
                    setApiLoading(false);
                }
            }
            setApiLoading(false);
            setScreenLoading(false)
        } catch (error) {
            // console.log(api + ' error |', error);
            setApiLoading(false);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.justifyFlexEnd,Styles.maxHeightkFull95, Styles.backgroundColorModal]}
            edges= {CONSTANTS.edges}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.MODAL} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.padding16,Styles.maxHeightFull95, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>

                {/* name and closing */}
                <View style={[Styles.rowSpace]}>
                    <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize16, Styles.lineHeight22, Styles.flexOne]}>
                        {investData?.name}
                    </Text>

                    <TouchableOpacity disabled={apiLoading}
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
                                contentContainerStyle={[Styles.flexGrowOne]}
                                keyboardShouldPersistTaps={'always'}>

                                {/* sip and lumpsum details */}
                                <View style={[Styles.paddingHorizontal16, Styles.paddingTop16, Styles.marginTop20, Styles.backgroundColorGreyWhite, Styles.borderRadius8, Styles.row, Styles.flexWrap]}>
                                    {
                                        investData.lumpsum != 0 &&
                                        <View style={[Styles.marginBottom16, Styles.fullWidth50]}>
                                            <View style={[Styles.marginBottom4]}>
                                                <Text style={[Styles.manropeRegular, Styles.colorSecondary, Styles.fontSize14, Styles.lineHeight20]}>
                                                    Lumpsum Amount
                                                </Text>
                                            </View>
                                            <Text style={[Styles.manropeBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                                                ₹{_formatToRupees(investData.lumpsum)}
                                            </Text>
                                        </View>
                                    }
                                    {
                                        (investData.sip != 0) &&
                                        <Fragment>
                                            <View style={[Styles.marginBottom16, Styles.fullWidth50]}>
                                                <View style={[Styles.marginBottom4]}>
                                                    <Text style={[Styles.manropeRegular, Styles.colorSecondary, Styles.fontSize14, Styles.lineHeight20]}>
                                                        SIP Amount
                                                    </Text>
                                                </View>
                                                <Text style={[Styles.manropeBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                                                    ₹{_formatToRupees(investData.sip)}
                                                </Text>
                                            </View>
                                            {
                                                investData.tenure != undefined &&
                                                <View style={[Styles.marginBottom16, Styles.fullWidth50]}>
                                                    <View style={[Styles.marginBottom4]}>
                                                        <Text style={[Styles.manropeRegular, Styles.colorSecondary, Styles.fontSize14, Styles.lineHeight20]}>
                                                            Tenure
                                                        </Text>
                                                    </View>
                                                    <Text style={[Styles.manropeBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                                                        {investData.tenure} {investData.tenure > 1 ? 'years' : 'year'}
                                                    </Text>
                                                </View>
                                            }
                                            <View style={[Styles.marginBottom16, Styles.fullWidth50]}>
                                                <View style={[Styles.marginBottom4]}>
                                                    <Text style={[Styles.manropeRegular, Styles.colorSecondary, Styles.fontSize14, Styles.lineHeight20]}>
                                                        Step up SIP
                                                    </Text>
                                                </View>
                                                <Text style={[Styles.manropeBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                                                    {investData.step_sip}%
                                                </Text>
                                            </View>
                                        </Fragment>
                                    }
                                </View>

                                {/* investment style */}
                                {
                                    investFrom == 'goal' &&
                                    <View style={[Styles.marginTop16, Styles.padding16, Styles.borderRadius8, Styles.rowSpaceCenter, Styles.borderWidth1, { borderColor: investColor }]}>
                                        <Text style={[Styles.manropeRegular, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                                            Investment style
                                        </Text>
                                        <View style={[Styles.rowCenter]}>
                                            <Text style={[Styles.manropeBold, Styles.fontSize14, Styles.lineHeight20, { color: investColor }]}>
                                                {investStyle}
                                            </Text>
                                            <Icon name={investIcon}
                                                size={CONSTANTS.Width24}
                                                color={investColor}
                                                style={[Styles.marginLeft8]} />
                                        </View>
                                    </View>
                                }

                                {
                                    (investData.sip != 0) &&
                                    <Fragment>
                                        <View style={[Styles.marginTop16]}>
                                            <Text style={[Styles.manropeSemiBold, Styles.colorSecondaryGrey, Styles.fontSize14, Styles.lineHeight20]}>
                                                Monthly SIP date
                                            </Text>
                                        </View>

                                        {/* sip date */}
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            onPress={() => _openCalendar()}
                                            style={[Styles.marginTop16, Styles.height52, , Styles.paddingHorizontal16, Styles.borderRadius8, Styles.rowSpaceCenter, Styles.borderColorLiteDarkGreyish, Styles.borderWidth1]}>
                                            <Text style={[Styles.manropeRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlackTheme]}>
                                                {`${sipDate}${afterDate} of every month`}
                                            </Text>

                                            <Icon name={'calendar'}
                                                size={CONSTANTS.Width24}
                                                color={COLORS.GUN_SMOKE_GREY} />
                                        </TouchableOpacity>

                                        {/* sip starting month info */}
                                        <View style={[Styles.rowCenter, Styles.padding8, Styles.backgroundColorAlertOrangeDull, Styles.borderRadius8, Styles.marginTop16]}>
                                            <Icon name={'info'}
                                                size={CONSTANTS.Width24}
                                                color={COLORS.ALERT_ORANGE}
                                                style={[Styles.marginRight8]} />
                                            <Text style={[Styles.manropeSemiBold, Styles.colorAlertOrange, Styles.fontSize14, Styles.lineHeight20]}>
                                                Your SIP is starting {Number(sipDate) > dateToday ? 'this' : 'next'} month
                                            </Text>
                                        </View>
                                    </Fragment>
                                }

                                {
                                    // mandateStatus == true &&   // mandate is required
                                    <Fragment>
                                        {/* radio data for payment method */}
                                        <View style={[Styles.marginTop16]}>
                                            <RadioGroup data={RADIO_DATA}
                                                label={'Payment method'}
                                                selectedId={paymentId}
                                                error={paymentIdError}
                                                onChange={_handlePaymentChange} />
                                        </View>

                                        {/* UPI Intent - Available UPI apps and Open UPI button */}
                                        {UpiIntent && false && (
                                        <View style={[Styles.marginTop16]}>
                                            <Text style={[Styles.manropeSemiBold, Styles.colorSecondaryGrey, Styles.fontSize14, Styles.lineHeight20, Styles.marginBottom8]}>
                                                Pay with UPI
                                            </Text>
                                            {upiData.length > 0 && (
                                                <View style={[Styles.row, Styles.flexWrap, Styles.marginBottom12]}>
                                                    {upiData.map((item) => {
                                                        const imgIndex = UPI_IMAGES.findIndex((img) =>
                                                            Platform.OS === 'ios' ? img.ios === item.package : img.android === item.package
                                                        );
                                                        const img = UPI_IMAGES[imgIndex]?.image;
                                                        return (
                                                            imgIndex !== -1 && (
                                                                <TouchableOpacity
                                                                    key={item.package}
                                                                    activeOpacity={CONSTANTS.activeOpacity}
                                                                    onPress={() => _handleUpiSelect(item.package, 'uri', item.name)}
                                                                    style={[
                                                                        Styles.row,
                                                                        Styles.padding12,
                                                                        Styles.borderRadius8,
                                                                        Styles.borderWidth1,
                                                                        Styles.marginRight8,
                                                                        Styles.marginBottom8,
                                                                        upiType.pkg === item.package ? { borderColor: COLORS.PRIMARY_COLOR } : Styles.borderColorLiteDarkGreyish
                                                                    ]}>
                                                                    {img && <Image source={img} style={[Styles.heightWidth40]} resizeMode="contain" />}
                                                                    <Text style={[Styles.manropeSemiBold, Styles.fontSize12, Styles.marginLeft8, upiType.pkg === item.package ? { color: COLORS.PRIMARY_COLOR } : Styles.colorBlackTheme]}>
                                                                        {item.name}
                                                                    </Text>
                                                                    <View style={[{ position: 'absolute', top: 8, right: 8 }]}>
                                                                        <Icon name={upiType.pkg === item.package ? 'radio-on' : 'radio-off'}
                                                                            color={upiType.pkg === item.package ? COLORS.PRIMARY_COLOR : COLORS.GUN_SMOKE_GREY}
                                                                            size={CONSTANTS.Width16} />
                                                                    </View>
                                                                </TouchableOpacity>
                                                            )
                                                        );
                                                    })}
                                                    <TouchableOpacity
                                                        activeOpacity={CONSTANTS.activeOpacity}
                                                        onPress={() => _handleUpiSelect('other', 'uri')}
                                                        style={[
                                                            Styles.row,
                                                            Styles.padding12,
                                                            Styles.borderRadius8,
                                                            Styles.borderWidth1,
                                                            Styles.marginBottom8,
                                                            upiType.pkg === 'other' ? { borderColor: COLORS.PRIMARY_COLOR } : Styles.borderColorLiteDarkGreyish
                                                        ]}>
                                                        <Text style={[Styles.manropeSemiBold, Styles.fontSize12, upiType.pkg === 'other' ? { color: COLORS.PRIMARY_COLOR } : Styles.colorBlackTheme]}>
                                                            Other UPI App
                                                        </Text>
                                                        <View style={[Styles.marginLeft8]}>
                                                            <Icon name={upiType.pkg === 'other' ? 'radio-on' : 'radio-off'}
                                                                color={upiType.pkg === 'other' ? COLORS.PRIMARY_COLOR : COLORS.GUN_SMOKE_GREY}
                                                                size={CONSTANTS.Width16} />
                                                        </View>
                                                    </TouchableOpacity>
                                                </View>
                                            )}
                                            <TouchableOpacity
                                                activeOpacity={CONSTANTS.activeOpacity}
                                                onPress={_handleOpenUpi}
                                                style={[Styles.rowCenter, Styles.paddingVertical12, Styles.paddingHorizontal16, Styles.borderRadius8, Styles.backgroundColorGreyWhite]}>
                                                <Icon name={'bank'} size={CONSTANTS.Width20} color={COLORS.PRIMARY_COLOR} style={[Styles.marginRight8]} />
                                                <Text style={[Styles.manropeSemiBold, Styles.fontSize14, { color: COLORS.PRIMARY_COLOR }]}>
                                                    Open UPI
                                                </Text>
                                            </TouchableOpacity>
                                        </View>
                                        )}

                                    </Fragment>
                                }

                                {
                                    (investData.sip != 0) && (
                                        <View style={[Styles.rowCenter, Styles.padding8, Styles.backgroundColorVeryLightPink, Styles.borderRadius8, Styles.marginTop16]}>
                                            <Icon name={'info'}
                                                size={CONSTANTS.Width24}
                                                color={COLORS.EGYPTIAN_BLUE}
                                                style={[Styles.marginRight8]} />
                                            <Text style={[Styles.manropeSemiBold, Styles.colorEgyptianBlue, Styles.fontSize14, Styles.lineHeight20, Styles.flexOne]}>
                                                {(investData.mandate_status_data == false) ? `Your mandate will be created ₹${_formatToRupees(3 * investData.sip)}` : 'Mandate is created. Please proceed with the investment'}
                                            </Text>
                                        </View>
                                    )
                                }
                            </ScrollView>

                            {/* primary button */}
                            <View style={[Styles.paddingVertical16]}>
                                <PrimaryButton label={(investData.mandate_status_data == false && investData.sip != 0) ? 'Create mandate' : 'Invest'}
                                    // <PrimaryButton label={'Invest'}
                                    type={2}
                                    loading={apiLoading}
                                    onPress={_handlePrimaryButton} />
                            </View>
                        </View>
                    )
                }
            </KeyboardAvoidingView>

            {/* toaster */}
            <ToastView />

            {
                // sip date picker
                sipDateVisible == true &&
                <SIPCalender show={sipDateVisible}
                    datesAllowed={sipDatesAllowed}
                    defaultDate={sipDate}
                    onClose={() => setSipDateVisible(false)}
                    onSelectDate={_handleDatePicker} />
            }

            {
                <InvestSuccessModal show={modalVisible}
                    title={'Investment successful'}
                    description={'Your goal investment order payment has been successful. You can track the order in the orders listing. Wait for T+5 days to get the allocation updated in your account. '}
                    onClose={_closeModal}
                    label={'View order'}
                    onPrimaryButton={_onNavigation} />
            }

            {
                otpModalVisible == true &&
                <VerifyOtpModal show={otpModalVisible}
                    apiLoader={modalLoader}
                    type={investFrom == 'goal' ? 'Goal' : investFrom == 'basket' ? 'Basket' : 'MF'}
                    onClose={() => _handleCloseOtpModal(false)}
                    onResendOtp={() => _handleResendOTP()}
                    onSubmit={_investApi}
                />
            }

        </SafeAreaView>
    )
}