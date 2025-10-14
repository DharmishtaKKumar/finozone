/*
 *   File : go-back.js
 *   Author URI : https://evoqins.com
 *   Description :  go back modal
 *   Integrations : null
 *   Version : v1.1
 */

import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  Modal,
  TouchableWithoutFeedback,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';

// manual imports
import {Styles, COLORS, CONSTANTS} from '../../../Theme';
import {PrimaryButton} from '../Button';
import {SafeAreaView} from 'react-native-safe-area-context';

export default function GoBackModal(props) {
  // useStates variables
  const [visible, setVisible] = useState(props.show);

  useEffect(() => {
    setVisible(props.show);
  }, [props.show]);

  //handling go back
  const _onClose = () => {
    props.onClose();
  };

  const _handleCancelButton = () => {
    props.onCancel();
  };

  //handling order button
  function _handleOrderButton() {
    props.onPrimaryButton();
  }

  return (
    <Modal
      animationType={'fade'}
      statusBarTranslucent
      transparent={true}
      visible={visible}
      onRequestClose={() => _onClose()}>
      <TouchableWithoutFeedback>
        <View style={[Styles.flexOne, Styles.backgroundColorModal]} />
      </TouchableWithoutFeedback>

      <SafeAreaView
        style={[
          Styles.flexGrowOne,
          Styles.justifyFlexEnd,
          Styles.backgroundColorModal,
        ]}>
        <View
          style={[
            Styles.backgroundColorWhite,
            Styles.borderTopRightRadius16,
            Styles.borderTopLeftRadius16,
          ]}>
          <TouchableOpacity
            activeOpacity={CONSTANTS.activeOpacity}
            style={[Styles.alignSelfFlexEnd, Styles.padding16]}
            onPress={() => _onClose()}>
            <Icon
              name="close"
              size={CONSTANTS.Width24}
              color={COLORS.SECONDARY_COLOR}
            />
          </TouchableOpacity>

          <View style={[Styles.center, Styles.paddingHorizontal16]}>
            <Image
              source={require('../../../Assets/images/success-image.png')}
              style={[Styles.width104, Styles.height126, Styles.marginBottom14]}
            />
            <Text
              style={[
                Styles.colorBlackTheme,
                Styles.fontSize18,
                Styles.manropeSemiBold,
                Styles.lineHeight24,
                Styles.textAlignCenter,
              ]}>
              title
            </Text>
            <Text
              style={[
                Styles.fontSize14,
                Styles.manropeRegular,
                Styles.colorLiteGrey,
                Styles.lineHeight22,
                Styles.textAlignCenter,
                Styles.paddingTop4,
              ]}>
              description
            </Text>
          </View>

          <View style={[Styles.row, Styles.spaceBetween]}>
            <TouchableOpacity
              activeOpacity={CONSTANTS.activeOpacity}
              style={[
                Styles.flexTwo,
                Styles.paddingVertical16,
                Styles.borderRadius16,
                Styles.borderWidth1,
                Styles.borderColorPrimary,
                Styles.marginRight24,
                Styles.height56,
                Styles.justifyCenter,
              ]}
              onPress={() => _handleCancelButton()}>
              <Text
                style={[
                  Styles.fontSize16,
                  Styles.manropeBold,
                  Styles.textAlignCenter,
                  Styles.colorPrimary,
                ]}>
                Go back
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={CONSTANTS.activeOpacity}
              style={[
                Styles.flexTwo,
                Styles.paddingVertical16,
                Styles.borderRadius16,
                Styles.backgroundColorPrimary,
                Styles.height56,
                Styles.justifyCenter,
              ]}
              onPress={() => _handleOrderButton()}>
              <Text
                style={[
                  Styles.fontSize16,
                  Styles.manropeBold,
                  Styles.textAlignCenter,
                  Styles.colorWhite,
                ]}>
                No need
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
}
