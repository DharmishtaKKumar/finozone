/*
 *   File : redeem.js
 *   Author URI : https://evoqins.com
 *   Description :  redeem screen 
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */
import React, { useRef, useState, useEffect } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator, Keyboard, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import Toast from 'react-native-toast-message';
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";

// manual imports
import { CustomNavBar } from "../../Components/Header";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { PrimaryButton } from "../../Components/Button";
import { ToastView } from "../../Components/Toast";
import { Service } from "../../../Service";
import { _formatToRupees } from "../../../Helper";
import { RedeemStatusModal, VerifyOtpModal } from "../../Components/Modal";
import { DecimalTextInput } from "../../Components/FormElement";
import { Chip } from "../../Components/Chip";
import { _amountFormat } from "../../../Helper/converter";

export default function Redeem(props) {

    // reference declaration
    const redeemAmountRef = useRef();

    // navigation declaration
    const navigation = useNavigation();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [apiLoading, setApiLoading] = useState(false);
    const [redeemAmount, setRedeemAmount] = useState(0);
    const [redeemAmountError, setRedeemAmountError] = useState('');
    const [id, setId] = useState(props.route.params.id);
    const [redeemType, setRedeemType] = useState(props.route.params.type);
    const [redeemAll, setRedeemAll] = useState(false);
    const [data, setData] = useState({});
    const [statusModalVisible, setStatusModalVisible] = useState(false);
    const [redeemStatus, setRedeemStatus] = useState(null);
    const [otpModalVisible, setOtpModalVisible] = useState(false);

    useEffect(() => {
        _redeemOverview()
    }, []);

    // clearing redeem amount error
    useEffect(() => {
        setRedeemAmountError('')
    }, [redeemAmount]);

    // handling the cancel modal
    const _handleStatusModalCancel = () => {
        setStatusModalVisible(false);
        navigation.popToTop();
    }


    //Function to handle the otp modal
    const _handleCloseOtpModal = (status) => {
        setOtpModalVisible(false);
    }

    // handling the submit of modal
    const _handleStatusModalSubmit = () => {
        if (redeemStatus == 1) {
            setStatusModalVisible(false);
            navigation.popToTop();
            navigation.navigate('orders', { fund_tab: redeemType == 'Goal' ? false : true });
        } else if (redeemStatus == 2) {
            setStatusModalVisible(false);
        }
    };

    // amount validation
    const _validateRedeem = () => {
        var patt = new RegExp(/^\d{1,10}(\.\d{1,4})?$/);
        if (redeemAll == true) {
            if (redeemAmount <= 0) {
                return false;
            }
        } else {
            if (redeemAmount == 0) {
                setRedeemAmountError('Redemption amount is required');
                redeemAmountRef.current.focus();
                return false;
            }
            if (patt.test(redeemAmount) == false || isNaN(redeemAmount) == true) {
                setRedeemAmountError('Enter a valid amount to redeem');
                redeemAmountRef.current.focus();
                return false;
            }
        }
        if (Number(data.redeemable_amount) <= 0) {
            Toast.show({ type: 'failure', text1: 'Insufficient funds' });
            return false;
        }
        return true;
    }

    // API - api to get redeem details
    async function _redeemOverview() {
        let is_get = false;
        let api = redeemType == 'Goal' ? 'goal/redeem-overview' : 'mf/redeem-overview';
        let params = {};
        if (redeemType == 'Goal') {
            params.goal_id = id;
        } else {
            params.mf_id = id;
        }

        try {
            setScreenLoading(true);
            let response = await Service(is_get, api, params);
            console.log(api, ' response |', response, params);

            if (response.status_code == 200) {
                setData(response.data);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            };
            setScreenLoading(false);
        } catch (err) {
            // console.log(api, ' error |', err);
        }
    };

    // API - api to redeem
    const _handlePrimaryButton = async () => {
        let is_valid = _validateRedeem();

        if (is_valid == true) {
            Keyboard.dismiss();
            let is_get = false;
            let api = redeemType == 'Goal' ? 'goal/redeem-confirmation' : 'mf/summary';
            let params = {
                amount: Number(redeemAmount),
                redeem_all: redeemAll
            };
            if (redeemType == 'Goal') {
                params.goal_id = id
            } else {
                params.mf_id = id;
            }

            try {
                setApiLoading(true);
                let response = await Service(is_get, api, params);
                console.log(api, ' response |', response, params);
                if (response.status_code == 200) {
                    setOtpModalVisible(true);
                } else {
                    Toast.show({ type: 'failure', text1: response.message });
                }
                setApiLoading(false);
            } catch (error) {
                // console.log(api, ' error |', err);
                setApiLoading(false)
            }
        }
    }

    //API - to redeem the amount 
    async function _handleRedeem(otp) {
        Keyboard.dismiss();
        let is_get = false;
        let api = redeemType == 'Fund' ? 'mf/redeem' : 'goal/redeem';
        let params = {
            amount: Number(redeemAmount),
            redeem_all: redeemAll,
            otp: otp
        };
        if (redeemType == 'Fund') {
            params.mf_id = id;
        } else {
            params.goal_id = id
        }

        try {
            setApiLoading(true);
            let response = await Service(is_get, api, params);
            console.log(api, ' response |', response, params);
            if (response.status_code == 200) {
                console.log('success');
                setOtpModalVisible(false);
                setStatusModalVisible(true);
                setRedeemStatus(1);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                console.log('failure');
                setRedeemStatus(2);
            }
            // setStatusModalVisible(true);
            setApiLoading(false);
        } catch (error) {
            // console.log(api, ' error |', err);
            setApiLoading(false)
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]} forceInset={CONSTANTS.forceInset}>
            <View style={[Styles.paddingHorizontal16]}>
                <CustomNavBar navigationEnabled={true}
                    title={'Review your order'}
                    rightIcon={null} />
            </View>

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={true}
                style={[Styles.flexOne]}>
                {
                    screenLoading == true ? (
                        <View style={[Styles.flexOne, Styles.center]}>
                            <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                        </View>
                    ) : (
                        <View style={[Styles.paddingHorizontal16, Styles.flexOne]}>
                            <ScrollView showsVerticalScrollIndicator={false}
                                keyboardShouldPersistTaps={'always'}
                                bounces={false}
                                overScrollMode={'never'}>

                                <View style={[Styles.borderRadius16, Styles.backgroundColorWhite, Styles.padding16, Styles.marginBottom24, Styles.borderWidth1, Styles.borderColorGreyishWhite, Styles.boxShadow]}>
                                    <View style={[Styles.row, Styles.spaceBetween, Styles.marginBottom8]}>
                                        <View>
                                            <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.width200, Styles.manropeSemiBold, Styles.colorBlackTheme]}
                                                numberOfLines={2}>
                                                {data.name}
                                            </Text>
                                        </View>
                                        {
                                            redeemType == 'Fund' &&
                                            <Chip name={redeemType}
                                                type={1}
                                                disabled={true} />
                                        }
                                    </View>

                                    <View style={[Styles.padding12, Styles.marginBottom24, Styles.backgroundColorGreyWhite, Styles.borderRadius8, Styles.row, Styles.flexWrap]}>
                                        <View style={[Styles.fullWidth50, Styles.marginBottom16]}>
                                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.manropeRegular, Styles.colorSecondary]}>
                                                Redemption time
                                            </Text>
                                            <Text style={[Styles.fontSize14, Styles.lineHeight20, Styles.manropeSemiBold, Styles.colorBlackTheme]}>
                                                T+3 working days
                                            </Text>
                                        </View>

                                        <View style={[Styles.fullWidth50, Styles.marginBottom16]}>
                                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.manropeRegular, Styles.colorSecondary]}>
                                                Amount Invested
                                            </Text>
                                            <Text style={[Styles.fontSize14, Styles.lineHeight20, Styles.manropeSemiBold, Styles.colorBlackTheme]}>
                                                {`₹${_amountFormat(data.invested_amount)}`}
                                            </Text>
                                        </View>

                                        <View style={[Styles.fullWidth50, Styles.marginBottom16]}>
                                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.manropeRegular, Styles.colorSecondary]}>
                                                Current value
                                            </Text>
                                            <Text style={[Styles.fontSize14, Styles.lineHeight20, Styles.manropeSemiBold, Styles.colorBlackTheme]}>
                                                {`₹${_amountFormat(data.redeemable_amount)}`}
                                            </Text>
                                        </View>
                                    </View>

                                    {/* input for redeem amount */}
                                    <DecimalTextInput label='Amount to redeem'
                                        labelColor={COLORS.RAISIN_BLACK}
                                        value={redeemAmount}
                                        error={redeemAmountError}
                                        inputRef={redeemAmountRef}
                                        editable={!redeemAll}
                                        keyboardType="numeric"
                                        returnKeyType={'done'}
                                        placeHolder={'0'}
                                        redeemAll={true}
                                        onSubmitEditing={() => redeemAmountRef.current.focus()}
                                        onChangeText={val => {
                                            setRedeemAmount(val);
                                        }} />

                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={() => {
                                            if (redeemAll == false) {
                                                setRedeemAmount(_amountFormat(data.redeemable_amount));
                                            } else {
                                                setRedeemAmount(0);
                                            }
                                            setRedeemAll(!redeemAll);
                                        }}
                                        style={[Styles.rowCenter, Styles.marginBottom8]}>
                                        <Icon name={redeemAll == true ? 'box-checked' : 'box-unchecked'}
                                            size={CONSTANTS.Width24}
                                            color={redeemAll == true ? COLORS.PRIMARY_COLOR : COLORS.LITE_GREY}
                                            style={[Styles.marginRight8]} />
                                        <Text style={[Styles.manropeSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlackTheme]}>
                                            Redeem all
                                        </Text>
                                    </TouchableOpacity>

                                    <View style={[Styles.row, Styles.padding8, Styles.backgroundColorAlertOrangeDull, Styles.borderRadius8, Styles.marginTop16]}>
                                        <Icon name='warning'
                                            size={CONSTANTS.Width24}
                                            color={COLORS.ALERT_ORANGE}
                                            style={[Styles.marginRight4]} />
                                        <Text style={[Styles.fontSize14, Styles.manropeSemiBold, Styles.lineHeight20, Styles.colorAlertOrange, Styles.flexOne]}>
                                            Orders once placed cannot be cancelled. Please verify the order details before placing.
                                        </Text>
                                    </View>
                                </View>
                            </ScrollView>

                            {/* primary button */}
                            <View style={[Styles.marginVertical16]}>
                                <PrimaryButton label={'Redeem'}
                                    loading={apiLoading}
                                    type={2}
                                    onPress={_handlePrimaryButton} />
                            </View>
                        </View>
                    )
                }
            </KeyboardAvoidingView>

            {
                //redeem status modal
                statusModalVisible == true &&
                <RedeemStatusModal show={statusModalVisible}
                    type={redeemStatus}
                    onCancel={_handleStatusModalCancel}
                    onSubmit={_handleStatusModalSubmit} />
            }

            {
                otpModalVisible == true &&
                <VerifyOtpModal show={otpModalVisible}
                    apiLoader={apiLoading}
                    type={redeemType == 'Goal' ? 'Goal' : 'MF'}
                    onClose={() => _handleCloseOtpModal(false)}
                    // onResendOtp={() => _handleResendOTP()}
                    onSubmit={_handleRedeem}
                />
            }


        </SafeAreaView>
    );
}