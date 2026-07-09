/*
 *   File : invest.js
 *   Author URI : https://evoqins.com
 *   Description : screen for invest popup
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef, Fragment } from "react";
import { View, Text, ScrollView, StatusBar, Platform, KeyboardAvoidingView, TouchableOpacity, ActivityIndicator, Keyboard, BackHandler, NativeModules, Image, Modal } from 'react-native';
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
import { Store } from "../../../Store";
import { _sendAuthenticationOtp } from "../../../Helper";

const UPI_APPS = [
    {
        name: 'Google Pay',
        icon: require('../../../Assets/images/googlepay.png'),
        ios: 'gpay',
        android: 'com.google.android.apps.nbu.paisa.user',
    },
    {
        name: 'PhonePe',
        icon: require('../../../Assets/images/phonepe.png'),
        ios: 'phonepe',
        android: 'com.phonepe.app',
    },
    {
        name: 'Paytm',
        icon: require('../../../Assets/images/paytm.png'),
        ios: 'paytmmp',
        android: 'net.one97.paytm',
    },
];

const RADIO_DATA = [
    {
        id: 1,
        value: 'UPI',
        display_name: 'UPI'
    },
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
    const [upiType, setUpiType] = useState({ type: '', pkg: '' });
    const [showUpiLoader, setShowUpiLoader] = useState(false);
    // 'preparing'  -> generating the payment link (FE polling get-uri); show a calm
    //                 "setting up your payment" message so the wait doesn't look stuck.
    // 'confirming' -> payment app/collect launched; waiting for the user to approve.
    const [loaderPhase, setLoaderPhase] = useState('preparing');
    const [orderId, setOrderId] = useState('');
    const [installedUpiApps, setInstalledUpiApps] = useState([]);
    // Bank-confirmation hint shown right before the UPI app is launched, so the
    // user picks their REGISTERED bank in the UPI app (not a different account).
    const [showBankConfirm, setShowBankConfirm] = useState(false);
    const [bankConfirmBody, setBankConfirmBody] = useState('');
    // Holds the resolver for the promise _launchUpiApp awaits while the
    // confirmation modal is open. Continue -> resolve(true); Cancel -> resolve(false).
    const bankConfirmResolver = useRef(null);

    useEffect(() => {
        setInvestFrom(props.route.params.from);
    }, [props.route.params.from]);

    // Query the device for UPI apps that can actually handle a UPI intent so
    // we don't render rows for apps that aren't installed / set up. Android
    // returns a JSON string; iOS returns an array of URL schemes.
    useEffect(() => {
        const _fetchInstalledUpiApps = async () => {
            try {
                const result = await UpiIntent.getInstalledUpiApps();
                const packages = Platform.OS === 'android'
                    ? (typeof result === 'string' ? JSON.parse(result) : (result || []))
                    : (result || []);
                setInstalledUpiApps(Array.isArray(packages) ? packages : []);
            } catch (e) {
                console.warn('Error fetching installed UPI apps:', e);
                setInstalledUpiApps([]);
            }
        };
        _fetchInstalledUpiApps();
    }, []);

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

    // Handle UPI app selection
    const _handleUpiSelect = (pkg, type, name) => {
        setUpiType({ type, pkg });
        setUpiError('');
        Keyboard.dismiss();
    };

    // Build the bank-confirmation body. Source the registered bank from the
    // profile already in redux (same shape settings.js reads: USER_DATA.bank).
    // Prefer a primary/default flag if exposed; else fall back to the single
    // registered bank. If no bank name is available, return a generic message
    // (we never block the launch on this).
    const _buildBankConfirmBody = (kind) => {
        const action = kind === 'mandate' ? 'mandate' : 'payment';
        let bank = null;
        try {
            const user = Store.getState()?.Reducer?.USER_DATA;
            bank = user?.bank ?? null;
        } catch (e) {
            bank = null;
        }
        const bankName = bank?.bank_name || bank?.name || '';
        const accountNumber = bank?.account_number || bank?.masked_account_number || '';
        const last4 = accountNumber ? String(accountNumber).slice(-4) : '';
        if (bankName) {
            const acc = last4 ? ` (A/C ****${last4})` : '';
            return `Please select your registered bank in the UPI app to complete this ${action}: ${bankName}${acc}`;
        }
        return `Please select your registered bank in the UPI app to complete this ${action}.`;
    };

    // Cancel the bank-confirmation modal -> resolve the awaited promise false.
    const _onBankConfirmCancel = () => {
        setShowBankConfirm(false);
        if (typeof bankConfirmResolver.current === 'function') {
            const resolve = bankConfirmResolver.current;
            bankConfirmResolver.current = null;
            resolve(false);
        }
    };

    // Continue from the bank-confirmation modal -> resolve the awaited promise true.
    const _onBankConfirmContinue = () => {
        setShowBankConfirm(false);
        if (typeof bankConfirmResolver.current === 'function') {
            const resolve = bankConfirmResolver.current;
            bankConfirmResolver.current = null;
            resolve(true);
        }
    };

    // Launch UPI app with payment URL. Returns true if the launch succeeded,
    // false otherwise (e.g. selected UPI app not installed on the device, or
    // the user cancelled the bank-confirmation hint).
    // Callers are expected to check the result and surface a user-visible
    // toast / route reset on failure — don't leave the user on the UPI loader.
    // `kind` ('payment' | 'mandate') only affects the confirmation copy.
    const _launchUpiApp = async (uri, kind = 'payment') => {
        // Show the registered-bank hint before opening the UPI app so the user
        // doesn't pick the wrong account. Wait for the user to Continue/Cancel.
        const proceed = await new Promise((resolve) => {
            bankConfirmResolver.current = resolve;
            setBankConfirmBody(_buildBankConfirmBody(kind));
            setShowBankConfirm(true);
        });
        if (!proceed) {
            // User cancelled — treat as a failed launch so callers stop the loader.
            return false;
        }
        try {
            const response = await UpiIntent.launchApp(uri, upiType.pkg);
            console.log('UPI launchApp response:', response);
            return true;
        } catch (e) {
            console.warn('Error launching UPI:', e);
            return false;
        }
    }

    // UPI payment success callback
    const _handleUpiSuccess = () => {
        setShowUpiLoader(false);
        setModalVisible(true);
    }

    // UPI payment failed callback
    const _handleUpiFailed = (reason) => {
        setShowUpiLoader(false);
        Toast.show({ type: 'failure', text1: reason || 'Payment failed' });
    }

    // UPI timer expired with no terminal status. Tell the user the payment is
    // still being processed and route them to Orders to track final state.
    const _handleUpiTimeout = () => {
        setShowUpiLoader(false);
        Toast.show({
            type: 'success',
            text1: 'Payment is being processed',
            text2: 'Check the Orders tab for the final status.',
        });
        // Drop back to the orders list — main stack should have a route for it.
        // Use navigate (not reset) so the user can still navigate back if they want.
        try {
            navigation.navigate('orders');
        } catch (e) {
            console.log('orders navigation failed, falling back to home', e);
            try { navigation.navigate('home'); } catch (_) {}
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


    // Poll BE for the payment URL when /invest didn't return one inline.
    // BE: GET /api/v1/customer/baskets/v2/payment/get-uri/{order_id}  (basket + mf — endpoint is generic)
    //     GET /api/v1/customer/goal/payment/get-uri/{order_id}         (goal — mirrors basket route)
    //   { ready: bool, payment_url: str|null, payment_status: str, payment_id, vpa }
    const _pollBasketPaymentUri = (orderId, isUpi, paramsData) => {
        const POLL_INTERVAL_MS = 2500;
        const POLL_TIMEOUT_MS = 60000;
        const startedAt = Date.now();
        const TERMINAL_FAILURES = ['FAILED', 'EXPIRED', 'CANCELLED', 'REJECTED'];
        const pollUrl = investFrom === 'goal'
            ? `goal/payment/get-uri/${orderId}`
            : `baskets/v2/payment/get-uri/${orderId}`;

        const stopLoader = () => setShowUpiLoader(false);

        const tick = async () => {
            try {
                const response = await Service(true, pollUrl);
                // console.log('_pollBasketPaymentUri ||', response.data);              
                if (response?.status_code === 200) {
                    const data = response.data || {};
                    const status = String(data.payment_status || '').toUpperCase();

                    console.log('[POLL] response', { ready: data.ready, has_url: !!data.payment_url, status, upi_pkg: upiType.pkg });
                    if (data.ready && data.payment_url) {
                        if (isUpi) {
                            // URL is ready — we're about to open the UPI app; switch the
                            // loader copy from "setting up" to "awaiting confirmation".
                            setLoaderPhase('confirming');
                            if (typeof data.payment_url === 'string' && data.payment_url.includes('upi://')) {
                                if (upiType.pkg !== '') {
                                    console.log('[POLL] calling _launchUpiApp pkg=', upiType.pkg);
                                    setShowUpiLoader(true);
                                    const launched = await _launchUpiApp(data.payment_url);
                                    console.log('[POLL] _launchUpiApp returned', launched);
                                    if (!launched) {
                                        console.log('[POLL] launch failed — stopping loader, showing toast');
                                        stopLoader();
                                        Toast.show({ type: 'failure', text1: 'UPI app not available. Please install the selected app or pick a different one.' });
                                        return;
                                    }
                                    // launched OK — leave the loader visible so the user
                                    // can see the "waiting for payment" state while they
                                    // complete payment in the UPI app.
                                } else {
                                    // upi collect flow (no pkg) — loader stays visible
                                }
                            } else {
                                stopLoader();
                                Toast.show({ type: 'failure', text1: 'Invalid UPI payment URL received' });
                            }
                        } else {
                            stopLoader();
                            navigation.navigate('webview', {
                                url: data.payment_url,
                                title: 'Payment',
                                type: 3,
                                from: investFrom,
                                paramsData: paramsData,
                                amountType: amountType,
                                orderId: orderId,
                            });
                        }
                        return;
                    }

                    if (TERMINAL_FAILURES.includes(status)) {
                        stopLoader();
                        Toast.show({ type: 'failure', text1: 'Payment ' + status.toLowerCase() + '. Please try again.' });
                        return;
                    }
                } else if (response?.status_code === 404) {
                    stopLoader();
                    Toast.show({ type: 'failure', text1: 'Order not found' });
                    return;
                }

                if (Date.now() - startedAt > POLL_TIMEOUT_MS) {
                    stopLoader();
                    Toast.show({ type: 'failure', text1: 'Taking longer than expected. Please retry from orders.' });
                    return;
                }

                setTimeout(tick, POLL_INTERVAL_MS);
            } catch (error) {
                console.log('payment/get-uri poll error |', error);
                if (Date.now() - startedAt > POLL_TIMEOUT_MS) {
                    stopLoader();
                    Toast.show({ type: 'failure', text1: 'Unable to fetch payment status. Please retry.' });
                    return;
                }
                setTimeout(tick, POLL_INTERVAL_MS);
            }
        };

        tick();
    };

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
        }
        :{
            type: props.route.params.data.type,
            // goal_id: investData.id,
            lumpsum: null,
            payment_type: paymentId == 1 ? 'UPI' : 'NETBANKING',
            sip: null,
            otp: otp,
        }

        if (paymentId == 1) {
            params.upi_method = (upiType.pkg !== '') ? 'uri' : 'collect';
            params.upi_id = (upiType.pkg !== '') ? null : upi;
        } else {
            params.upi_method = null;
            params.upi_id = null;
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
                setOtpModalVisible(false);
                let payment_url = response?.data?.payment_url;
                let order_id = response?.data?.order_id ?? '';

                if (response?.data?.is_mandate_sip) {
                    // Mandate-based SIPs have no payment URL (UPI OR netbanking) —
                    // the first installment auto-debits via the mandate. Show
                    // success directly regardless of the selected payment method.
                    Toast.show({
                        type: 'success',
                        text1: response.message || 'SIP activated successfully',
                        text2: 'First installment will be debited via your mandate.',
                    });
                    navigation.popToTop();
                    navigation.navigate('orders', { fund_tab: investFrom === 'mf' });
                } else if (paymentId == 1) {
                    // UPI payment - try to launch UPI app first; only show the
                    // loader if the launch actually succeeded.
                    setOrderId(order_id);
                    if (payment_url != null && payment_url && payment_url?.includes("upi://")) {
                        if (upiType.pkg !== '') {
                            const launched = await _launchUpiApp(payment_url);
                            if (launched) {
                                setLoaderPhase('confirming');
                                setShowUpiLoader(true);
                            } else {
                                Toast.show({ type: 'failure', text1: 'UPI app not available. Please install the selected app or pick a different one.' });
                            }
                        } else {
                            // upi collect flow (no pkg) — just show the loader
                            setLoaderPhase('confirming');
                            setShowUpiLoader(true);
                        }
                    } else if ((investFrom === 'basket' || investFrom === 'mf' || investFrom === 'goal') && order_id) {
                        // FP's ONDC UPI URI generation is async — /invest often returns
                        // payment_url=null. Poll the BE polling endpoint until the URI
                        // is ready, then launch UPI. Same flow for basket + single fund.
                        setLoaderPhase('preparing');
                        setShowUpiLoader(true);
                        _pollBasketPaymentUri(order_id, true, params);
                    } else {
                        Toast.show({ type: 'failure', text1: 'Payment URL not found' });
                    }
                } else {
                    // Net banking - navigate to webview when URL is ready.
                    if (payment_url) {
                        navigation.navigate('webview', {
                            url: payment_url,
                            title: 'Payment',
                            type: 3,
                            from: investFrom,
                            paramsData: params,
                            amountType: amountType,
                            orderId: order_id,
                        });
                    } else if ((investFrom === 'basket' || investFrom === 'mf' || investFrom === 'goal') && order_id) {
                        // ONDC netbanking URL is also generated async; poll and
                        // navigate once ready. Same for basket + single fund.
                        setLoaderPhase('preparing');
                        setShowUpiLoader(true);
                        _pollBasketPaymentUri(order_id, false, params);
                    } else {
                        Toast.show({ type: 'failure', text1: 'Payment URL not found' });
                    }
                }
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
            amount: is_create == true ? invest_amt : null,
            mandate_type: paymentId == 1 ? 'UPI' : 'E_MANDATE',
            upi_method: paymentId == 1 ? 'uri' : null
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
                    if (response.data?.mandate_url != null) {
                        if (paymentId == 1 && response.data?.mandate_url?.includes("upi://")) {
                            // UPI intent - launch UPI app
                            setOrderId(response.data?.mandate_id ?? '');
                            setShowUpiLoader(true);
                            if (upiType.pkg !== '') {
                                _launchUpiApp(response.data.mandate_url, 'mandate');
                            }
                        } else {
                            // Netbanking or non-UPI - open webview
                            navigation.navigate('webview', {
                                url: response.data.mandate_url,
                                title: 'Create Mandate',
                                type: 'MANDATE',
                                from: investFrom,
                                paramsData: investData,
                                mandateId: response.data?.mandate_id,
                                callBackUrl: response.data?.status_url
                            });
                        }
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

            {/* A3 fix: 'padding' on Android pushed the Invest/Create-mandate CTA
                (which sits OUTSIDE the ScrollView) off-screen when the UPI list or
                keyboard made the sheet tall. 'height' resizes instead, keeping the
                button visible. */}
            {/* Disable this avoider while the OTP modal is open: that modal's input
                autoFocuses and raises the keyboard, and if this (still-mounted)
                background avoider also reacts, the screen behind the modal
                resizes/scrolls down and hides. The OTP modal has its own avoider.
                The `key` remounts it when the modal opens/closes — without that, the
                disabled avoider misses the keyboardDidHide fired while the modal was
                up and stays stuck-collapsed (blank sheet) after closing. */}
            <KeyboardAvoidingView key={otpModalVisible ? 'kav-otp-open' : 'kav-otp-closed'}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={!otpModalVisible}
                style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.padding16,Styles.maxHeightFull95]}>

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
                        <View style={[Styles.flexOne, Styles.backgroundColorWhite]}>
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

                                        {/* UPI Apps - shown when UPI payment method is selected */}
                                        {paymentId == 1 && (
                                            <View style={[Styles.marginTop16, Styles.padding16, Styles.borderRadius8, {backgroundColor: '#F6F6F6'}]}>
                                                <View style={[Styles.rowCenter, Styles.marginBottom12]}>
                                                    <Image source={require('../../../Assets/images/upi.png')}
                                                        resizeMode={'contain'}
                                                        style={[{ width: 26, height: 26, marginRight: 8 }]} />
                                                    <Text style={[Styles.manropeSemiBold, Styles.fontSize14, Styles.lineHeight20, {color: '#495654'}]}>
                                                        Pay using UPI app
                                                    </Text>
                                                </View>
                                                <View>
                                                    {(() => {
                                                        const available_apps = UPI_APPS.filter((item) => {
                                                            const pkg = Platform.OS === 'ios' ? item.ios : item.android;
                                                            return installedUpiApps.includes(pkg);
                                                        });
                                                        if (available_apps.length === 0) {
                                                            return (
                                                                <Text style={[Styles.manropeMedium, Styles.fontSize14, Styles.textAlignCenter, { color: '#495654', paddingVertical: 12 }]}>
                                                                    UPI apps not available
                                                                </Text>
                                                            );
                                                        }
                                                        return available_apps.map((item, index) => {
                                                            const pkg = Platform.OS === 'ios' ? item.ios : item.android;
                                                            const is_selected = upiType.pkg === pkg;
                                                            return (
                                                                <Fragment key={index}>
                                                                    <TouchableOpacity
                                                                        activeOpacity={CONSTANTS.activeOpacity}
                                                                        disabled={is_selected}
                                                                        style={[Styles.row, Styles.alignItemsCenter, { paddingVertical: 12 }]}
                                                                        onPress={() => _handleUpiSelect(pkg, 'uri', item.name)}>
                                                                        <Image source={item.icon}
                                                                            resizeMode={'contain'}
                                                                            style={[Styles.heightWidth24]} />

                                                                        <Text style={[Styles.manropeMedium, Styles.fontSize14, Styles.flexOne, Styles.marginLeft8, { color: '#181614' }]}>
                                                                            {item.name}
                                                                        </Text>
                                                                        <Icon name={is_selected ? 'radio-checked' : 'radio-unchecked'}
                                                                            color={is_selected ? COLORS.PRIMARY_COLOR : COLORS.LITE_GREY}
                                                                            size={CONSTANTS.Width18} />
                                                                    </TouchableOpacity>
                                                                    {index < available_apps.length - 1 && (
                                                                        <View style={[{ height: 1, backgroundColor: '#E5E5E5' }]} />
                                                                    )}
                                                                </Fragment>
                                                            );
                                                        });
                                                    })()}
                                                </View>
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
                                                {(investData.mandate_status_data == false) ? `A mandate of ₹${_formatToRupees(investData.sip)} will be created for your SIP auto-debit` : 'Mandate is created. Please proceed with the investment'}
                                            </Text>
                                        </View>
                                    )
                                }

                                {/* Mandate fee notice — only shown when a new mandate
                                    will be created in this flow. Some banks charge
                                    a one-time setup fee that we cannot waive. */}
                                {
                                    (investData.sip != 0 && investData.mandate_status_data == false) && (
                                        <View style={[Styles.padding8, Styles.borderRadius8, Styles.marginTop8, { backgroundColor: '#FFF7E6', borderWidth: 1, borderColor: '#FFD591' }]}>
                                            <Text style={[Styles.fontSize12, Styles.manropeMedium, Styles.lineHeight18, { color: '#7A4B00' }]}>
                                                Note: some banks charge a one-time mandate setup fee. This is charged by your bank and not by us.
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
                                    disabled={paymentId == 1 && upiType.pkg === ''}
                                    onPress={_handlePrimaryButton} />
                            </View>
                        </View>
                    )
                }
            </KeyboardAvoidingView>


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
                    description={'Your investment order payment has been successful. You can track the order in the orders listing. Wait for Today + 5 days to get the allocation updated in your account.'}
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

            {
                showUpiLoader == true &&
                <UpiPaymentLoaderModal visible={showUpiLoader}
                    orderId={orderId}
                    phase={loaderPhase}
                    paymentMethod={paymentId == 1 ? 'UPI' : 'NETBANKING'}
                    onClose={() => setShowUpiLoader(false)}
                    onSuccess={_handleUpiSuccess}
                    onFailed={_handleUpiFailed}
                    onTimeout={_handleUpiTimeout}
                />
            }

            {/* #5 — Bank-confirmation hint shown right before the UPI app opens, so
                the user selects their REGISTERED bank (not a different account). */}
            <Modal animationType="fade" transparent visible={showBankConfirm} onRequestClose={_onBankConfirmCancel}>
                <View style={[Styles.flexOne, Styles.center, Styles.backgroundColorModal, Styles.paddingHorizontal16]}>
                    <View style={[Styles.backgroundColorWhite, Styles.borderRadius16, Styles.padding16, { width: '100%' }]}>
                        <Text style={[Styles.manropeSemiBold, Styles.fontSize18, Styles.lineHeight24, Styles.colorBlackTheme, Styles.marginBottom8]}>
                            Use your registered bank
                        </Text>
                        <Text style={[Styles.manropeRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorLightBlack, Styles.marginBottom16]}>
                            {bankConfirmBody}
                        </Text>
                        <PrimaryButton label="Continue" type={2} onPress={_onBankConfirmContinue} />
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.center, Styles.marginTop12]}
                            onPress={_onBankConfirmCancel}>
                            <Text style={[Styles.manropeSemiBold, Styles.fontSize14, Styles.colorPrimary]}>Cancel</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

        </SafeAreaView>
    )
}