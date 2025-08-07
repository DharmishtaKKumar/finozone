/* File : payment-loader.js
 * Description : UPI loader Component
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/

import React, { useState, memo, useEffect, useRef } from 'react';
import { View, Modal, Image, Text, AppState, ScrollView } from "react-native";

// manual import
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Service } from '../../../Service';
import { PrimaryButton } from '../Button';


const TEN_MINUTES = 5 * 60 * 1000; // in milliseconds

export default memo(UpiPaymentLoaderModal)
function UpiPaymentLoaderModal(props) {


    //useState variables
    const [visible, setVisible] = useState(props.visible);

    const [timeLeft, setTimeLeft] = useState(TEN_MINUTES);
    const [endTime, setEndTime] = useState(Date.now() + TEN_MINUTES);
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

    // timer
    useEffect(() => {
        intervalRef.current = setInterval(() => {
            const remaining = Math.max(endTime - Date.now(), 0);
            setTimeLeft(remaining);
            tickCountRef.current += 1;

            // Call API every 2 seconds (2 × 1-second ticks)
            if (tickCountRef.current % 5 === 0) {
                _checkPaymentStatus(props.paymentId, null);
            }

            if (remaining === 0 && intervalRef.current) {
                clearInterval(intervalRef.current);
                let reason= 'timeout';
                _checkPaymentStatus(props.paymentId, reason);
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

    // close modal
    const _onClose = () => {
        clearInterval(intervalRef.current);
        props.onClose();
    };

    // cancel payment
    const _handleCancelPayment = () => {
        clearInterval(intervalRef.current);
        let reason= 'cancelled_by_user';
        _checkPaymentStatus(props.paymentId, reason);

    };

    // handle support navigation
    const _handleNavToSupport = () => {
        clearInterval(intervalRef.current);
        props.navToSupport();
    };

    // API - checking payment status
    async function _checkPaymentStatus(payment_id, reason) {
        let get = false;
        let api = "payment/check-status";
        let token = null;
        let params = {
            "payment_id": payment_id,
            failure_reason: reason
        }

        try {
            let response = await Service(get, api, params, token);
            console.log(api, "================================>", JSON.stringify(response), params);
            if (reason == 'cancelled_by_user' || reason === 'timeout') {
                props.onFailed('Cancelled by User');
                return;
            }
            if (response.status_code == 200) {
                if (response.data.status == true) {
                    clearInterval(intervalRef.current);
                    props.onSuccess();
                } else if (response.data.message === 'Payment failed')  {
                    clearInterval(intervalRef.current);
                    props.onFailed(response?.data?.failed_reason ?? '');
                }
            }

        } catch (error) {
            console.log("error in", api, "=>", error);
        }
    };

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}
            onRequestClose={null}
        >
            <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.padding16]}>
                <ScrollView style={[Styles.flexOne]}>
                    <View style={[Styles.marginTop100]}>
                        <Text style={[Styles.fontSize32, Styles.colorPrimary, Styles.neuePlakSemiBold]}>
                            {formatTime(timeLeft)}
                        </Text>
                    </View>

                    <Text style={[Styles.neuePlakRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkBlack, Styles.marginTop4]}>
                        {`A confirmation request has been sent. Please respond within the time above to proceed with your deposit.`}
                    </Text>

                    <View style={[Styles.row, Styles.borderWidth1, Styles.borderColorLightGrey, Styles.borderRadius12, Styles.padding10, Styles.marginTop16]}>
                        <Icon name={'faq'}
                            size={CONSTANTS.Width20}
                            color={COLORS.BLACK} />
                        <View style={[Styles.marginLeft8,]}>
                            <Text style={[Styles.neuePlakRegular, Styles.fontSize14, Styles.lineHeight17, Styles.colorBlack,]}>
                                Can’t find your UPI bank?
                            </Text>
                            <Text style={[Styles.neuePlakRegular, Styles.fontSize14, Styles.lineHeight17, Styles.colorPrimary, Styles.marginTop2]}
                                onPress={_handleNavToSupport}>
                                Visit support
                            </Text>
                        </View>

                    </View>
                </ScrollView>
                <PrimaryButton label='Cancel Payment'
                    onPress={_handleCancelPayment} />
            </View>
        </Modal>
    )
}