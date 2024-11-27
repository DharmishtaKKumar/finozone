/*
 *   File : documents.js
 *   Author URI : https://evoqins.com
 *   Description : screen for collecting documents
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef } from "react";
import { View, Text, KeyboardAvoidingView, ScrollView, Platform, StatusBar, Keyboard } from 'react-native'
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { PrimaryButton } from "../../Components/Button";
import { CustomDatePicker, CustomTextInput, DropdownList, FileInput } from "../../Components/FormElement";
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
    const [dateToday, setDateToday] = useState('');
    const [dateDob, setDateDob] = useState('');
    const [addressProofs, setAddressProofs] = useState(Store.getState().Reducer.GENERAL_DATA.individual_identity_proof);
    const [addressProofId, setAddressProofId] = useState(null);
    const [addressProofIdError, setAddressProofIdError] = useState('');
    const [addressProofNumber, setAddressProofNumber] = useState('');
    const [addressProofNumberError, setAddressProofNumberError] = useState('');
    const [addressProofLabel, setAddressProofLabel] = useState('');
    const [proofIssueDate, setProofIssueDate] = useState('');
    const [proofIssueDateError, setProofIssueDateError] = useState('');
    const [proofExpiryDate, setProofExpiryDate] = useState('');
    const [proofExpiryDateError, setProofExpiryDateError] = useState('');
    const [addressProof, setAddressProof] = useState('');
    const [addressProofTwo, setAddressProofTwo] = useState('');
    const [addressProofError, setAddressProofError] = useState('');
    const [addressProofTwoError, setAddressProofTwoError] = useState('');
    const [bankProof, setBankProof] = useState('');
    const [bankProofError, setBankProofError] = useState('');
    const [panCard, setPanCard] = useState('');
    const [panCardError, setPanCardError] = useState('');
    const [photo, setPhoto] = useState('');
    const [photoError, setPhotoError] = useState('');
    const [signature, setSignature] = useState('');
    const [signatureError, setSignatureError] = useState('');
    const [iinProof, setIinProof] = useState('');
    const [iinProofError, setIinProofError] = useState('');
    const [kycModalVisible, setKycModalVisible] = useState(false);

    // useEffect(() => {
    //     let today = new Date();
    //     let year = today.getFullYear();
    //     let month = today.getMonth();
    //     let day = today.getDate();
    //     let date_today = new Date(year, month, day);
    //     setDateToday(date_today);
    //     let dob = Store.getState().Reducer.SIGNUP_PROGRESS.dob;
    //     if (dob != undefined && dob.length != 0) {
    //         let dob_dates = dob.split('-');
    //         let dob_date = new Date(dob_dates[2], Number(dob_dates[1]) - 1, Number(dob_dates[0]) + 1);
    //         setDateDob(dob_date);
    //     }
    // }, []);

    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            _updateDetails();
        });
        return subscribe;
    }, [navigation]);

    // callback for address proof to update the label
    // useEffect(() => {
    //     if (addressProofId != null) {
    //         let proof_index = addressProofs.findIndex((item) => item.id == addressProofId);
    //         if (proof_index != -1) {
    //             setAddressProofLabel(addressProofs[proof_index].display_name);
    //         }
    //     }
    // }, [addressProofId]);

    // useEffect(() => {
    //     setAddressProofNumberError('');
    // }, [addressProofNumber]);

    // updating signup progress details
    const _updateDetails = () => {
        let data = Store.getState().Reducer.SIGNUP_PROGRESS;
        // console.log('data |', data);
        if (data['status'] != 'NOMINEE_ADDED') {
            // let address_proof = data.address_proof;
            // setAddressProofId(address_proof.proof_id);
            // setAddressProofNumber(address_proof.proof_number);
            // setAddressProof(address_proof.address_proof_url);
            // setAddressProofTwo(address_proof.proof_back);
            // if (address_proof.proof_id == 25 || address_proof.proof_id == 26) {
            //     setProofIssueDate(address_proof.issue_date);
            //     setProofExpiryDate(address_proof.expiry_date);
            // }
            setBankProof(data.bank_proof_url);
            setPanCard(data.identity_proof_url);
            setPhoto(data.photo_proof_url);
            setSignature(data.signature_proof_url);
        }
        // setIsKycCompleted(data.is_kyc_compliant);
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
            } else if (type == 3) {
                setIinProofError('');
                setIinProof(data);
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
            setPanCardError('PAN card image is required');
            return false;
        }
        if (iinProof == null || iinProof.length == 0) {
            setIinProofError('IIN image is required');
            return false;
        }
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
                iin_proof_url: iinProof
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
                    Toast.show({ type: 'failure', text1: response.message })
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
                        type={'doc'}    // image or doc
                        title={'Upload document'}
                        isBackgroundColor={COLORS.WHITE}
                        onRemoveDoc={() => setBankProof('')}
                        onPress={(status, data) => _handleFileUploads(status, data, 1)} />

                    <FileInput label={'Upload PAN proof'}
                        isMandatory={true}
                        error={panCardError}
                        defaultValue={panCard}
                        type={'doc'}    // image or doc
                        title={'Upload document'}
                        isBackgroundColor={COLORS.WHITE}
                        onRemoveDoc={() => setPanCard('')}
                        onPress={(status, data) => _handleFileUploads(status, data, 2)} />

                    <FileInput label={'Upload IIN proof'}
                        isMandatory={true}
                        error={iinProofError}
                        defaultValue={iinProof}
                        type={'doc'}    // image or doc
                        title={'Upload document'}
                        isBackgroundColor={COLORS.WHITE}
                        onRemoveDoc={() => setIinProof('')}
                        onPress={(status, data) => _handleFileUploads(status, data, 3)} />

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