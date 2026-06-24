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
            About MFnxt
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
         MFnxt is a digital platform focused on index fund investing. It provides access to index fund baskets across different categories, enabling investors to explore investment options based on their financial goals, investment horizon, and risk preferences.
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
Investors can invest through SIP or lump sum mode and manage their investments digitally through a simple and convenient experience.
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
            Index Fund Baskets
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
            SIP & Lump Sum Investment Options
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
            Category-Based Investment Options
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
            Goal-Oriented Investing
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
            100% Index Fund Focused Platform
          </Text>
        </View>

        <View style={[Styles.column, Styles.paddingTop16, Styles.marginBottom32]}>
          <Text
            style={[
              Styles.fontSize14,
              Styles.manropeSemiBold,
              Styles.lineHeight20,
              Styles.colorRaisinBlack,
            ]}>
            Disclaimer
          </Text>
          <Text
            style={[
              Styles.fontSize14,
              Styles.manropeRegular,
              Styles.lineHeight24,
              Styles.colorOuterSpace,
              Styles.paddingTop8,
            ]}>
            Mutual fund investments are subject to market risks. Please read all scheme-related documents carefully before investing. Past performance may or may not be sustained in the future.
          </Text>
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
