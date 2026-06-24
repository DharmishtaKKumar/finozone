/*
 *   File : bank-detail.js
 *   Author URI : https://evoqins.com
 *   Description : bank and nominees details screen
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, {useEffect, useState, useRef} from 'react';
import {
  View,
  Text,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  StatusBar,
  TouchableOpacity,
  TextInput,
  Keyboard,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SafeAreaView } from "react-native-safe-area-context";
import {useNavigation} from '@react-navigation/native';
import Toast from 'react-native-toast-message';

// manual imports
import {COLORS, CONSTANTS, Styles} from '../../../Theme';
import {PrimaryButton} from '../../Components/Button';
import {CustomTextInput, DropdownList} from '../../Components/FormElement';
import {CustomNavBar} from '../../Components/Header';
import {KYCStepsCard} from '../../Components/Card';
import {Store} from '../../../Store';
import {Service} from '../../../Service';
import {_getGeneralData, _getSignupProgress} from '../../../Helper';

import {KYCStatusModal} from '../../Components/Modal';

// const STEPS = [1, 2, 3, 4, 5];  // if user is non- KYC complaint then steps will be 5 or else 3

export default function BankDetail() {
  // reference declaration
  const accountNumberRef = useRef();
  const ifscCodeRef = useRef();
  const accountHolderNameRef = useRef();

  // navigation declaration
  const navigation = useNavigation();

  // keyboard state
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

  useEffect(() => {
    const showSub = Keyboard.addListener('keyboardDidShow', () => setIsKeyboardVisible(true));
    const hideSub = Keyboard.addListener('keyboardDidHide', () => setIsKeyboardVisible(false));
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  // useStates declaration
  const [apiLoading, setApiLoading] = useState(false);
  const [isKycCompleted, setIsKycCompleted] = useState(false);
  const [kycModalVisible, setKycModalVisible] = useState(false);
  const [accountNumber, setAccountNumber] = useState('');
  const [accountNumberError, setAccountNumberError] = useState('');
  const [accountHolderName, setAccountHolderName] = useState('');
  const [accountHolderNameError, setAccountHolderNameError] = useState('');
  const [accountTypes, setAccountTypes] = useState(
    // Show Savings account type first (E12). Tolerant match on label so it
    // works regardless of backend ordering or exact wording ("Savings" / "Savings Bank").
    [...Store.getState().Reducer.GENERAL_DATA.bank_account_types].sort((a, b) => {
      const aSavings = /saving/i.test(a.display_name || a.name || '');
      const bSavings = /saving/i.test(b.display_name || b.name || '');
      return (bSavings ? 1 : 0) - (aSavings ? 1 : 0);
    }),
  );
  const [accountTypeId, setAccountTypeId] = useState(null);
  const [accountTypeError, setAccountTypeError] = useState('');
  const [IFSCCode, setIFSCCode] = useState('');
  const [IFSCCodeError, setIFSCCodeError] = useState('');

  useEffect(() => {
    const subscribe = navigation.addListener('focus', () => {
      _updateDetails();
      // _getUserData();
    });
    return subscribe;
  }, [navigation]);

  // clearing errors
  useEffect(() => {
    setAccountNumberError('');
  }, [accountNumber]);

  useEffect(() => {
    setAccountHolderNameError('');
  }, [accountHolderName]);

  useEffect(() => {
    setIFSCCodeError('');
  }, [IFSCCode]);

  // updating signup progress details
  const _updateDetails = () => {
    let data = Store.getState().Reducer.SIGNUP_PROGRESS;
    // console.log('DATA___::', JSON.stringify(data));
    if (data['status'] != 'PERSONAL_DETAIL_ADDED') {
      let bank_details = data.bank_details;
      setAccountNumber(bank_details?.account_number);
      setAccountTypeId(bank_details?.account_type_id);
      setAccountHolderName(bank_details?.account_holder_name);
      setIFSCCode(bank_details?.ifsc);
    }
    setIsKycCompleted(data?.is_kyc_compliant ?? false);
  };

  // handling account type dropdown data
  const _handleAccountType = (id, status) => {
    if (status == true) {
      setAccountTypeId(id);
      setAccountTypeError('');
    }
  };

  // bank details validations
  const _bankValidations = () => {
    let IFSC_Regex = /^(?=.*[a-zA-Z])(?=.*[0-9])[a-zA-Z0-9]+$/;
    console.log('accountNumber:', accountNumber);

    if (accountNumber?.length == 0 || accountNumber == undefined) {
      setAccountNumberError('Account number cannot be empty');
      accountNumberRef.current.focus();
      return false;
    }
    if (accountTypeId == null || accountTypeId.length == 0) {
      setAccountTypeError('Bank account type is required');
      Keyboard.dismiss();
      return false;
    }
    if (accountHolderName?.length == 0 || accountHolderName == undefined) {
      setAccountHolderNameError('Account holder name is required');
      accountHolderNameRef.current.focus();
      return false;
    }
    if (/^[a-zA-Z ]+$/.test(accountHolderName) == false) {
      setAccountHolderNameError('Enter a valid account holder name');
      accountHolderNameRef.current.focus();
      return false;
    }
    if (IFSC_Regex.test(IFSCCode) == false) {
      setIFSCCodeError('Enter a valid IFSC code');
      ifscCodeRef.current.focus();
      return false;
    }
    return true;
  };

  // handling primary button and nominee validations
  const _handlePrimaryButton = () => {
    let is_bank_valid = _bankValidations();
    if (is_bank_valid == true) {
      _saveBankDetail();
    }
  };

  // handling kyc modal
  const _handleSubmit = () => {
    setKycModalVisible(false);
    navigation.popToTop();
    navigation.navigate('home');
  };

  //API to save the bank details
  const _saveBankDetail = async () => {
    let api = 'kyc/v2/save-bank';
    let isGet = false;
    let params = {
      account_number: accountNumber,
      account_holder_name: accountHolderName,
      account_type: accountTypeId,
      ifsc: IFSCCode,
    };
    try {
      Keyboard.dismiss();
      setApiLoading(true);
      var response = await Service(isGet, api, params);
      console.log(api, 'response____||r', JSON.stringify(response), params);
      if (response.status_code == 200) {
        await _getSignupProgress();
        navigation.navigate('nominee-details');
      } else {
        Toast.show({type: 'failure', text1: response.message});
      }
      setApiLoading(false);
    } catch (error) {
      // console.log(api + ' error |', error);
      setApiLoading(false);
    }
  };

  return (
    <SafeAreaView
      style={[Styles.flexOne, Styles.backgroundColorWhite]}
      edges= {CONSTANTS.edges}>
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.WHITE} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 20 : 20}
        enabled={true}
        style={[Styles.flexOne]}>
        {/* navigation bar */}
        <View style={[Styles.paddingHorizontal16]}>
          <CustomNavBar
            navigationEnabled={true}
            title={'Account setup'}
            rightIcon={null}
          />
        </View>

        <View style={[Styles.flexOne]}>
        <KeyboardAwareScrollView
          enableOnAndroid
          extraScrollHeight={20}
          contentContainerStyle={[
            // Styles.flexGrowOne,
            Styles.paddingHorizontal16,
          ]}
          style={[Styles.flexOne]}
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          showsVerticalScrollIndicator={false}
          overScrollMode={'never'}>
          {/* progress indicator */}
          <KYCStepsCard step={3} isKycCompleted={isKycCompleted} />

          <Text
            style={[
              Styles.manropeSemiBold,
              Styles.colorBlackTheme,
              Styles.fontSize16,
              Styles.lineHeight24,
            ]}>
            Bank details
          </Text>

          <View style={[Styles.marginTop4, Styles.marginBottom16]}>
            <Text
              style={[
                Styles.manropeRegular,
                Styles.colorGunSmokeGrey,
                Styles.fontSize14,
                Styles.lineHeight24,
              ]}>
              Enter your bank details. We will do a penny drop verification,
              where an amount will deposit to your account.
            </Text>
          </View>

          {/* bank account number input */}
          <CustomTextInput
            label="Bank account number"
            value={accountNumber}
            error={accountNumberError}
            inputRef={accountNumberRef}
            isMandatory={true}
            keyboardType={'number-pad'}
            returnKeyType={'done'}
            maxLength={18}
            placeHolder="Enter the account number"
            onSubmitEditing={() => accountNumberRef.current.blur()}
            onChangeText={val => {
              setAccountNumber(val);
            }}
          />

          {/* account type */}
          <DropdownList
            name={'Account type'}
            label={'Select account type'}
            error={accountTypeError}
            isMandatory={true}
            data={accountTypes}
            selectedId={accountTypeId}
            onSelect={_handleAccountType}
          />

          {/* bank account holder name input */}
          <CustomTextInput
            label="Account holder name"
            value={accountHolderName}
            error={accountHolderNameError}
            inputRef={accountHolderNameRef}
            isMandatory={true}
            keyboardType={'default'}
            returnKeyType={'next'}
            placeHolder="John Honai"
            autoCapitalize={'words'}
            onSubmitEditing={() => ifscCodeRef.current.focus()}
            onChangeText={val => {
              setAccountHolderName(val);
            }}
          />

          {/* IFSC code input */}
          <CustomTextInput
            label="IFSC code"
            value={IFSCCode}
            error={IFSCCodeError}
            inputRef={ifscCodeRef}
            isMandatory={true}
            keyboardType={'default'}
            returnKeyType={'done'}
            maxLength={11}
            autoCapitalize={'characters'}
            placeHolder="Enter the IFSC code"
            onSubmitEditing={() => ifscCodeRef.current.blur()}
            onChangeText={val => {
              setIFSCCode(val);
            }}
          />

          {/* fixed height to avoid button from blocking */}
          <View style={[Styles.marginBottom16, isKeyboardVisible && {height: 150}]} />
        </KeyboardAwareScrollView>

        {/* primary button */}
        <View style={[Styles.padding16]}>
          <PrimaryButton
            label={'Continue'}
            type={2}
            loading={apiLoading}
            onPress={_handlePrimaryButton}
          />
        </View>
        </View>
      </KeyboardAvoidingView>

      {/* modal for kyc status */}
      {kycModalVisible == true && (
        <KYCStatusModal
          show={kycModalVisible}
          type={2}
          onClose={_handleSubmit}
          onSubmit={_handleSubmit}
        />
      )}

    </SafeAreaView>
  );
}
