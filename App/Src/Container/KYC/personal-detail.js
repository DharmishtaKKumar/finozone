/*
 *   File : personal-detail.js
 *   Author URI : https://evoqins.com
 *   Description : personal details screen
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  StatusBar,
  ActivityIndicator,
  Keyboard,
  Modal,
  TouchableOpacity,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';

// manual imports
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { PrimaryButton } from '../../Components/Button';
import {
  CustomDatePicker,
  CustomTextInput,
  DropdownList,
  RadioGroup,
} from '../../Components/FormElement';
import { CustomNavBar } from '../../Components/Header';
import { KYCStepsCard } from '../../Components/Card';
import { Store } from '../../../Store';
import { _getAge } from '../../../Helper/converter';
import { Service } from '../../../Service';
import { _getSignupProgress, _getGeneralData } from '../../../Helper';

import { PhoneTextInput } from '../../Components/FormElement';
import { VerifyOtpModal } from '../../Components/Modal';

const IS_NSE = [
  {
    id: 1,
    value: 'Yes',
    display_name: 'Yes',
  },
  {
    id: 2,
    value: 'No',
    display_name: 'No',
  },
];

const GENDER_DATA = [
  {
    id: 1,
    value: 'Male',
    display_name: 'Male',
  },
  {
    id: 2,
    value: 'Female',
    display_name: 'Female',
  },
  {
    id: 3,
    value: 'Other',
    display_name: 'Other',
  },
];

export default function PersonalDetail() {
  // navigation declarations
  const navigation = useNavigation();

  const USER_DETAIL = Store.getState().Reducer.USER_DATA;

  // reference declarations
  const userNameRef = useRef();
  const nameAsPanRef = useRef();
  const panRef = useRef();
  const emailRef = useRef();
  const phoneRef = useRef();
  const dateOfBirthRef = useRef();

  // useState declarations
  const [apiLoading, setApiLoading] = useState(false);
  const [screenLoading, setScreenLoading] = useState(true);
  const [isKycCompleted, setIsKycCompleted] = useState(null);
  const [isInitialStep, setIsInitialStep] = useState(false);
  const [titleData, setTitleData] = useState(
    Store.getState().Reducer.GENERAL_DATA.title,
  );
  const [personsTitleId, setPersonsTitleId] = useState(null);
  const [personsTitleIdError, setPersonTitleIdError] = useState('');
  const [userName, setUserName] = useState('');
  const [userNameError, setUserNameError] = useState('');
  const [nameAsPan, setNameAsPan] = useState('');
  const [nameAsPanError, setNameAsPanError] = useState('');
  const [panNumber, setPanNumber] = useState('');
  const [panNumberError, setPanNumberError] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [dateOfBirthError, setDateOfBirthError] = useState('');
  const [minorStatus, setMinorStatus] = useState(false);
  const [maxDate, setMaxDate] = useState('');
  const [genderId, setGenderId] = useState(GENDER_DATA[0].id);
  const [genderIdError, setGenderIdError] = useState('');
  const [phone, setPhone] = useState(
    USER_DETAIL?.phone?.number ?? '',
  );
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const [otpModalVisible, setOtpModalVisible] = useState(false);
  const [modalLoader, setModalLoader] = useState(false);
  const [emailOtp, setEmailOtp] = useState('');
  // #6 — one-time "keep these documents handy" alert, shown only at the genuine
  // START of KYC (no PAN yet) and tailored to KYC status:
  //  - NON-KYC users go PAN->address->bank->nominee->documents->DigiLocker
  //    (Aadhaar e-KYC)->e-Sign, so they need PAN, bank (+proof) and Aadhaar
  //    (+linked mobile for DigiLocker e-KYC & e-Sign OTP).
  //  - KYC-COMPLIANT users skip documents/DigiLocker/e-Sign (nominee -> create
  //    investment account), so they only need PAN + bank — NO Aadhaar.
  // Triggered from _updateDetails after is_kyc_compliant resolves; list built in
  // render from isKycCompleted. (No IPV/selfie step — ipv-video is unused.)
  const [showDocsModal, setShowDocsModal] = useState(false);
  const docsShownRef = useRef(false);
  const [keyBoardOffsetHeight, setKeyboardOffsetHeight] = useState(0);
  const [isNseCreatedId, setIsNseCreatedId] = useState(IS_NSE[0].id);
  // const [isNseCreatedError, setIsNseCreatedError] = useState('');

  useEffect(() => {
    const subscribe = navigation.addListener('focus', () => {
      _updateDetails();
    });
    return subscribe;
  }, [navigation]);

  useEffect(() => {
    // Cap DOB picker at today so users can't select future dates.
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    setMaxDate(`${yyyy}-${mm}-${dd}`);
  }, []);

  useEffect(() => {
    setDateOfBirthError('');
  }, [dateOfBirth]);

  useEffect(() => {
    setUserNameError('');
  }, [userName]);

  useEffect(() => {
    setNameAsPanError('');
  }, [nameAsPan]);

  useEffect(() => {
    setPanNumberError('');
  }, [panNumber]);

  useEffect(() => {
    setEmailError('');
  }, [email]);

  //Function to handle the dropdown events
  const _handleDropdowns = (id, status, type, name) => {
    if (type == 1) {
      setPersonsTitleId(id);
      setPersonTitleIdError('');
    }
  };

  // confirmation of date
  const _handleUpdateDOB = (type, data) => {
    setDateOfBirthError('');
    setDateOfBirth(data.string);

    let age = _getAge(data.date); // checking minor status
    if (age < 18) {
      setMinorStatus(true);
    } else {
      setMinorStatus(false);
    }
  };

  // updating signup progress details
  const _updateDetails = async () => {
    // setScreenLoading(false);

    let general_data = await _getGeneralData();
    setTitleData(Store.getState().Reducer.GENERAL_DATA.title);

    await _getSignupProgress();
    let data = Store.getState().Reducer.SIGNUP_PROGRESS;
    // prefill name as per PAN from signup name — but ONLY when the field is empty. _updateDetails()
    // re-runs on every screen 'focus' (listener above), and unconditionally re-setting the name was
    // clobbering the user's in-progress edits (e.g. trying to delete a typo'd trailing char reverted
    // to the stored name) — i.e. "won't let me remove characters". Guard preserves edits on re-focus.
    setNameAsPan(prev => (prev && prev.trim() !== '')
      ? prev
      : (data.name != null && data.name !== '' ? data.name : ''));
    if (data['status'] != 'LOGGED_IN') {
      setPersonsTitleId(data.title_id != null ? data.title_id : null);
      setUserName(data.name != '' ? data.name : '');
      setPanNumber(data.pan != null ? data.pan : '');
      setEmail(data.email != null ? data.email : '');
      setDateOfBirth(data.dob != null ? data.dob : null);
    }
    setIsKycCompleted(data?.is_kyc_compliant != null ? data?.is_kyc_compliant : false);
    setIsInitialStep(data.pan == null ? true : false);
    setIsEmailVerified(data.is_email_verified);
    // #6 — show the "documents handy" alert once, only when genuinely starting
    // KYC (no PAN yet). The list (built in render) is tailored by is_kyc_compliant.
    if (data.pan == null && !docsShownRef.current) {
      docsShownRef.current = true;
      setShowDocsModal(true);
    }
    // if pan is not recorded in the signup progress then 3 steps is assigned
    // if pan is recorded, based on the is_kyc_complaint value steps will be assigned
    setScreenLoading(false);
  };

  // validating all the fields
  const validateFields = () => {
    const pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}/;
    const email_regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/;
    // let phone_regex = /^[6-9]\d{9}$/gi;
    // if (personsTitleId == null) {
    //     Keyboard.isVisible() && Keyboard.dismiss(); //? dismiss keyBoard if its enabled
    //     Keyboard.dismiss();
    //     setPersonTitleIdError(`Customer's title is required`);
    //     return false;
    // }
    // if (userName.length == 0) {
    //     setUserNameError('User name cannot be empty');
    //     userNameRef.current.focus();
    //     return false;
    // }
    // if (/^[a-zA-Z ]+$/.test(userName) == false) {
    //     setUserNameError('User name cannot be empty');
    //     userNameRef.current.focus();
    //     return false;
    // }
    if (panNumber.length == 0) {
      setPanNumberError('PAN number is required');
      panRef.current.focus();
      return false;
    }
    if (panNumber.length != 10) {
      setPanNumberError('Enter a valid PAN number');
      panRef.current.focus();
      return false;
    }
    if (!pan_regex.test(panNumber)) {
      setPanNumberError('Enter a valid PAN number');
      panRef.current.focus();
      return false;
    }
    if (nameAsPan.trim().length == 0) {
      setNameAsPanError('Name as per PAN is required');
      nameAsPanRef.current.focus();
      return false;
    }
    if (/^[a-zA-Z ]+$/.test(nameAsPan.trim()) == false) {
      setNameAsPanError('Enter a valid name');
      nameAsPanRef.current.focus();
      return false;
    }
    if (!dateOfBirth || dateOfBirth.length == 0) {
      setDateOfBirthError('Date of birth is required');
      Keyboard.dismiss();
      return false;
    }
    if (minorStatus == true) {
      setDateOfBirthError('Age must be at least 18 years');
      return false;
    }
    if (email.length == 0) {
      setEmailError('Email is required');
      emailRef.current.focus();
      return false;
    }
    if (email_regex.test(email) == false) {
      setEmailError('Invalid email');
      emailRef.current.focus();
      return false;
    }
    return true;
  };

  // handling gender methods
  const _handleGenderButton = id => {
    setGenderId(id);
  };

  // API - api to save the details entered
  const _handlePrimaryButton = async () => {
    const is_valid = validateFields();
    Keyboard.dismiss();
    if (is_valid == true) {
      _checkPan();
    }
  };

  // handling user nse created
  // const _handleNseCreation = (id) => {
  //     setIsNseCreatedId(id);
  // }

  const _handleCloseOtpModal = status => {
    setOtpModalVisible(status);
  };

  // API - Api to check the kyc pan
  const _checkPan = async () => {
    setApiLoading(true);
    let api = 'kyc/v2/check-pan';
    let is_get = false;
    let params = {
      pan: panNumber,
      email: email,
      name_as_pan: nameAsPan.trim(),
      date_of_birth: dateOfBirth,
    };
    try {
      var response = await Service(is_get, api, params);
      console.log(api, 'response :::', JSON.stringify(response), params);
      if (response.status_code == 200) {
        if (response.data.is_email_verified == false) {
          setOtpModalVisible(true);
        } else {
           navigation.navigate('addressDetail');
        }
        
         //old
        //  else if (response.data.kyc_compliant) {
        //    navigation.navigate('addressDetail');
        // } else if (response.data.is_email_verified == true && response.data.kyc_compliant == false) {
        //   navigation.navigate('digiLocker');
        // }

        // else {
        //     navigation.navigate('webview', {
        //         url: response.data.kyc_registration_url,
        //         type: 2,
        //     });
        // }
        setApiLoading(false);
      } else {
        Toast.show({ type: 'failure', text1: response.message });
        setApiLoading(false);
      }
    } catch (error) {
      console.log('error ::', error);
      setApiLoading(false);
    }
  };

  // #6 — documents the user should keep handy, tailored to KYC status.
  // KYC-compliant users skip DigiLocker/e-Sign (no Aadhaar); non-KYC users need it.
  const docsHandy = isKycCompleted
    ? [
        'PAN card',
        'Bank account number & IFSC',
      ]
    : [
        'PAN card',
        'Bank account number & IFSC (plus a cancelled cheque / bank statement)',
        'Aadhaar with its linked mobile number (for DigiLocker e-KYC & e-Sign OTP)',
      ];

  return (
    <SafeAreaView
      style={[Styles.flexOne, Styles.backgroundColorWhite]}
      edges={CONSTANTS.edges}>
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

        {screenLoading == true ? (
          <View style={[Styles.flexOne, Styles.center]}>
            <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
          </View>
        ) : (
          <View style={[Styles.flexOne]}>
            <KeyboardAwareScrollView
              enableOnAndroid
              extraScrollHeight={20}
              style={[Styles.flexOne]}
              keyboardShouldPersistTaps={'always'}
              bounces={false}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={[
                Styles.flexGrowOne,
                Styles.paddingHorizontal16,
              ]}
              overScrollMode={'never'}>
              {/* progress indicator */}
              <KYCStepsCard
                step={1}
                isKycCompleted={isKycCompleted}
                // initialSteps={isInitialStep}
                // isKycCompleted={false}
              />

              <Text
                style={[
                  Styles.manropeSemiBold,
                  Styles.colorBlackTheme,
                  Styles.fontSize16,
                  Styles.lineHeight24,
                ]}>
                Personal details
              </Text>

              <View style={[Styles.marginTop4, Styles.marginBottom16]}>
                <Text
                  style={[
                    Styles.manropeRegular,
                    Styles.colorGunSmokeGrey,
                    Styles.fontSize14,
                    Styles.lineHeight24,
                  ]}>
                  SEBI requires us to collect this information as part of the
                  mandatory KYC process.
                </Text>
              </View>

              {/* <DropdownList name={'Title'}
                                    label={'Select your title'}
                                    error={personsTitleIdError}
                                    isMandatory={true}
                                    data={titleData}
                                    selectedId={personsTitleId}
                                    onSelect={(id, status) => _handleDropdowns(id, status, 1)} /> */}

              {/* <CustomTextInput label="Name (Must be same as the PAN)"
                                    value={userName}
                                    error={userNameError}
                                    inputRef={userNameRef}
                                    isMandatory={true}
                                    keyboardType={'default'}
                                    returnKeyType={'done'}
                                    autoCapitalize={'words'}
                                    placeHolder="Enter your name "
                                    onSubmitEditing={() => userNameRef.current.blur()}
                                    onChangeText={val => {
                                        setUserName(val);
                                    }} /> */}

              {/* pan card number input */}
              <CustomTextInput
                label="PAN"
                value={panNumber}
                error={panNumberError}
                inputRef={panRef}
                isMandatory={true}
                keyboardType={'default'}
                returnKeyType={'next'}
                placeHolder="ANFJS1231J"
                autoCapitalize="characters"
                maxLength={10}
                onSubmitEditing={() => nameAsPanRef.current.focus()}
                onChangeText={val => {
                  const upper = val.toUpperCase();
                  setPanNumber(upper);
                }}
              />

              {/* name as per PAN input */}
              <CustomTextInput
                label="Name as per PAN"
                value={nameAsPan}
                error={nameAsPanError}
                inputRef={nameAsPanRef}
                isMandatory={true}
                keyboardType={'default'}
                returnKeyType={'done'}
                autoCapitalize={'words'}
                placeHolder="Enter name as on PAN"
                onSubmitEditing={() => nameAsPanRef.current.blur()}
                onChangeText={val => {
                  setNameAsPan(val);
                }}
              />

              {/* Phone number removed — already linked via login/OTP, no
                  reason to re-show on PAN screen (user can't edit anyway). */}

              <CustomDatePicker label='Date of birth'
                type={1}
                value={dateOfBirth}
                error={dateOfBirthError}
                inputRef={dateOfBirthRef}
                isMandatory={true}
                editable={false}
                icon={'calendar'}
                placeHolder='DD-MM-YYYY'
                maxDate={maxDate}
                onConfirm={_handleUpdateDOB} />

              {/* <RadioGroup data={GENDER_DATA}
                                    label={'Gender'}
                                    selectedId={genderId}
                                    error={genderIdError}
                                    onChange={_handleGenderButton} /> */}

              {/* email Id input
                  When the email is already verified by FP/our flow, lock the
                  input and show a green check on the right side so the user
                  isn't prompted to re-verify or asked for an OTP. */}
              <CustomTextInput
                label="Email ID"
                value={email}
                error={emailError}
                inputRef={emailRef}
                isMandatory={true}
                editable={!isEmailVerified}
                icon={isEmailVerified ? 'confirm' : null}
                iconColor={isEmailVerified ? COLORS.GREEN : null}
                keyboardType={'email-address'}
                returnKeyType={'done'}
                autoCapitalize={'none'}
                placeHolder="johndoe@gmail.com"
                onSubmitEditing={() => emailRef.current.blur()}
                onChangeText={val => {
                  setEmail(val);
                }}
              />

              {!isEmailVerified && (
                <View style={[Styles.marginTopMinkus14, Styles.paddingBottom12]}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight18,
                      Styles.manropeRegular,
                      Styles.colorBlackishLight,
                    ]}>
                    We will send an OTP to the email for the verification purpose.
                  </Text>
                </View>
              )}

              {/* <View>
                                    <RadioGroup data={IS_NSE}
                                        label={'Do you already have an IIN?'}
                                        selectedId={isNseCreatedId}
                                        error={isNseCreatedError}
                                        onChange={_handleNseCreation} />
                                </View> */}

              {/* {
                                    isEmailVerified == false &&
                                    <Text numberOfLines={2}
                                        style={[Styles.manropeRegular, Styles.colorSecondary, Styles.fontSize12, Styles.lineHeight18]}>
                                        We will send an OTP to the email for the verification purpose.
                                    </Text>
                                } */}

              {/* fixed height to avoid button from blocking */}

              {/* <View
                style={[
                  Styles.row,
                  Styles.center,
                  Styles.backgroundColorDarkerGreen,
                  Styles.paddingVertical12,
                  Styles.paddingHorizontal16,
                  Styles.borderRadius8,
                ]}>
                <Icon
                  name={'confirm'}
                  size={CONSTANTS.Width24}
                  color={COLORS.WHITE}
                  style={[Styles.paddingRight8]}
                />
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight18,
                    Styles.manropeMedium,
                    Styles.colorWhite,
                    Styles.flexOne,
                  ]}>
                  To proceed, you'll be redirected to the NSE account opening
                  process. This step is required to start investing through our
                  platform.
                </Text>
              </View> */}
              <View style={[Styles.marginBottom16]} />
            </KeyboardAwareScrollView>

            {/* primary button */}
            <View style={[Styles.padding16]}>
              <PrimaryButton
                label={'Continue'}
                // label={'Continue to NSE'}
                loading={apiLoading}
                type={2}
                onPress={_handlePrimaryButton}
              />
            </View>
          </View>
        )}
      </KeyboardAvoidingView>

      {otpModalVisible == true && (
        <VerifyOtpModal
          show={otpModalVisible}
          // apiLoader={modalLoader}
          type={'email'}
          emailId={email}
          onClose={() => _handleCloseOtpModal(false)}
        // onResendOtp={() => _handleResendOtp()}
        // onSubmit={_verifyEmail}
        />
      )}

      {/* #6 — "Keep documents handy" alert shown once at the start of KYC. */}
      <Modal animationType="fade" transparent visible={showDocsModal} onRequestClose={() => setShowDocsModal(false)}>
        <View style={[Styles.flexOne, Styles.center, Styles.backgroundColorModal, Styles.paddingHorizontal16]}>
          <View style={[Styles.backgroundColorWhite, Styles.borderRadius16, Styles.padding16, { width: '100%' }]}>
            <Text style={[Styles.manropeSemiBold, Styles.fontSize18, Styles.lineHeight24, Styles.colorBlackTheme, Styles.marginBottom8]}>
              Before you begin — keep these handy
            </Text>
            <Text style={[Styles.manropeRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorLightBlack, Styles.marginBottom12]}>
              You'll need the following to complete your KYC:
            </Text>
            {docsHandy.map((doc, i) => (
              <View key={i} style={[Styles.row, Styles.marginBottom8]}>
                <Text style={[Styles.manropeRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorPrimary, Styles.marginRight8]}>{'•'}</Text>
                <Text style={[Styles.manropeRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlackTheme, Styles.flexOne]}>{doc}</Text>
              </View>
            ))}
            <View style={[Styles.marginTop12]}>
              <PrimaryButton label="Got it, continue" type={2} onPress={() => setShowDocsModal(false)} />
            </View>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}
