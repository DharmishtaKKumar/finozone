/*
 *   File : about-us.js
 *   Author URI : https://evoqins.com
 *   Description : about-us screen
 *   Integrations : null
 *   Version : v1.1
 */
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Linking,
  Image,
  ImageBackground,
  ScrollView,
} from 'react-native';

// manual imports
import {Styles, CONSTANTS, COLORS} from '../../../Theme';
import {CustomNavBar} from '../../Components/Header';
import {SafeAreaView} from 'react-native-safe-area-context';

//handling terms and condition
const _openURL = async url => {
  console.log('url:::', url);

  const supported = await Linking.canOpenURL(url); //To check if URL is supported or not.
  await Linking.openURL(url);

  if (supported) {
    await Linking.openURL(url); // It will open the URL on browser.
  } else {
    navigation.closeDrawer();
    null;
    // Toast.show({ type: 'failure', text1: `Don't know how to open this URL: ${url}` });
    // Alert.alert(`Don't know how to open this URL: ${url}`);
  }
};

export default function AboutUs() {
  return (
    // <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite, Styles.paddingHorizontal16]}>
    <SafeAreaView
      style={[
        Styles.flexGrowOne,
        Styles.backgroundColorWhite,
        Styles.paddingHorizontal16,
      ]}
      edges= {CONSTANTS.edges}>
      {/* custom navbar */}
      <CustomNavBar navigationEnabled={true} title={'About'} />

      <ScrollView
        style={[Styles.flexOne, Styles.marginBottom24]}
        showsVerticalScrollIndicator={false}
        scrollEnabled={true}
        bounces={false}
        overScrollMode={'never'}>
        <ImageBackground
          source={require('../../../Assets/images/about_banner.png')}
          style={[Styles.height172, Styles.borderRadius16]}>
          {/* <View style={[Styles.alignItemsCenter, Styles.paddingTop50]}>
                        <Image source={require('../../../Assets/images/finvestoLogo.png')}
                            style={[Styles.width156]}
                            resizeMode="contain" />
                    </View> */}
        </ImageBackground>

        <View style={[Styles.paddingTop16, Styles.widtkh225]}>
          <Text
            style={[
              Styles.fontSize24,
              Styles.manropeSemiBold,
              Styles.lineHeight32,
              Styles.colorRaisinBlack,
            ]}>
            Index Fund Investing, Simplified
          </Text>
        </View>

        <View style={[Styles.paddingTop16]}>
          <Text
            style={[
              Styles.fontSize16,
              Styles.manropeRegular,
              Styles.lineHeight20,
              Styles.colorOuterSpace,
            ]}>
            {/* The MFnxt app provides goal-based investment, SIP or Lumpsum investment amount recommendation, portfolio rebalancing, and e-KYC to smoothen the clients' investment journey. In addition, it provides features for individual investors to explore various mutual fund schemes based on their life goals and perform direct investments. */}
         Welcome to MFnxt — India’s only index fund-only investment platform. We make your investment journey easier with curated baskets like Emergency, Secured, Stable, Growth, Growth Plus, and Momentum — each built to suit different risk levels and goals.
           </Text>
        </View>

        <View style={[Styles.paddingTop8, Styles.paddingBottom8]}>
          <Text
            style={[
              Styles.fontSize16,
              Styles.manropeRegular,
              Styles.lineHeight24,
              Styles.colorOuterSpace,
            ]}>
            {/* The MFnxt app provides goal-based investment, SIP or Lumpsum investment amount recommendation, portfolio rebalancing, and e-KYC to smoothen the clients' investment journey. In addition, it provides features for individual investors to explore various mutual fund schemes based on their life goals and perform direct investments. */}
Get started in just 5 simple steps with the flexibility to invest via SIP or lumpsum. Whether you prefer a DIY approach or want expert guidance, we’re here to support you with our hybrid model.
          </Text>
        </View>

        <Text
          style={[
            Styles.fontSize14,
            Styles.manropeSemiBold,
            Styles.lineHeight20,
            Styles.colorRaisinBlack,
          ]}>
          Key Features:
        </Text>

        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8]}>
          <View style={[Styles.marginRight6, Styles.alignItemsCenter]}>
            <Icon
              name={'tick'}
              size={CONSTANTS.Width16}
              color={COLORS.PRIMARY_COLOR}
              style={[Styles.activeZindex]}
            />
          </View>
          <Text
            style={[
              Styles.manropeMedium,
              Styles.colorBlackTheme,
              Styles.fontSize14,
              Styles.lineHeight18,
            ]}>
            Curated Baskets
          </Text>
        </View>

        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8]}>
          <View style={[Styles.marginRight6, Styles.alignItemsCenter]}>
            <Icon
              name={'tick'}
              size={CONSTANTS.Width16}
              color={COLORS.PRIMARY_COLOR}
              style={[Styles.activeZindex]}
            />
          </View>
          <Text
            style={[
              Styles.manropeMedium,
              Styles.colorBlackTheme,
              Styles.fontSize14,
              Styles.lineHeight18,
            ]}>
            SIP & Lumpsum Options
          </Text>
        </View>
        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8]}>
          <View style={[Styles.marginRight6, Styles.alignItemsCenter]}>
            <Icon
              name={'tick'}
              size={CONSTANTS.Width16}
              color={COLORS.PRIMARY_COLOR}
              style={[Styles.activeZindex]}
            />
          </View>
          <Text
            style={[
              Styles.manropeMedium,
              Styles.colorBlackTheme,
              Styles.fontSize14,
              Styles.lineHeight18,
            ]}>
            DIY-Friendly & Expert Support
          </Text>
        </View>

        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8]}>
          <View style={[Styles.marginRight6, Styles.alignItemsCenter]}>
            <Icon
              name={'tick'}
              size={CONSTANTS.Width16}
              color={COLORS.PRIMARY_COLOR}
              style={[Styles.activeZindex]}
            />
          </View>
          <Text
            style={[
              Styles.manropeMedium,
              Styles.colorBlackTheme,
              Styles.fontSize14,
              Styles.lineHeight18,
            ]}>
            Risk-Based Investment Choices
          </Text>
        </View>

        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8]}>
          <View style={[Styles.marginRight6, Styles.alignItemsCenter]}>
            <Icon
              name={'tick'}
              size={CONSTANTS.Width16}
              color={COLORS.PRIMARY_COLOR}
              style={[Styles.activeZindex]}
            />
          </View>
          <Text
            style={[
              Styles.manropeMedium,
              Styles.colorBlackTheme,
              Styles.fontSize14,
              Styles.lineHeight18,
            ]}>
            100% Index Fund-Only Platform
          </Text>
        </View>

        <View style={[Styles.column, Styles.paddingTop16]}>
          <Text
            style={[
              Styles.fontSize14,
              Styles.manropeRegular,
              Styles.lineHeight24,
              Styles.colorGunSmokeGrey,
            ]}>
            Send your feedbacks at
          </Text>

          <View>
            <TouchableOpacity
              activeOpacity={CONSTANTS.activeOpacity}
              onPress={() => Linking.openURL('mailto:mfnxt.com@gmail.com')}>
              <Text
                style={[
                  Styles.fontSize14,
                  Styles.lineHeight24,
                  Styles.manropeRegular,
                  Styles.colorPrimary,
                ]}>
                hello@mfnxt.com
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            activeOpacity={CONSTANTS.activeOpacity}
            onPress={() => Linking.openURL(`tel:{+91 9844 9969 61}`)}
            style={[Styles.marginBottom32]}>
            <Text
              style={[
                Styles.fontSize14,
                Styles.lineHeight24,
                Styles.manropeRegular,
                Styles.colorPrimary,
              ]}>
              +91 9844 9969 61
            </Text>
          </TouchableOpacity>
        </View>

        {/* <View style={[Styles.rowCenter, Styles.center]}>
          <Text
            style={[
              Styles.manropeRegular,
              Styles.fontSize10,
              Styles.lineHeight12,
              Styles.colorBlackTheme,
            ]}>
            Powered By
          </Text>
          <Image
            source={require('../../../Assets/images/finvesto-logo.png')}
            style={[Styles.width104, Styles.height24, Styles.marginLeft16]}
            resizeMode="contain"
          />
        </View> */}
        {/* <Text
          style={[
            Styles.manropeRegular,
            Styles.fontSize10,
            Styles.lineHeight12,
            Styles.colorVividBlue,
            Styles.textAlignCenter,
            Styles.underLine,
            Styles.marginTop8,
          ]}
          onPress={() => _openURL('https://finvesto.in')}>
          Finvesto.in
        </Text> */}
      </ScrollView>
    </SafeAreaView>
  );
}
