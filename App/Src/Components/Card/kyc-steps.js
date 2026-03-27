/*
 *   File : kyc-steps.js
 *   Author URI : https://evoqins.com
 *   Description : progress bar in the account setup
 *   Integrations : null
 *   Version : v1.1
 */

import React, {useState, useEffect} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';

// manual imports
import {CONSTANTS, Styles} from '../../../Theme';

const NON_KYC_STEPS = [
  {
    step: 1,
    screen: 'personalDetail',
  },
  {
    step: 2,
    screen: 'addressDetail', // 'digiLocker'
  },
  {
    step: 3,
    screen: 'bankDetail', // 'addressDetail'
  },
  {
    step: 4,
    screen: 'nominee-details', // 'digiLocker' 'bankDetail'
  },
  {
    step: 5,
    screen: 'digiLocker', // 'nominee-details'
  },
  {
    step: 6,
    screen: 'eSign',
  },
];

const KYC_STEPS = [
  {
    step: 1,
    screen: 'personalDetail',
  },
  {
    step: 2,
    screen: 'addressDetail',
  },
  {
    step: 3,
    screen: 'bankDetail',
  },
  {
    step: 4,
    screen: 'nominee-details',
  },
];

export default function KYCStepsCard(props) {
  // navigation declaration
  const navigation = useNavigation();

  // useState varibles
  const [steps, setSteps] = useState(KYC_STEPS);

  // handling onpress of the step
  const _navigateTo = step => {
    if (step.step != null && step.step < props.step) {
      navigation.replace(step.screen, step == 2 && {email: null});
    }
  };

  //handling KYC
  useEffect(() => {
    if (props.isKycCompleted == true || props.initialSteps == true) {
      setSteps(KYC_STEPS); //kyc is completed
    } else {
      setSteps(NON_KYC_STEPS); //kyc not completed
    }
  }, [props.isKycCompleted]);

  return (
    <View style={[Styles.marginBottom16]}>
      <Text
        style={[
          Styles.manropeMedium,
          Styles.colorPrimary,
          Styles.fontSize14,
          Styles.lineHeight21,
        ]}>
        Step {props.step}
      </Text>
      <View
        style={[Styles.rowSpaceCenter, Styles.fullWidth, Styles.marginTop8]}>
        {steps.map((item, index) => {
          return (
            <TouchableOpacity
              key={index}
              hitSlop={Styles.hitSlopVertical5}
              style={[
                Styles.height4,
                Styles.flexOne,
                Styles.borderRadius8,
                props.step < item.step
                  ? Styles.backgroundColorSoftPeachGrey
                  : Styles.backgroundColorPrimary,
                index != steps.length - 1 && Styles.marginRight12,
              ]}
              activeOpacity={CONSTANTS.activeOpacity}
              onPress={() => _navigateTo(item)}
            />
          );
        })}
      </View>
    </View>
  );
}
