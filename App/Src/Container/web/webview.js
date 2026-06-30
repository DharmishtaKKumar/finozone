/*
 *   File : webview.js
 *   Author URI : https://evoqins.com
 *   Description : Common webview screen
 *   Integrations : react-native-webview
 *   Version : v1.1
*/
import React, { useEffect, useState, useRef } from "react";
import { BackHandler, View, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, StackActions, CommonActions } from "@react-navigation/native";
import WebView from "react-native-webview";
import { Service } from '../../../Service';

//manual import
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { DigiLockerStatusModal, KYCStatusModal } from "../../Components/Modal";
import { Statusbar } from "../../Components/Banner";
import { CustomNavBar } from "../../Components/Header";
// import { _getKYCStatus } from "../../../Helper";
import { _getSignupProgress } from '../../../Helper';
import { OrderStatusModal } from "../../Components/Modal";
import Toast from "react-native-toast-message";
import { toastConfig } from "../../../Navigator/router";
// import { OrderStatusModal, MandateStatus } from "../../Components/Modal";

export default function Webview(props) {

    //useNavigation
    const navigation = useNavigation();


    // useState variables
    const [webUrl, setWebUrl] = useState(props.route.params.url);
    const [type, setType] = useState(props.route.params.type);
    const [investmentType, setInvestmentType] = useState(props.route.params.investment_type);
    const [status, setStatus] = useState(null);
    const [message, setMessage] = useState(null);
    const [showDigiLockerModal, setDigiLockerStatus] = useState(false);
    const [showESignModal, setShowESignModal] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [showMandateStatus, setShowMandateStatus] = useState(false);

    const [orderId] = useState(props?.route?.params?.order_id || props?.route?.params?.orderId);

    // Timer-related refs
    const intervalRef = useRef(null);
    const tickCountRef = useRef(0);
    const [endTime] = useState(Date.now() + 5 * 60 * 1000); // 5 minutes timeout
    const [, setTimeLeft] = useState(0);
    const isSuccessRef = useRef(false);

    useEffect(() => {
        setStatus(null);
        setMessage(null);
    }, []);

    useEffect(() => {
        if (type === 'ESIGN') {
            const subscription = BackHandler.addEventListener(
                "hardwareBackPress",
                handleBackButtonClick
            );

            return () => subscription.remove();
        }
    }, []);

    function handleBackButtonClick() {
        if (type === 'ESIGN') {
            navigation.dispatch(StackActions.popToTop());
            return true;
        }
    }

    // Timer effect for periodic payment status checking
    useEffect(() => {
        if (type === 'PAYMENT' || type === 3) {
            intervalRef.current = setInterval(() => {
                const remaining = Math.max(endTime - Date.now(), 0);
                setTimeLeft(remaining);
                tickCountRef.current += 1;

                // Call API every 5 seconds
                if (tickCountRef.current % 5 === 0 && !isSuccessRef.current) {
                    _getPaymentStatus(orderId, null);
                }

                if (remaining === 0 && intervalRef.current) {
                    clearInterval(intervalRef.current);
                    if (!isSuccessRef.current) {
                        _getPaymentStatus(orderId, 'timeout');
                    }
                }
            }, 1000);

            return () => {
                if (intervalRef.current) clearInterval(intervalRef.current);
            };
        }
    }, [orderId, endTime]);

    // API - api to invest in case of failure
    const _retryInvestment = async () => {
        let api =
        props.route.params.from == 'goal'
            ? 'goal/invest'
            : props.route.params.from == 'basket'
            ? 'baskets/invest'
            : 'mf/invest';
        let is_get = false;
        let params = props.route.params.paramsData;

        try {
        setApiLoading(true);
        let response = await Service(is_get, api, params);
        console.log(api + ' response |', params, JSON.stringify(response));
        if (response.status_code == 200) {
            statusUpdatedRef.current = false; // on retry turn on the listening to the url changes

            let payment_url = response.data.payment_url;
            if (payment_url != null && payment_url.length != 0) {
            setWebUrl(payment_url);
            }
            setApiLoading(false);
        } else {
            Toast.show({type: 'failure', text1: response.message});
            setApiLoading(false);
        }
        setOrderStatusModalVisible(false);
        } catch (error) {
        setApiLoading(false);
        console.log(api + ' error |', error);
        }
    };

    // API Function - get payment status
    async function _getPaymentStatus(order_id, reason = null) {
        if (isSuccessRef.current) return;

        const get = false;
        const api = 'payment/v2/update-payment';
        const token = null;
        const params = {
            order_id: order_id,
            ...(reason && { reason }),
        };

        try {
            const response = await Service(get, api, params, token);
            console.log(api, 'payment ==>', JSON.stringify(response), JSON.stringify(params));

            if (response.status_code == 200) {
                if (response.data?.payment_status === 'SUCCESS') {
                    isSuccessRef.current = true;
                    if (intervalRef.current) clearInterval(intervalRef.current);

                    setTimeout(() => {
                        setStatus('SUCCESS');
                        setShowSuccessModal(true);
                    }, 1000);
                } else if ( response.data?.payment_status === 'FAILED') {
                    isSuccessRef.current = true;
                    if (intervalRef.current) clearInterval(intervalRef.current);

                    setTimeout(() => {
                        setStatus('FAILURE');
                        setShowSuccessModal(true);
                    }, 1000);
                } else if (response.data?.payment_status === 'INITIATED') {
                    if (intervalRef.current) clearInterval(intervalRef.current);
                    navigation.goBack();
                }
            } else if (reason === 'timeout') {
                navigation.goBack();
            }
        } catch (err) {
            console.log('Something went wrong fetching payment status', err);
        }
    }

    // handle view TAT
    const _handleViewTAT = () => {
        setShowSuccessModal(false);
        navigation.dispatch(StackActions.popToTop());
        navigation.navigate("category-tat", { investment_type: 'MF' });
    };

    // common function to manage Webview URL change
    const _manageStatusModal = (status, message) => {
        setStatus(status);
        if (type === 'DIGILOCKER') {
            setStatus(status);
            setMessage(message);
            // show digilocker modal
            setTimeout(() => {
                _getSignupProgress();
                setDigiLockerStatus(true);
            }, 100);
        } else if (type === 'ESIGN') {
            setStatus(status);
            setMessage(message);
            // show Esign status modal
            setTimeout(() => {
                setShowESignModal(true);
            }, 100);
        } else if (type === 'MANDATE') {
            if (status === 'SUCCESS') {
                Toast.show({type: 'success', text1: 'Mandate created successfully'});
            } else {
                Toast.show({type: 'failure', text1: message || 'Mandate creation failed'});
            }
            setTimeout(()=> {
                navigation.goBack();
            }, 2000);
        } else if (type === 'PAYMENT' || type === 3) {
            setMessage(message);
            setTimeout(() => {
                setShowSuccessModal(true);
            }, 100);
        } else {
            // Fallback for general success from URL
            if (status === 'SUCCESS' || status === 'PAID') {
                setMessage(message);
                setTimeout(() => {
                    setShowSuccessModal(true);
                }, 100);
            }
        }
    }


    const _cancelModal = (status) => {
        setDigiLockerStatus(false);
        setShowESignModal(false);
        if (status == false) {
            navigation.goBack();
        }
    }

    // Function - handle dashboard 
    const _handleDashboard = () => {
        if (status == "SUCCESS") {
            navigation.popToTop();
            navigation.navigate('home-screen');
        } else {
                navigation.goBack();
        }
        setShowSuccessModal(false);
    };

    // Function - handle view order 
    const _handleViewOrder = () => {
        if (status == "SUCCESS") {
            setShowSuccessModal(false);
            navigation.popToTop();
            navigation.navigate('orders', {
                fund_tab:
                props.route.params.from == 'goal' ||
                props.route.params.from == 'basket'
                    ? false
                    : true,
            });
        } else {
            // => if payment fails and retries, calling invest api again
            if (props.route.params.type == 6) {
                navigation.goBack(); // for UPI goback
            } else {
                _retryInvestment(); //    replacing the url
            }
        }
    };

    // Function - handle esign modal submit/close
    const _handleEsignSubmit = () => {
        setShowESignModal(false);
        navigation.dispatch(
            CommonActions.reset({
                index: 0,
                routes: [{ name: 'DrawerScreen' }],
            })
        );
    };

    // Function - handle back button
    const _handleBack = () => {
        setShowMandateStatus(false);
        navigation.goBack();
    };

    return (
        <SafeAreaView style={[Styles.flexOne]}
            edges={CONSTANTS.edges}>
            <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.WHITE} />
            {
                // Banner webview (type 2) opens an external/general URL with no
                // built-in way out — render a back button so the user can return.
                type === 2 &&
                <View style={[Styles.paddingHorizontal16]}>
                    <CustomNavBar navigationEnabled={true} />
                </View>
            }
            <WebView source={{ uri: webUrl }}
                renderLoading={true}
                ignoreSslError={true}
                javaScriptEnabled={true}
                domStorageEnabled={true}
                incognito={true}
                textZoom={100}
                style={[Styles.flexOne]}
                onNavigationStateChange={async (navState) => {
                    console.log("navState?.url", navState?.url)
                    try {
                        const url = navState?.url;
                        if (!url) return;
                        console.log('url ====>', url);
                        
                        if (props?.route?.params?.callBackUrl && url.startsWith(props.route.params.callBackUrl)) {
                            if (intervalRef.current) clearInterval(intervalRef.current);

                            // Extract status from callback URL query params
                            const callbackQuery = url.split('?')[1];
                            let callbackStatus = null;
                            if (callbackQuery) {
                                callbackQuery.split('&').forEach(param => {
                                    const [key, value] = param.split('=');
                                    if (key?.toLowerCase() === 'status') {
                                        callbackStatus = value?.toUpperCase();
                                    }
                                });
                            }

                            if ((props?.route?.params?.type === 'ESIGN' || props?.route?.params?.type === 'DIGILOCKER') && callbackStatus === 'FAILURE') {
                                // Surface FP's ACTUAL failure reason (e.g. "Aadhaar data is not available
                                // for this user. Please perform Aadhaar eKYC again") instead of a generic
                                // message + silent loop — so the user knows why and can retry.
                                let callbackMessage = '';
                                if (callbackQuery) {
                                    callbackQuery.split('&').forEach(param => {
                                        const [key, value] = param.split('=');
                                        if (key?.toLowerCase() === 'message') {
                                            callbackMessage = decodeURI(value || '');
                                        }
                                    });
                                }
                                Toast.show({
                                    type: 'failure',
                                    text1: callbackMessage || 'Verification failed. Please try again.',
                                    visibilityTime: 5000,
                                });
                                setTimeout(() => {
                                    navigation.goBack();
                                }, 3000);
                            } else if (props?.route?.params?.type === 'ESIGN') {
                                await _getSignupProgress();
                                setShowESignModal(true);
                            } else if (props?.route?.params?.type === 'DIGILOCKER') {
                                setTimeout(() => {
                                    navigation.navigate('eSign');
                                }, 2000);
                            } else {
                                setTimeout(() => {
                                    navigation.goBack();
                                }, 2000);
                            }
                            return;
                        }

                        const queryParams = url.split('?')[1];
                        if (queryParams) {
                            const params = queryParams.split('&');
                            let url_status = null;
                            let url_message = '';

                            params.forEach(param => {
                                const [key, value] = param.split('=');
                                if (key.toLowerCase() === 'status') {
                                    url_status = value?.toUpperCase();
                                } else if (value === undefined && (key.toUpperCase() === 'SUCCESS' || key.toUpperCase() === 'FAILURE' || key.toUpperCase() === 'CANCELLED')) {
                                    url_status = key.toUpperCase();
                                } else if (key.toLowerCase() === 'message') {
                                    url_message = decodeURI(value || '');
                                }
                            });

                            if (url_status === 'FAILURE') {
                                setTimeout(() => {
                                    _manageStatusModal(url_status, url_message);
                                }, 100);
                            } else if (url_status === 'SUCCESS' || url_status === 'PAID') {
                                isSuccessRef.current = true;
                                if (intervalRef.current) clearInterval(intervalRef.current);
                                setTimeout(() => {
                                    _manageStatusModal('SUCCESS', null);
                                }, 100);
                            } else if (url_status === "CANCELLED") {
                                setTimeout(() => {
                                    _manageStatusModal(url_status, url_message);
                                }, 100);
                            }
                        }
                    } catch (e) {
                        console.log("web navigation state change error", e);
                    }
                }} />

            {
                showDigiLockerModal == true &&
                <View style={[Styles.heightWidth64, Styles.backgroundColorAliceBlue]} />
                // <DigiLockerStatusModal status={status === 'SUCCESS'}
                //     message={message}
                //     onCancel={_cancelModal} />
            }
            {showESignModal == true && (
                <KYCStatusModal
                    show={showESignModal}
                    // type={2}
                    onClose={_handleEsignSubmit}
                    onSubmit={_handleEsignSubmit}
                />
            )}

            {/* success modal */}
            {
                (showSuccessModal) &&
                <OrderStatusModal visible={showSuccessModal}
                    type={(status == "SUCCESS") ? 1 : 2}
                    amountType={props.route.params.amountType}
                    onCancel={_handleDashboard}
                    onSubmit={_handleViewOrder}
                    />
            }

            
            <Toast config={toastConfig} position="bottom" />
        </SafeAreaView>
    )
};
