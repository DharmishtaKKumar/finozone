/*
 *   File : documents.js
 *   Author URI : https://evoqins.com
 *   Description : screen for collecting documents
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef } from "react";
import { View, Text, KeyboardAvoidingView, ScrollView, Platform, BackHandler, StatusBar, Keyboard } from 'react-native'
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { PrimaryButton } from "../../Components/Button";
import { FileInput } from "../../Components/FormElement";
import { CustomNavBar } from "../../Components/Header";
import { KYCStepsCard } from "../../Components/Card";
import { Store } from "../../../Store";
import { Service } from "../../../Service";
import { _getSignupProgress } from "../../../Helper";
import { ToastView } from "../../Components/Toast";
import { KYCStatusModal } from "../../Components/Modal";

export default function Documents() {

    // navigation declaration
    const navigation = useNavigation();

    // reference variables
    const addressProofNumberRef = useRef();
    const proofIssueDateRef = useRef();
    const proofExpiryDateRef = useRef();

    // useState variables
    const [isKycCompleted, setIsKycCompleted] = useState(null);
    const [apiLoading, setApiLoading] = useState(false);
    const [bankProof, setBankProof] = useState('');
    const [bankProofError, setBankProofError] = useState('');
    const [panCard, setPanCard] = useState('');
    const [panCardError, setPanCardError] = useState('');
    // const [iinProof, setIinProof] = useState('');
    const [iinProofError, setIinProofError] = useState('');
    const [kycModalVisible, setKycModalVisible] = useState(false);

    // preventing hardware back button when api is in progress
    useEffect(() => {
        const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
            if (!apiLoading) {
                navigation.popToTop();
                return true; // Prevent default back behavior
            }
            return false; // Allow back button default if loading
        });

        return () => backHandler.remove();
    }, [apiLoading, navigation]);

    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            _updateDetails();
        });
        return subscribe;
    }, [navigation]);


    // updating signup progress details
    const _updateDetails = () => {
        let data = Store.getState().Reducer.SIGNUP_PROGRESS;
        console.log('data |', data);
        if (data['status'] != 'NOMINEE_ADDED') {
            setBankProof(data.bank_proof_url);
            setPanCard(data.identity_proof_url);
            // setPhoto(data.photo_proof_url);
            // setIinProof(data.iin_proof_url);
        }
    }


    // handling all the file uploads
    const _handleFileUploads = (status, data, type) => {
        if (status == true) {
            if (type == 1) {
                setBankProofError('')
                setBankProof(data);
            } else if (type == 2) {
                setPanCardError('');
                setPanCard(data);
                // } else if (type == 3) {
                //     setIinProofError('');
                //     setIinProof(data);
            }
        }
    }

    // handling kyc modal
    const _handleSubmit = () => {
        setKycModalVisible(false);
        navigation.popToTop();
    }

    // handling confirm of date
    // const _confirmDate = (type, data) => {
    //     if (type == 1) {
    //         setProofIssueDate(data.string);
    //         setProofIssueDateError('');
    //     } else {
    //         setProofExpiryDate(data.string);
    //         setProofExpiryDateError('');
    //     }
    // }

    // field validation
    const _validateFields = () => {
        if (bankProof == null || bankProof.length == 0) {
            setBankProofError('Bank proof is required');
            return false;
        }
        if (panCard == null || panCard.length == 0) {
            setPanCardError('PAN card proof is required');
            return false;
        }
        // if (iinProof == null || iinProof.length == 0) {
        //     setIinProofError('IIN proof is required');
        //     return false;
        // }
        return true;
    }

    // API - handling primary button to save the data
    const _handlePrimaryButton = async () => {
        const is_valid = _validateFields();

        if (is_valid == true) {
            let api = 'kyc/proof-upload';
            let isGet = false;
            let params = {
                bank_proof_url: bankProof,
                identity_proof_url: panCard,
                // iin_proof_url: iinProof
            }

            try {
                Keyboard.dismiss();
                setApiLoading(true);
                let response = await Service(isGet, api, params);
                console.log(api + ' response |', JSON.stringify(response), params);
                if (response.status_code == 200) {
                    await _getSignupProgress();
                    setKycModalVisible(true);
                    // navigation.navigate('ipv-video', { otp: response.data.otp });
                } else {
                    setTimeout(() => {
                        Toast.show({ type: 'failure', text1: response.message });
                    }, 0); 
                }
                setApiLoading(false);
            } catch (error) {
                setApiLoading(false);
            }
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'}
                backgroundColor={COLORS.WHITE} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexGrowOne]}>

                {/* navigation bar */}
                <View style={[Styles.paddingHorizontal16]}>
                    <CustomNavBar navigationEnabled={true}
                        title={'Account setup'}
                        rightIcon={null} />
                </View>

                <ScrollView style={[Styles.flexOne]}
                    nestedScrollEnabled
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[Styles.paddingHorizontal16]}
                    overScrollMode={'never'}>

                    {/* progress indicator */}
                    <KYCStepsCard step={5}
                        isKycCompleted={false} />

                    <View style={[Styles.marginBottom16]}>
                        <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize16, Styles.lineHeight24]}>
                            Other documents
                        </Text>
                    </View>


                    <FileInput label={'Upload bank proof'}
                        isMandatory={true}
                        error={bankProofError}
                        defaultValue={bankProof}
                        type={'jpeg-png-pdf'}    // image or doc
                        title={'Upload document'}
                        isBackgroundColor={COLORS.WHITE}
                        onRemoveDoc={() => setBankProof('')}
                        onPress={(status, data) => _handleFileUploads(status, data, 1)} />

                    <FileInput label={'Upload PAN proof'}
                        isMandatory={true}
                        error={panCardError}
                        defaultValue={panCard}
                        type={'jpeg-png-pdf'}    // image or doc
                        title={'Upload document'}
                        isBackgroundColor={COLORS.WHITE}
                        onRemoveDoc={() => setPanCard('')}
                        onPress={(status, data) => _handleFileUploads(status, data, 2)} />

                    {/* <View style={[Styles.row, Styles.margksinTop16, Styles.marginHorizontal16, Styles.paddingHorizontal12, Styles.paddingVertical8, Styles.backgroundColorLightOrange, Styles.borderRadius16]}>
                        <Icon name={'info'}
                            size={CONSTANTS.Width24}
                            color={COLORS.THEME_BLACK}
                            style={[Styles.marginLeft8]} />
                      <Text style={[Styles.manropeSemiBold, Styles.colorSecondary, Styles.fontSize14, Styles.lineHeight20]}>
                            You have received an email from NSE containing the IIN document. Please check your inbox, review the document, sign it, and upload it here to complete the process.
                        </Text>
                    </View>  */}

                    {/* <View style={[Styles.padding8, Styles.backgroundColorLavenderBlue, Styles.borderRadius8, Styles.marginBottom10]}>
                        <View style={[Styles.row]}>
                            <Icon name={'info'}
                                size={CONSTANTS.Width19}
                                color={COLORS.THEME_BLACK}
                                style={[Styles.paddingHorizontal8]} />
                            <View style={[Styles.width268]}>
                                <Text style={[Styles.fontSize14, Styles.manropeSemiBold, Styles.lineHeight20, Styles.colorSecondaryGrey]}>
                                    You have received an email from NSE containing the IIN document. Please check your inbox, review the document, sign it, and upload it here to complete the process.
                                </Text>
                            </View>
                        </View>
                    </View> */}

                    {/* <FileInput label={'Upload IIN proof'}
                        isMandatory={true}
                        error={iinProofError}
                        defaultValue={iinProof}
                        type={'doc'}    // image or doc
                        title={'Upload document'}
                        isBackgroundColor={COLORS.WHITE}
                        onRemoveDoc={() => setIinProof('')}
                        onPress={(status, data) => _handleFileUploads(status, data, 3)} /> */}

                    {/* fixed height to avoid button from blocking */}
                    <View style={[Styles.marginBottom16]} />
                </ScrollView>

                {/* primary button */}
                <View style={[Styles.padding16]}>
                    <PrimaryButton label={'Continue'}
                        loading={apiLoading}
                        type={2}
                        onPress={_handlePrimaryButton} />
                </View>
            </KeyboardAvoidingView>

            {/* toaster */}
            <ToastView />

            {/* modal for kyc status */}
            {
                kycModalVisible == true &&
                <KYCStatusModal show={kycModalVisible}
                    type={1}
                    onClose={_handleSubmit}
                    onSubmit={_handleSubmit} />
            }

        </SafeAreaView>
    )
}