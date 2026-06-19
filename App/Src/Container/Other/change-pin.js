/*
 *   File : change-pin.js
 *   Author URI : https://evoqins.com
 *   Description : dedicated Change PIN screen (extracted from Account Settings)
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';

import {CONSTANTS, Styles, COLORS} from '../../../Theme';
import {CustomNavBar} from '../../Components/Header';
import {CustomTextInput} from '../../Components/FormElement';
import {PrimaryButton} from '../../Components/Button';
import {Service} from '../../../Service';

export default function ChangePin() {
  const navigation = useNavigation();

  const currentPinRef = useRef();
  const newPinRef = useRef();
  const repeatPinRef = useRef();

  const [apiLoading, setApiLoading] = useState(false);
  const [currentPin, setCurrentPin] = useState('');
  const [currentPinError, setCurrentPinError] = useState('');
  const [newPin, setNewPin] = useState('');
  const [newPinError, setNewPinError] = useState('');
  const [repeatPin, setRepeatPin] = useState('');
  const [repeatPinError, setRepeatPinError] = useState('');

  useEffect(() => setCurrentPinError(''), [currentPin]);
  useEffect(() => setNewPinError(''), [newPin]);
  useEffect(() => setRepeatPinError(''), [repeatPin]);

  const _validate = () => {
    if (currentPin.length === 0) {
      setCurrentPinError('Enter current PIN');
      currentPinRef.current.focus();
      return false;
    }
    if (currentPin.length !== 4) {
      setCurrentPinError('Invalid current PIN');
      currentPinRef.current.focus();
      return false;
    }
    if (newPin.length === 0) {
      setNewPinError('Enter new PIN');
      newPinRef.current.focus();
      return false;
    }
    if (/^[0-9]+$/.test(newPin) === false) {
      setNewPinError('PIN must be of numbers');
      newPinRef.current.focus();
      return false;
    }
    if (newPin.length !== 4) {
      setNewPinError('Invalid new PIN');
      newPinRef.current.focus();
      return false;
    }
    if (newPin !== repeatPin) {
      setRepeatPinError('New PIN and repeat new PIN should be same');
      repeatPinRef.current.focus();
      return false;
    }
    return true;
  };

  const _updatePin = async () => {
    try {
      setApiLoading(true);
      const response = await Service(false, 'profile/update-pin', {
        current_pin: currentPin,
        new_pin: newPin,
      });
      if (response.status_code === 200) {
        Toast.show({type: 'success', text1: 'PIN updated successfully'});
        navigation.goBack();
      } else {
        Toast.show({type: 'failure', text1: response.message});
      }
    } catch (err) {
      Toast.show({type: 'failure', text1: 'Could not update PIN'});
    } finally {
      setApiLoading(false);
    }
  };

  const _handlePrimary = () => {
    if (_validate()) _updatePin();
  };

  return (
    <SafeAreaView
      style={[Styles.flexOne, Styles.backgroundColorLightBlue]}
      edges={CONSTANTS.edges}>
      <View style={[Styles.paddingHorizontal16]}>
        <CustomNavBar navigationEnabled={true} title={'Change PIN'} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 20 : 20}
        enabled={true}
        style={[Styles.flexOne]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          contentContainerStyle={[Styles.paddingHorizontal16, Styles.paddingBottom16]}
          overScrollMode={'never'}>
          <View
            style={[
              Styles.padding16,
              Styles.marginTop16,
              Styles.backgroundColorWhite,
              Styles.borderRadius16,
              Styles.borderWidth1,
              Styles.borderColorGreyishWhite,
            ]}>
            <CustomTextInput
              label="Current PIN"
              value={currentPin}
              error={currentPinError}
              inputRef={currentPinRef}
              keyboardType={'number-pad'}
              placeHolder="Current PIN"
              isMandatory={true}
              maxLength={4}
              returnKeyType={Platform.OS == 'android' ? 'next' : 'done'}
              onSubmitEditing={() => newPinRef.current.focus()}
              onChangeText={val => {
                setCurrentPinError('');
                setCurrentPin(val);
              }}
            />
            <CustomTextInput
              label="New PIN"
              value={newPin}
              error={newPinError}
              inputRef={newPinRef}
              keyboardType={'number-pad'}
              placeHolder="New PIN"
              returnKeyType={Platform.OS == 'android' ? 'next' : 'done'}
              maxLength={4}
              isMandatory={true}
              onSubmitEditing={() => repeatPinRef.current.focus()}
              onChangeText={val => {
                setNewPinError('');
                setNewPin(val);
              }}
            />
            <CustomTextInput
              label="Repeat New PIN"
              value={repeatPin}
              error={repeatPinError}
              inputRef={repeatPinRef}
              keyboardType={'number-pad'}
              placeHolder="Repeat new PIN"
              returnKeyType={'done'}
              maxLength={4}
              isMandatory={true}
              onSubmitEditing={() => repeatPinRef.current.blur()}
              onChangeText={val => {
                setRepeatPinError('');
                setRepeatPin(val);
              }}
            />
            <View style={[Styles.alignItemsFlexEnd]}>
              <PrimaryButton
                label={'    Update PIN     '}
                loading={apiLoading}
                onPress={_handlePrimary}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
