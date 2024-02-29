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

    useEffect(() => {
        let today = new Date();
        let year = today.getFullYear();
        let month = today.getMonth();
        let day = today.getDate();
        let date_today = new Date(year, month, day);
        setDateToday(date_today);
        let dob = Store.getState().Reducer.SIGNUP_PROGRESS.dob;
        if (dob != undefined && dob.length != 0) {
            let dob_dates = dob.split('-');
            let dob_date = new Date(dob_dates[2], Number(dob_dates[1]) - 1, Number(dob_dates[0]) + 1);
            setDateDob(dob_date);
        }
    }, []);

    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            _updateDetails();
        });
        return subscribe;
    }, [navigation]);
    
    // callback for address proof to update the label
    useEffect(() => {
        if (addressProofId != null) {
            let proof_index = addressProofs.findIndex((item) => item.id == addressProofId);
            if (proof_index != -1) {
                setAddressProofLabel(addressProofs[proof_index].display_name);
            }
        }
    }, [addressProofId]);

    useEffect(() => {
        setAddressProofNumberError('');
    }, [addressProofNumber]);

    // updating signup progress details
    const _updateDetails = () => {
        let data = Store.getState().Reducer.SIGNUP_PROGRESS;
        // console.log('data |', data);
        if (data['status'] != 'NOMINEE_ADDED') {
            let address_proof = data.address_proof;
            setAddressProofId(address_proof.proof_id);
            setAddressProofNumber(address_proof.proof_number);
            setAddressProof(address_proof.address_proof_url);
            setAddressProofTwo(address_proof.proof_back);
            if (address_proof.proof_id == 25 || address_proof.proof_id == 26) {
                setProofIssueDate(address_proof.issue_date);
                setProofExpiryDate(address_proof.expiry_date);
            }
            setBankProof(data.bank_proof_url);
            setPanCard(data.identity_proof_url);
            setPhoto(data.photo_proof_url);
            setSignature(data.signature_proof_url);
        }
        setIsKycCompleted(data.is_kyc_compliant);
    }

    // handling address proof dropdown data
    const _handleAddressProof = (id, status) => {
        if (status == true) {
            setAddressProofId(id);
            setAddressProofIdError('');
        }
    }

    // handling all the file uploads
    const _handleFileUploads = (status, data, type) => {
        if (status == true) {
            if (type == 1) {
                setAddressProofError('');
                setAddressProof(data);
            } else if (type == 2) {
                setAddressProofTwoError('');
                setAddressProofTwo(data);
            } else if (type == 3) {
                setBankProofError('');
                setBankProof(data);
            } else if (type == 4) {
                setPanCardError('');
                setPanCard(data);
            } else if (type == 5) {
                setPhotoError('');
                setPhoto(data);
            } else if (type == 6) {
                setSignatureError('');
                setSignature(data);
            }
        } else {
            if (type == 1) {
                setAddressProofError(data);
            } else if (type == 2) {
                setAddressProofTwoError(data);
            } else if (type == 3) {
                setBankProofError(data);
            } else if (type == 4) {
                setPanCardError(data);
            } else if (type == 5) {
                setPhotoError(data);
            } else if (type == 6) {
                setSignatureError(data);
            }
        }
    }

    // handling confirm of date
    const _confirmDate = (type, data) => {
        if (type == 1) {
            setProofIssueDate(data.string);
            setProofIssueDateError('');
        } else {
            setProofExpiryDate(data.string);
            setProofExpiryDateError('');
        }
    }

    // field validation
    const _validateFields = () => {
        if (addressProofId == null || addressProofId.length == 0) {
            setAddressProofIdError('Please select address proof');
            return false;
        }
        if (addressProofNumber.length == 0) {
            setAddressProofNumberError(`${addressProofLabel} number is required`);
            addressProofNumberRef.current.focus();
            return false;
        }
        if (/^[a-zA-Z0-9]+$/.test(addressProofNumber) == false) {
            setAddressProofNumberError(`Please enter a valid ${addressProofLabel} number`);
            addressProofNumberRef.current.focus();
            return false;
        }
        if (addressProofId == 25 || addressProofId == 26) {
            if (proofIssueDate.length == 0) {
                setProofIssueDateError(`${addressProofLabel} issue date is required`);
                return false;
            }
            if (proofExpiryDate.length == 0) {
                setProofExpiryDateError(`${addressProofLabel} expiry date is required`);
                return false;
            }
        }
        if (addressProof == null || addressProof.length == 0) {
            setAddressProofError('Address proof is required');
            return false;
        }
        if (addressProofTwo == null || addressProofTwo.length == 0) {
            setAddressProofTwoError('Address proof side 2 is required');
            return false;
        }
        if (bankProof == null || bankProof.length == 0) {
            setBankProofError('Bank proof is required');
            return false;
        }
        if (panCard == null || panCard.length == 0) {
            setPanCardError('PAN card image is required');
            return false;
        }
        if (photo == null || photo.length == 0) {
            setPhotoError('Photo is required');
            return false;
        }
        if (signature == null || signature == 0) {
            setSignatureError('PAN card image is required');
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
            let address_proof = {
                proof_id: addressProofId,
                address_proof_url: addressProof,
                proof_back: addressProofTwo,
                proof_number: addressProofNumber
            }
            if (addressProofId == 25 || addressProofId == 26) {
                address_proof.issue_date = proofIssueDate,
                    address_proof.expiry_date = proofExpiryDate
            }
            let params = {
                address_proof: address_proof,
                photo_proof_url: photo,
                bank_proof_url: bankProof,
                identity_proof_url: panCard,
                signature_proof_url: signature
            }

            try {
                Keyboard.dismiss();
                setApiLoading(true);
                let response = await Service(isGet, api, params);
                // console.log(api + ' response |', JSON.stringify(response), params);
                if (response.status_code == 200) {
                    await _getSignupProgress();
                    navigation.navigate('ipv-video', { otp: response.data.otp });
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
                    <KYCStepsCard step={4}
                        isKycCompleted={isKycCompleted} />

                    <View style={[Styles.marginBottom16]}>
                        <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize16, Styles.lineHeight24]}>
                            Other documents
                        </Text>
                    </View>

                    {/* account type */}
                    <DropdownList name={'Address proof'}
                        label={'Select address proof'}
                        error={addressProofIdError}
                        isMandatory={true}
                        data={addressProofs}
                        selectedId={addressProofId}
                        onSelect={_handleAddressProof} />

                    {/* address proof number */}
                    {
                        addressProofId != null &&
                        <CustomTextInput label={`${addressProofLabel} number`}
                            value={addressProofNumber}
                            error={addressProofNumberError}
                            inputRef={addressProofNumberRef}
                            isMandatory={true}
                            keyboardType={'default'}
                            returnKeyType={'done'}
                            autoCapitalize={'characters'}
                            placeHolder="Enter number"
                            onSubmitEditing={() => addressProofNumberRef.current.blur()}
                            onChangeText={val => {
                                setAddressProofNumber(val);
                            }} />
                    }

                    {
                        (addressProofId == 25 || addressProofId == 26) && (
                            <View>
                                {/* date picker for issue date */}
                                <CustomDatePicker label={`${addressProofLabel} issue date`}
                                    type={1}
                                    value={proofIssueDate}
                                    error={proofIssueDateError}
                                    inputRef={proofIssueDateRef}
                                    isMandatory={true}
                                    editable={false}
                                    icon={'calendar'}
                                    placeHolder='DD-MM-YYYY'
                                    minDate={dateDob}
                                    maxDate={dateToday}
                                    onConfirm={_confirmDate} />

                                {/* date picker for expiry date */}
                                <CustomDatePicker label={`${addressProofLabel} expiry date`}
                                    type={2}
                                    value={proofExpiryDate}
                                    error={proofExpiryDateError}
                                    inputRef={proofExpiryDateRef}
                                    isMandatory={true}
                                    editable={false}
                                    icon={'calendar'}
                                    placeHolder='DD-MM-YYYY'
                                    minDate={dateToday}
                                    onConfirm={_confirmDate} />
                            </View>
                        )
                    }

                    {/* address proof side 1 */}
                    <FileInput label={'Upload address proof side 1'}
                        isMandatory={true}
                        error={addressProofError}
                        defaultValue={addressProof}
                        type={'doc'}    // image or doc
                        title={'Upload document'}
                        isBackgroundColor={COLORS.WHITE}
                        onRemoveDoc={() => setAddressProof('')}
                        onPress={(status, data) => _handleFileUploads(status, data, 1)} />

                    {/* address proof side 2 */}
                    <FileInput label={'Upload address proof side 2'}
                        isMandatory={true}
                        error={addressProofTwoError}
                        defaultValue={addressProofTwo}
                        type={'doc'}    // image or doc
                        title={'Upload document'}
                        isBackgroundColor={COLORS.WHITE}
                        onRemoveDoc={() => setAddressProofTwo('')}
                        onPress={(status, data) => _handleFileUploads(status, data, 2)} />

                    {/* bank proof file */}
                    <FileInput label={'Upload bank proof'}
                        isMandatory={true}
                        error={bankProofError}
                        defaultValue={bankProof}
                        type={'doc'}    // image or doc
                        title={'Upload document'}
                        isBackgroundColor={COLORS.WHITE}
                        onRemoveDoc={() => setBankProof('')}
                        onPress={(status, data) => _handleFileUploads(status, data, 3)} />

                    {/* PAN card image */}
                    <FileInput label={'Pan card image'}
                        isMandatory={true}
                        error={panCardError}
                        defaultValue={panCard}
                        type={'image'}    // image or doc
                        title={'Upload image'}
                        isBackgroundColor={COLORS.WHITE}
                        onRemoveDoc={() => setPanCard('')}
                        onPress={(status, data) => _handleFileUploads(status, data, 4)} />

                    {/* photo file */}
                    <FileInput label={'Your photo'}
                        isMandatory={true}
                        error={photoError}
                        defaultValue={photo}
                        type={'image'}    // image or doc
                        title={'Upload image'}
                        isBackgroundColor={COLORS.WHITE}
                        onRemoveDoc={() => setPhoto('')}
                        onPress={(status, data) => _handleFileUploads(status, data, 5)} />

                    {/* signature file */}
                    <FileInput label={'Your signature'}
                        isMandatory={true}
                        error={signatureError}
                        defaultValue={signature}
                        type={'image'}    // image or doc
                        title={'Upload image'}
                        isBackgroundColor={COLORS.WHITE}
                        onRemoveDoc={() => setSignature('')}
                        onPress={(status, data) => _handleFileUploads(status, data, 6)} />

                    {/* fixed height to avoid button from blocking */}
                    <View style={[Styles.marginBottom16]} />
                </ScrollView>

                {/* primary button */}
                <View style={[Styles.marginBottom8, Styles.paddingHorizontal16]}>
                    <PrimaryButton label={'Continue'}
                        loading={apiLoading}
                        type={2}
                        onPress={_handlePrimaryButton} />
                </View>
            </KeyboardAvoidingView>

            {/* toaster */}
            <ToastView />
        </SafeAreaView>
    )
}