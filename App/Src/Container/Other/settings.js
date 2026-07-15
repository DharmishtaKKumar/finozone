/*
 *   File : settings.js
 *   Author URI : https://evoqins.com
 *   Description : settings screen
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  StatusBar,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Modal,
  Keyboard,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from 'react-native-toast-message';

// manual imports
import {CONSTANTS, Styles, COLORS} from '../../../Theme';
import {CustomNavBar} from '../../Components/Header';
import {CustomTextInput, AmountTextInput, PaymentMethodPicker, PAYMENT_METHOD_DATA} from '../../Components/FormElement';
import {PrimaryButton} from '../../Components/Button';
import {NomineeViewCard} from '../../Components/Card';
import {UpiPaymentLoaderModal} from '../../Components/Modal';
import {_getProfile, _getGeneralData, _launchUpiApp} from '../../../Helper';
import {useEffect} from 'react';
import {Store} from '../../../Store';
import {Service} from '../../../Service';

export default function Settings() {
  // useRef variables
  const currentPinRef = useRef();
  const newPinRef = useRef();
  const repeatPinRef = useRef();

  // navigation declaration
  const navigation = useNavigation();

  // useState variables
  const [screenLoading, setScreenLoading] = useState(true);
  const [apiLoading, setApiLoading] = useState(false);
  const [currentPin, setCurrentPin] = useState('');
  const [currentPinError, setCurrentPinError] = useState('');
  const [newPin, setNewPin] = useState('');
  const [newPinError, setNewPinError] = useState('');
  const [repeatPin, setRepeatPin] = useState('');
  const [repeatPinError, setRepeatPinError] = useState('');
  const [userData, setUserData] = useState(Store.getState().Reducer.USER_DATA);

  // Mandate-limit input modal state — opened by the "+ Create new mandate" button.
  const [limitModalVisible, setLimitModalVisible] = useState(false);
  const [mandateLimitInput, setMandateLimitInput] = useState('');
  const [mandateLimitError, setMandateLimitError] = useState('');

  // Payment method (UPI / Net banking) picked in the mandate-limit modal.
  // Self-contained — no dependency on the invest screen; uses the shared
  // PaymentMethodPicker + UPI helper only.
  const [paymentId, setPaymentId] = useState(PAYMENT_METHOD_DATA[0].id);
  const [paymentIdError, setPaymentIdError] = useState('');
  const [upiType, setUpiType] = useState({type: '', pkg: ''});
  const [orderId, setOrderId] = useState('');
  const [showUpiLoader, setShowUpiLoader] = useState(false);
  const [loaderPhase, setLoaderPhase] = useState('preparing');

  console.log('setUserData:::', JSON.stringify(userData));

  // handling payment method change
  const _handlePaymentChange = id => {
    setPaymentId(id);
    setPaymentIdError('');
  };

  // handling UPI app selection
  const _handleUpiSelect = (pkg, type, name) => {
    setUpiType({type, pkg});
    Keyboard.dismiss();
  };

  // UPI mandate creation success — refresh the mandates list so the new
  // (pending) mandate shows up without the user having to leave the screen.
  const _handleUpiSuccess = () => {
    setShowUpiLoader(false);
    Toast.show({type: 'success', text1: 'Mandate created successfully'});
    _getUserData();
  };

  const _handleUpiFailed = reason => {
    setShowUpiLoader(false);
    Toast.show({type: 'failure', text1: reason || 'Mandate creation failed'});
  };

  // Timer expired with no terminal status — the mandate may still be
  // approved on the bank's side, so just refresh instead of declaring failure.
  const _handleUpiTimeout = () => {
    setShowUpiLoader(false);
    Toast.show({
      type: 'success',
      text1: 'Mandate is being processed',
      text2: 'Pull to refresh to check the latest status.',
    });
    _getUserData();
  };

  // --- Mandate create flow ---
  // "+ Create new mandate" opens a limit-input modal; Continue calls
  // mandate/v2/check (create=true) with the typed amount and either launches
  // the selected UPI app or opens the bank e-NACH page in a webview,
  // depending on the chosen payment method. Asking up front avoids a
  // hard-coded limit.
  async function _proceedWithMandate(amountInRupees) {
    const api = 'mandate/v2/check';
    const params = {
      create: true,
      amount: amountInRupees,
      mandate_type: paymentId == 1 ? 'UPI' : 'E_MANDATE',
      upi_method: paymentId == 1 ? 'uri' : null,
    };
    try {
      setApiLoading(true);
      const response = await Service(false, api, params);
      if (response.status_code == 200 && response.data?.mandate_url) {
        if (paymentId == 1 && response.data.mandate_url.includes('upi://')) {
          // UPI intent - launch UPI app
          setOrderId(response.data?.mandate_id ?? '');
          setShowUpiLoader(true);
          if (upiType.pkg !== '') {
            _launchUpiApp(response.data.mandate_url, upiType.pkg);
          }
        } else {
          // Netbanking or non-UPI - open webview
          navigation.navigate('webview', {
            url: response.data.mandate_url,
            title: 'Create Mandate',
            type: 'MANDATE',
            mandateId: response.data?.mandate_id,
            callBackUrl: response.data?.status_url,
          });
        }
      } else {
        Toast.show({
          type: 'failure',
          text1: response.message || 'Unable to create mandate, please try again later',
        });
      }
    } catch (err) {
      Toast.show({type: 'failure', text1: 'Unable to create mandate'});
    } finally {
      setApiLoading(false);
    }
  }

  // Friendly status label. is_active=false alone does NOT mean cancelled — it's
  // also the initial state of a freshly-created pending mandate, so check the
  // explicit status string first.
  function _formatMandateStatus(m) {
    const raw = (m.status || '').toUpperCase();
    if (raw === 'CANCELLED' || raw === 'CANCELED') return 'Cancelled';
    if (m.approved && m.is_active) return 'Active';
    if (raw === 'PENDING' || raw === 'INITIATED') return 'Pending bank approval';
    if (raw === 'FAILED' || raw === 'REJECTED') return 'Failed';
    return raw ? raw.charAt(0) + raw.slice(1).toLowerCase() : 'Pending';
  }

  // clearing issues
  useEffect(() => {
    setCurrentPinError('');
  }, [currentPin]);

  useEffect(() => {
    setNewPinError('');
  }, [newPin]);

  useEffect(() => {
    setRepeatPinError('');
  }, [repeatPin]);

  useEffect(() => {
    const unSubscribe = navigation.addListener('focus', () => {
      _getUserData();
    });
    return unSubscribe;
  }, [navigation]);

  const _getUserData = async () => {
    setScreenLoading(true);
    await _getGeneralData();
    await _getProfile();
    let user_data = Store.getState().Reducer.USER_DATA;
    setUserData(user_data);
    setScreenLoading(false);
  };

  // handling edit bank details
  // function _handleEditBank() {
  //     navigation.navigate('updateBank', { data: userData.bank });
  // };

  // handling edit nominees
  function _handleEditNominee() {
    navigation.navigate('managenominee', {data: userData.nominee});
  }

  // handling primary button
  function _handlePrimaryButton() {
    let valid = _validate();
    if (valid) {
      _updatePin();
    }
  }

  // handling clearing of pins
  function _clearPin() {
    setCurrentPin('');
    setNewPin('');
    setRepeatPin('');
  }

  // validating update pin
  const _validate = () => {
    if (currentPin.length == 0) {
      setCurrentPinError('Enter current PIN');
      currentPinRef.current.focus();
      return false;
    }
    if (currentPin.length != 4) {
      setCurrentPinError('Invalid current PIN');
      currentPinRef.current.focus();
      return false;
    }
    if (newPin.length == 0) {
      setNewPinError('Enter new PIN');
      newPinRef.current.focus();
      return false;
    }
    if (/^[0-9]+$/.test(newPin) == false) {
      setNewPinError('PIN must be of numbers');
      newPinRef.current.focus();
      return false;
    }
    if (newPin.length != 4) {
      setNewPinError('Invalid new PIN');
      newPinRef.current.focus();
      return false;
    }
    if (newPin != repeatPin) {
      setRepeatPinError('New PIN and repeat new PIN should be same');
      repeatPinRef.current.focus();
      return false;
    }
    return true;
  };

  // API - updating pin
  async function _updatePin() {
    let get = false;
    let api = 'profile/update-pin';
    let params = {
      current_pin: currentPin,
      new_pin: newPin,
    };

    try {
      setApiLoading(true);
      let response = await Service(get, api, params);
      console.log('response //', response);
      if (response.status_code == 200) {
        navigation.navigate('home');
        Toast.show({type: 'success', text1: 'PIN updated successfully'});
        _clearPin();
      } else {
        Toast.show({type: 'failure', text1: response.message});
      }
      setApiLoading(false);
    } catch (err) {
      setApiLoading(false);
      // console.log('err', err);
    }
  }

  return (
    <SafeAreaView
      style={[Styles.flexOne, Styles.backgroundColorWhite]}
      edges= {CONSTANTS.edges}>
      {/* custom navbar */}
      <View style={[Styles.paddingHorizontal16]}>
        <CustomNavBar navigationEnabled={true} title={'Account settings'} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 20 : 20}
        enabled={true}
        style={[Styles.flexOne]}>
        {screenLoading == true ? (
          <View style={[Styles.flexOne, Styles.center]}>
            <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
          </View>
        ) : (
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            contentContainerStyle={[
              Styles.paddingHorizontal16,
              Styles.paddingBottom16,
            ]}
            overScrollMode={'never'}>
            {userData.signup_progress_status == 'LOGGED_IN' ||
            userData.signup_progress_status == 'OTP_REQUESTED' ||
            userData.signup_progress_status=='PAN_ADDED'||
            userData.signup_progress_status ==
              'PERSONAL_DETAIL_ADDED' ? null : (
              <View>
                {/* Bank details card — show only once the account (and its
                    verified bank) exists: ACCOUNT_CREATED / INVESTED and their
                    equivalents (AUTH_PENDING = account settling, NOMINEE_UPDATE =
                    post-invest edit). Mid-KYC states have no confirmed bank yet.
                    The `&& userData.bank` is null-safety: profile/v2/get returns
                    bank:null when there's no active primary bank, and the
                    bank_name/mandates reads below are unguarded — without this the
                    whole Settings screen crashed. */}
                {(userData.signup_progress_status == 'ACCOUNT_CREATED' ||
                  userData.signup_progress_status == 'AUTH_PENDING' ||
                  userData.signup_progress_status == 'INVESTED' ||
                  userData.signup_progress_status == 'NOMINEE_UPDATE') &&
                  userData.bank && (
                <View
                  style={[
                    Styles.backgroundColorWhite,
                    Styles.paddingVertical16,
                    Styles.paddingHorizontal16,
                    Styles.borderRadius16,
                    Styles.borderWidth1,
                    Styles.borderColorGreyishWhite,
                    Styles.boxShadow,
                  ]}>
                  <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
                    <Text
                      style={[
                        Styles.fontSize18,
                        Styles.manropeSemiBold,
                        Styles.lineHeight24,
                        Styles.colorBlackTheme,
                      ]}>
                      Bank details
                    </Text>
                    {/* Manage all -> Bank Accounts (multibank) screen */}
                    <TouchableOpacity
                      activeOpacity={CONSTANTS.activeOpacity}
                      onPress={() => navigation.navigate('bankAccounts')}
                      hitSlop={Styles.hitSlop5}>
                      <Text style={[Styles.fontSize14, Styles.manropeSemiBold, Styles.colorPrimary]}>
                        Manage all ›
                      </Text>
                    </TouchableOpacity>
                  </View>

                  {/* bank details */}
                  <View
                    style={[
                      Styles.marginBottom20,
                      Styles.row,
                      Styles.spaceBetween,
                      Styles.paddingVertical16,
                    ]}>
                    <View style={[Styles.flexTwo]}>
                      <Text
                        style={[
                          Styles.manropeRegular,
                          Styles.colorSecondaryGrey,
                          Styles.fontSize14,
                          Styles.lineHeight20,
                        ]}>
                        Bank name
                      </Text>
                      <Text
                        style={[
                          Styles.manropeSemiBold,
                          Styles.colorBlackTheme,
                          Styles.fontSize14,
                          Styles.lineHeight20,
                        ]}>
                        {userData.bank.bank_name}
                      </Text>
                    </View>
                    <View style={[Styles.flexTwo]}>
                      <Text
                        style={[
                          Styles.manropeRegular,
                          Styles.colorSecondaryGrey,
                          Styles.fontSize14,
                          Styles.lineHeight20,
                        ]}>
                        Account number
                      </Text>
                      <View style={[Styles.row]}>
                        <Text
                          style={[
                            Styles.manropeSemiBold,
                            Styles.colorBlackTheme,
                            Styles.fontSize14,
                            Styles.lineHeight20,
                          ]}>
                          {`xxxxxxxxxx${String(
                            userData?.bank?.account_number,
                          ).slice(-4)}`}
                        </Text>

                        <Icon
                          name="done-circle"
                          size={CONSTANTS.Width20}
                          color={COLORS.SUCCESS_GREEN}
                        />
                      </View>
                    </View>
                  </View>
                  {/* Mandates — replaces the old single "Autopay ID" line */}
                  <View
                    style={[
                      Styles.backgroundColorGreyWhite,
                      Styles.paddingTop12,
                      Styles.paddingBottom12,
                      Styles.paddingHorizontal16,
                      Styles.borderRadius8,
                    ]}>
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.manropeSemiBold,
                        Styles.lineHeight20,
                        Styles.colorBlackTheme,
                      ]}>
                      Mandates
                    </Text>
                    {Array.isArray(userData.bank.mandates) && userData.bank.mandates.length > 0 ? (
                      userData.bank.mandates.map((m, idx) => (
                        <View
                          key={`mandate-${m.id || idx}`}
                          style={[Styles.row, Styles.spaceBetween, {paddingVertical: 6}]}>
                          <Text
                            style={[
                              Styles.fontSize14,
                              Styles.manropeRegular,
                              Styles.colorGunSmokeGrey,
                              {flex: 1},
                            ]}>
                            ₹{m.mandate_limit != null ? Number(m.mandate_limit).toLocaleString('en-IN') : '—'} limit
                          </Text>
                          <Text
                            style={[
                              Styles.fontSize14,
                              Styles.manropeSemiBold,
                              !m.is_active
                                ? Styles.colorRed
                                : m.approved
                                ? Styles.colorSuccessGreen
                                : Styles.colorGunSmokeGrey,
                            ]}>
                            {_formatMandateStatus(m)}
                          </Text>
                        </View>
                      ))
                    ) : (
                      <Text
                        style={[
                          Styles.fontSize14,
                          Styles.manropeRegular,
                          Styles.colorGunSmokeGrey,
                          {paddingTop: 4},
                        ]}>
                        No mandates yet.
                      </Text>
                    )}

                    <TouchableOpacity
                      activeOpacity={CONSTANTS.activeOpacity}
                      onPress={() => {
                        setMandateLimitInput('');
                        setMandateLimitError('');
                        setPaymentId(PAYMENT_METHOD_DATA[0].id);
                        setPaymentIdError('');
                        setUpiType({type: '', pkg: ''});
                        setLimitModalVisible(true);
                      }}
                      disabled={apiLoading}
                      style={[{paddingVertical: 10, marginTop: 6}]}>
                      <Text
                        style={[
                          Styles.fontSize14,
                          Styles.manropeBold,
                          Styles.colorPrimary,
                        ]}>
                        + Create new mandate
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                )}
              </View>
            )}

            {/* Nominee details*/}
            {
              // Show the Nominee section once the account exists (or KYC verified).
              // Was INVESTED||VERIFIED only, which hid the whole section for
              // ACCOUNT_CREATED users (e.g. created without a nominee) so they could
              // never add one — the +Add/Edit inner check already allowed ACCOUNT_CREATED.
              (userData.signup_progress_status == 'INVESTED' ||
                userData.signup_progress_status == 'VERIFIED' ||
                userData.signup_progress_status == 'ACCOUNT_CREATED' ||
                userData.signup_progress_status == 'AUTH_PENDING' ||
                userData.signup_progress_status == 'NOMINEE_UPDATE') && (
                <View style={[Styles.paddingTop16]}>
                  <View
                    style={[
                      Styles.paddingVertical16,
                      Styles.backgroundColorGreyWhite,
                      Styles.paddingHorizontal16,
                      Styles.borderRadius16,
                    ]}>
                    <View style={[Styles.row, Styles.spaceBetween]}>
                      <Text
                        style={[
                          Styles.fontSize18,
                          Styles.manropeSemiBold,
                          Styles.lineHeight24,
                          Styles.colorBlackTheme,
                        ]}>
                        Nominee details
                      </Text>
                      {userData.signup_progress_status == 'INVESTED' ||
                      userData.signup_progress_status == 'ACCOUNT_CREATED' ||
                      userData.signup_progress_status == 'AUTH_PENDING' ||
                      userData.signup_progress_status == 'VERIFIED' ||
                      userData.signup_progress_status == 'NOMINEE_UPDATE' ? (
                        <TouchableOpacity
                          activeOpacity={CONSTANTS.activeOpacity}
                          onPress={() => _handleEditNominee()}>
                          <Text
                            style={[
                              Styles.fontSize14,
                              Styles.lineHeight20,
                              Styles.manropeBold,
                              Styles.colorPrimary,
                            ]}>
                            +Add/Edit
                          </Text>
                        </TouchableOpacity>
                      ) : null}
                    </View>

                    {/* nominee card details */}
                    <FlatList
                      bounces={false}
                      overScrollMode={'never'}
                      keyboardShouldPersistTaps="always"
                      showsVerticalScrollIndicator={false}
                      keyExtractor={(item, i) => `key-${i}`}
                      data={userData.nominee}
                      renderItem={({item, index}) => {
                        return <NomineeViewCard data={item} />;
                      }}
                    />
                  </View>
                </View>
              )
            }

            {/* change pin */}
            <View
              style={[
                Styles.padding16,
                Styles.marginTop16,
                Styles.backgroundColorGreyWhite,
                Styles.borderRadius16,
              ]}>
              {/* Change PIN moved to its own dedicated screen (changePin). */}
              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => navigation.navigate('changePin')}
                style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
                <Text
                  style={[
                    Styles.fontSize18,
                    Styles.manropeSemiBold,
                    Styles.lineHeight24,
                    Styles.colorBlackTheme,
                  ]}>
                  Change PIN
                </Text>
                <Text style={[Styles.fontSize18, Styles.manropeSemiBold, Styles.colorPrimary]}>
                  ›
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        )}
      </KeyboardAvoidingView>

      {/* Mandate-limit modal — asked before opening the e-NACH webview. Uses
          AmountTextInput for the ₹ prefix + number-pad with Done. */}
      <Modal
        visible={limitModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setLimitModalVisible(false)}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.35)'}}>
          <View
            style={{
              backgroundColor: COLORS.WHITE,
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              paddingHorizontal: 20,
              paddingTop: 20,
              paddingBottom: Platform.OS === 'ios' ? 28 : 16,
            }}>
            <Text style={[Styles.fontSize18, Styles.manropeSemiBold, Styles.colorBlackTheme, {marginBottom: 6}]}>
              Mandate limit
            </Text>
            <Text style={[Styles.fontSize14, Styles.manropeRegular, Styles.colorSecondaryGrey, {marginBottom: 16}]}>
              Enter the maximum amount you authorise the bank to debit per SIP.
              Your bank may further restrict this limit.
            </Text>

            <AmountTextInput
              value={mandateLimitInput}
              label={null}
              error={mandateLimitError || ''}
              keyboardType={'number-pad'}
              returnKeyType={'done'}
              placeHolder={'1,00,000'}
              maxLength={7}
              onChangeText={val => {
                setMandateLimitError('');
                setMandateLimitInput(val);
              }}
              onSubmitEditing={() => Keyboard.dismiss()}
            />

            <PaymentMethodPicker
              paymentId={paymentId}
              onPaymentChange={_handlePaymentChange}
              upiType={upiType}
              onUpiSelect={_handleUpiSelect}
              error={paymentIdError} />

            <View style={[Styles.row, Styles.spaceBetween, {marginTop: 4}]}>
              <TouchableOpacity
                onPress={() => {
                  Keyboard.dismiss();
                  setLimitModalVisible(false);
                }}
                activeOpacity={CONSTANTS.activeOpacity}
                style={{paddingVertical: 12, paddingHorizontal: 16}}>
                <Text style={[Styles.fontSize14, Styles.manropeSemiBold, Styles.colorSecondaryGrey]}>
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                disabled={apiLoading || (paymentId == 1 && upiType.pkg === '')}
                onPress={() => {
                  Keyboard.dismiss();
                  const n = Number(mandateLimitInput);
                  if (!n || n <= 0) {
                    setMandateLimitError('Enter a valid amount');
                    return;
                  }
                  if (paymentId == 1 && n > 100000) {
                    // NPCI caps UPI AutoPay at ₹1L; the BE silently clamps,
                    // which would surprise the user — block it here instead.
                    setMandateLimitError('UPI AutoPay supports up to ₹1,00,000 — choose Net banking for higher limits');
                    return;
                  }
                  setLimitModalVisible(false);
                  _proceedWithMandate(n);
                }}
                style={{
                  paddingVertical: 12,
                  paddingHorizontal: 32,
                  backgroundColor: COLORS.PRIMARY_COLOR,
                  borderRadius: 8,
                  opacity: (apiLoading || (paymentId == 1 && upiType.pkg === '')) ? 0.6 : 1,
                }}>
                <Text style={[Styles.fontSize14, Styles.manropeSemiBold, {color: COLORS.WHITE}]}>
                  Continue
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {showUpiLoader == true && (
        <UpiPaymentLoaderModal
          visible={showUpiLoader}
          orderId={orderId}
          phase={loaderPhase}
          paymentMethod={paymentId == 1 ? 'UPI' : 'NETBANKING'}
          onClose={() => setShowUpiLoader(false)}
          onSuccess={_handleUpiSuccess}
          onFailed={_handleUpiFailed}
          onTimeout={_handleUpiTimeout}
        />
      )}
    </SafeAreaView>
  );
}
