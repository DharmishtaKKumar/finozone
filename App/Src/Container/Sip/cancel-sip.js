/*
 *   File : cancel-sip.js
 *   Author URI : https://evoqins.com
 *   Description : screen for cancel sip popup
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef } from "react";
import { View, Text, TouchableOpacity, StatusBar, Platform, KeyboardAvoidingView, Keyboard, ScrollView } from 'react-native';
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation, useIsFocused } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

// manual imports
import { CONSTANTS, Styles, COLORS } from "../../../Theme";
import { DropdownList } from "../../Components/FormElement";
import { LineButton, PrimaryButton } from "../../Components/Button";
import { SIPCancelModal } from "../../Components/Modal";
import { Service } from "../../../Service";
import { ToastView } from "../../Components/Toast";
import { _sendAuthenticationOtp } from "../../../Helper";

export default function CancelSip(props) {

    // reference declarations
    const scrollRef = useRef();

    // navigation declaration
    const navigation = useNavigation();

    // useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [data, setData] = useState(props.route.params.data);
    const [modalVisible, setModalVisible] = useState(false);
    const [reasonData, setReasonData] = useState([]);
    const [reasonId, setReasonId] = useState(null);
    const [reasonIdError, setReasonError] = useState('');

    useEffect(() => {
        setData(props.route.params.data);
        _sipCancelReason();
    }, [reasonData, props.route.params.data]);


    //handling the statusbar
    function FocusAwareStatusBar(props) {
        const isFocused = useIsFocused();

        return isFocused ? <StatusBar {...props} /> : null;
    }

    //  handling back button
    const _goBack = () => {
        navigation.goBack();
    }

    //handling sip modal
    const _closeModal = () => {
        setModalVisible(false);
        setApiLoading(false);
    }

    // form validation
    const _validateFields = () => {
        if (reasonId == null) {
            Keyboard.isVisible() && Keyboard.dismiss(); //? dismiss keyBoard if its enabled
            setReasonError('Please select the reason to cancel the SIP');
            Keyboard.dismiss();
            return false;
        }
        return true;
    }

    //Function to handle the dropdown data
    const _handleDropdowns = (id, status, type) => {
        if (status == true) {
            if (type == 1) {
                setReasonId(id);
                setReasonError('');
            }
        }
    }

    // API - api to cancel the sip
    const _handleCancelSIP = async () => {
        setModalVisible(false);
        _cancelSip();
    }

    //handle cancel sip
    const _cancelled = () => {
        let valid = _validateFields();
        if (valid == true) {
            setApiLoading(true);
            setModalVisible(true);
        }
    }

    //API - list of reasons for cancel sip
    async function _sipCancelReason() {
        let get = true;
        let api = 'sip/cancel-reason';
        let params = null;

        try {
            let response = await Service(get, api, params);
            // console.log('response,,,', response);
            if (response.status_code == 200) {
                setReasonData(response.data);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            // console.log('api error', error);
        }
    };

    // API - Cancel sip
    async function _cancelSip() {
        setApiLoading(true);
        let get = false;
        let api = 'sip/cancel';
        let params = {
            sip_id: data.id,
            cancelled_reason_id: reasonId
        }

        try {
            let response = await Service(get, api, params);
            console.log(api, 'response::', JSON.stringify(response), params);
            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: 'SIP cancelled successfully' });
                navigation.goBack();
                setApiLoading(false);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                navigation.goBack();
                setApiLoading(false);
            }
        } catch (err) {
            console.log('err', err);
            setApiLoading(false);
        }
    };

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.justifyFlexEnd]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <FocusAwareStatusBar barStyle={'dark-content'} backgroundColor={COLORS.MOlDAL} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={true}
                style={[Styles.flexOne, Styles.justifyFlexEnd, Styles.backgroundTransparent]}>

                <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16,]}>
                    {
                        <ScrollView bounces={false}
                            overScrollMode={'never'}
                            keyboardShouldPersistTaps={'always'}
                            contentContainerStyle={[Styles.flexGrowOne, Styles.justifyFlexEnd]}
                            ref={scrollRef}
                            showsVerticalScrollIndicator={false}>
                            <View style={[Styles.padding16, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>
                                <View style={[Styles.row, Styles.spaceBetween, Styles.paddingBottom16]}>

                                    {/* heading of the page */}
                                    <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.manropeSemiBold, Styles.colorBlackTheme]}>
                                        Cancel SIP
                                    </Text>
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        hitSlop={Styles.hitSlop5}
                                        style={[Styles.heightWidth22, Styles.borderRadius30, Styles.backgroundColorGreyGradient, Styles.center]}
                                        onPress={() => _goBack()}>
                                        <Icon name={'close'}
                                            size={CONSTANTS.Width24}
                                            color={COLORS.THEME_BLACK} />
                                    </TouchableOpacity>
                                </View>

                                <View>
                                    <DropdownList name={'Why do you want to cancel this SIP'}
                                        label={'Select Reason for cancelling SIP'}
                                        error={reasonIdError}
                                        isMandatory={true}
                                        data={reasonData}
                                        selectedId={reasonId}
                                        onSelect={(id, status) => _handleDropdowns(id, status, 1)} />
                                </View>


                                <View style={[Styles.row, Styles.paddingTop24]}>
                                    <View style={[Styles.flexOne, Styles.paddingRight8]}>
                                        <LineButton label={'Cancel'}
                                            onPress={_goBack} />
                                    </View>

                                    <View style={[Styles.flexOne]}>
                                        <PrimaryButton label={"Continue"}
                                            loading={apiLoading}
                                            onPress={_cancelled} />
                                    </View>
                                </View>
                            </View>
                        </ScrollView>
                    }
                </View>
            </KeyboardAvoidingView>

            {
                modalVisible == true &&
                <SIPCancelModal show={modalVisible}
                    name={data.name}
                    onClose={_closeModal}
                    onCancel={_handleCancelSIP} />
            }

            {/* toaster */}
            <ToastView />
        </SafeAreaView>
    )
}