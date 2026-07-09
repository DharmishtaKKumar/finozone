/*
 *   File : payment-method-picker.js
 *   Author URI : https://evoqins.com
 *   Description : payment method (UPI / Net banking) picker with installed UPI app grid
 *   Integrations : null
 *   Version : v1.1
 */

import React, { Fragment, useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Image, Platform } from 'react-native';

// manual imports
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import RadioGroup from './radio-group';
import { _getInstalledUpiApps } from '../../../Helper/upi';

export const UPI_APPS = [
  {
    name: 'Google Pay',
    icon: require('../../../Assets/images/googlepay.png'),
    ios: 'gpay',
    android: 'com.google.android.apps.nbu.paisa.user',
  },
  {
    name: 'PhonePe',
    icon: require('../../../Assets/images/phonepe.png'),
    ios: 'phonepe',
    android: 'com.phonepe.app',
  },
  {
    name: 'Paytm',
    icon: require('../../../Assets/images/paytm.png'),
    ios: 'paytmmp',
    android: 'net.one97.paytm',
  },
];

export const PAYMENT_METHOD_DATA = [
  {
    id: 1,
    value: 'UPI',
    display_name: 'UPI',
  },
  {
    id: 2,
    value: 'NETBANKING',
    display_name: 'Net banking',
  },
];

// props:
//   paymentId        - selected id from PAYMENT_METHOD_DATA (1 = UPI, 2 = Net banking)
//   onPaymentChange   - (id) => void
//   upiType           - { type, pkg } — currently selected installed UPI app
//   onUpiSelect       - (pkg, type, name) => void
//   error             - payment method error string
export default function PaymentMethodPicker(props) {
  const [installedUpiApps, setInstalledUpiApps] = useState([]);

  useEffect(() => {
    const _fetchInstalledUpiApps = async () => {
      const packages = await _getInstalledUpiApps();
      setInstalledUpiApps(packages);
    };
    _fetchInstalledUpiApps();
  }, []);

  return (
    <Fragment>
      {/* radio data for payment method */}
      <View style={[Styles.marginTop16]}>
        <RadioGroup data={PAYMENT_METHOD_DATA}
          label={'Payment method'}
          selectedId={props.paymentId}
          error={props.error}
          onChange={props.onPaymentChange} />
      </View>

      {/* UPI Apps - shown when UPI payment method is selected */}
      {props.paymentId == 1 && (
        <View style={[Styles.marginTop16, Styles.padding16, Styles.borderRadius8, {backgroundColor: '#F6F6F6'}]}>
          <View style={[Styles.rowCenter, Styles.marginBottom12]}>
            <Image source={require('../../../Assets/images/upi.png')}
              resizeMode={'contain'}
              style={[{width: 26, height: 26, marginRight: 8}]} />
            <Text style={[Styles.manropeSemiBold, Styles.fontSize14, Styles.lineHeight20, {color: '#495654'}]}>
              Pay using UPI app
            </Text>
          </View>
          <View>
            {(() => {
              const available_apps = UPI_APPS.filter((item) => {
                const pkg = Platform.OS === 'ios' ? item.ios : item.android;
                return installedUpiApps.includes(pkg);
              });
              if (available_apps.length === 0) {
                return (
                  <Text style={[Styles.manropeMedium, Styles.fontSize14, Styles.textAlignCenter, {color: '#495654', paddingVertical: 12}]}>
                    UPI apps not available
                  </Text>
                );
              }
              return available_apps.map((item, index) => {
                const pkg = Platform.OS === 'ios' ? item.ios : item.android;
                const is_selected = props.upiType?.pkg === pkg;
                return (
                  <Fragment key={index}>
                    <TouchableOpacity
                      activeOpacity={CONSTANTS.activeOpacity}
                      disabled={is_selected}
                      style={[Styles.row, Styles.alignItemsCenter, {paddingVertical: 12}]}
                      onPress={() => props.onUpiSelect(pkg, 'uri', item.name)}>
                      <Image source={item.icon}
                        resizeMode={'contain'}
                        style={[Styles.heightWidth24]} />

                      <Text style={[Styles.manropeMedium, Styles.fontSize14, Styles.flexOne, Styles.marginLeft8, {color: '#181614'}]}>
                        {item.name}
                      </Text>
                      <Icon name={is_selected ? 'radio-checked' : 'radio-unchecked'}
                        color={is_selected ? COLORS.PRIMARY_COLOR : COLORS.LITE_GREY}
                        size={CONSTANTS.Width18} />
                    </TouchableOpacity>
                    {index < available_apps.length - 1 && (
                      <View style={[{height: 1, backgroundColor: '#E5E5E5'}]} />
                    )}
                  </Fragment>
                );
              });
            })()}
          </View>
        </View>
      )}
    </Fragment>
  );
}
