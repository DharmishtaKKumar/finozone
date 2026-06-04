/* File : payment-loader.js
 * Description : UPI loader Component
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/

import React, { useState, memo, useEffect, useRef } from 'react';
import { View, Modal, Text, AppState, ScrollView, ActivityIndicator } from "react-native";

// manual import
import { Styles } from "../../../Theme";
import { Service } from '../../../Service';
import { PrimaryButton } from '../Button';
import { SafeAreaView } from 'react-native-safe-area-context';


const TEN_MINUTES = 5 * 60 * 1000; // in milliseconds

export default memo(UpiPaymentLoaderModal)
function UpiPaymentLoaderModal(props) {


    //useState variables
    const [visible, setVisible] = useState(props.visible);

    const [timeLeft, setTimeLeft] = useState(TEN_MINUTES);
    const [endTime, setEndTime] = useState(Date.now() + TEN_MINUTES);
    const [orderId, setOrderId] = useState(props.orderId);
    const intervalRef = useRef(null);
    const appState = useRef(AppState.currentState);
    const tickCountRef = useRef(0);

    // Sync when app resumes
    useEffect(() => {
        const subscription = AppState.addEventListener('change', nextAppState => {
            if (
                appState.current.match(/inactive|background/) &&
                nextAppState === 'active'
            ) {
                const newTimeLeft = Math.max(endTime - Date.now(), 0);
                setTimeLeft(newTimeLeft);
            }
            appState.current = nextAppState;
        });

        return () => subscription.remove();
    }, [endTime]);


    useEffect(()=> {
        setOrderId(props.orderId);
    }, [props.orderId])

    // timer
    useEffect(() => {
        intervalRef.current = setInterval(() => {
            const remaining = Math.max(endTime - Date.now(), 0);
            setTimeLeft(remaining);
            tickCountRef.current += 1;

            // Call API every 2 seconds (2 × 1-second ticks)
            if (tickCountRef.current % 10 === 0) {
                _checkPaymentStatus();
            }

            // last API call if reason required, update it here
            if (remaining === 0 && intervalRef.current) {
                clearInterval(intervalRef.current);
                _checkPaymentStatus(true);
            }
        }, 1000);

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [endTime]);

    const formatTime = (ms) => {
        const totalSeconds = Math.floor(ms / 1000);
        const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
        const seconds = String(totalSeconds % 60).padStart(2, '0');
        return `${minutes}:${seconds}`;
    };

    // cancel payment
    const _handleCancelPayment = () => {
        clearInterval(intervalRef.current);
        props.onClose();
    };


    // API - checking payment status
    async function _checkPaymentStatus(isFinal = false) {
        let get = false;
        let api = "payment/v2/update-payment";
        let token = null;
        let params = {
            order_id: orderId,
        }

        try {
            let response = await Service(get, api, params, token);
            console.log(api, "response :::: ", response, params)
            if (response.status_code == 200) {
                const status = response.data?.payment_status;
                if (status == 'SUCCESS') {
                    clearInterval(intervalRef.current);
                    props.onSuccess();
                    return;
                } else if (status == 'INITIATED' || status == 'FAILED')  {
                    clearInterval(intervalRef.current);
                    props.onFailed(status);
                    return;
                }
            }

            // Timer expired and the last status check is still non-terminal —
            // tell the parent so it can show a "processing, check Orders" UX
            // instead of leaving the user stuck on a 00:00 screen.
            if (isFinal) {
                clearInterval(intervalRef.current);
                if (typeof props.onTimeout === 'function') {
                    props.onTimeout();
                } else {
                    // Fallback for callers that haven't wired onTimeout yet.
                    props.onClose();
                }
            }
        } catch (error) {
            console.log("error in", api, "=>", error);
            if (isFinal) {
                clearInterval(intervalRef.current);
                if (typeof props.onTimeout === 'function') {
                    props.onTimeout();
                } else {
                    props.onClose();
                }
            }
        }
    };

    // While the payment link is being generated (FE polling get-uri) we show a calm
    // "setting up your payment" state instead of the countdown — nothing has been sent
    // to the user yet, and a bare timer reads as "stuck" and invites a cancel.
    const isPreparing = props.phase === 'preparing';
    const connectingTo = props.paymentMethod === 'NETBANKING' ? 'your bank' : 'your payment app';

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}
            onRequestClose={null}
        >
            <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.padding16]}>
                <ScrollView style={[Styles.flexOne]}>
                    {isPreparing ? (
                        <View style={[Styles.marginTop100]}>
                            <ActivityIndicator size={'large'} color={'#282EEB'} />
                            <Text style={[{color: '#181614', fontSize: 22, marginTop: 16}, Styles.manropeSemiBold]}>
                                {`Setting up your payment…`}
                            </Text>
                            <Text style={[Styles.manropeRegular, Styles.fontSize16, Styles.lineHeight24, {color: '#181614'}, Styles.marginTop4]}>
                                {`Please don't close this screen — we're securely connecting you to ${connectingTo}.`}
                            </Text>
                            <Text style={[Styles.manropeRegular, {fontSize: 14, color: '#8C8C8C', marginTop: 4}]}>
                                {`This can take a few seconds.`}
                            </Text>
                        </View>
                    ) : (
                        <View>
                            <View style={[Styles.marginTop100]}>
                                <Text style={[{color: '#282EEB', fontSize: 40}, Styles.manropeSemiBold]}>
                                    {formatTime(timeLeft)}
                                </Text>
                            </View>

                            <Text style={[Styles.manropeRegular, Styles.fontSize16, Styles.lineHeight24, {color: '#181614'}, Styles.marginTop4]}>
                                {`A confirmation request has been sent. Please respond within the time above to proceed with your deposit.`}
                            </Text>
                        </View>
                    )}
                </ScrollView>
                <PrimaryButton label='Cancel Payment'
                    btnStyle= {{backgroundColor: 'white', borderColor: '#282EEB', borderWidth: 1}}
                    textStyle= {{color: '#282EEB'}}
                    onPress={_handleCancelPayment} />
            </SafeAreaView>
        </Modal>
    )
}