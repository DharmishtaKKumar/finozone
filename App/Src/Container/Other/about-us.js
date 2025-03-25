/*
 *   File : about-us.js
 *   Author URI : https://evoqins.com
 *   Description : about-us screen
 *   Integrations : null
 *   Version : v1.1
 */
import React from "react";
import { View, Text, TouchableOpacity, Linking, Image, ImageBackground, ScrollView } from 'react-native';

// manual imports
import { Styles, CONSTANTS } from "../../../Theme";
import { CustomNavBar } from "../../Components/Header";
import { SafeAreaView } from "react-native-safe-area-context";

    //handling terms and condition
    const _openURL = async (url) => {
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
            <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite, Styles.paddingHorizontal16]}
                        forceInset={CONSTANTS.forceInset}>

            {/* custom navbar */}
            <CustomNavBar navigationEnabled={true}
                title={'About'} />

            <ScrollView
                style={[Styles.flexOne]}
                showsVerticalScrollIndicator={false}
                scrollEnabled={true}
                bounces={false}
                overScrollMode={'never'}>

                <ImageBackground source={require('../../../Assets/images/about_banner.png')}
                    style={[Styles.height172, Styles.borderRadius16]}>
                    {/* <View style={[Styles.alignItemsCenter, Styles.paddingTop50]}>
                        <Image source={require('../../../Assets/images/finvestoLogo.png')}
                            style={[Styles.width156]}
                            resizeMode="contain" />
                    </View> */}
                </ImageBackground>

                <View style={[Styles.paddingTop16, Styles.width225]}>
                    <Text style={[Styles.fontSize24, Styles.manropeSemiBold, Styles.lineHeight32, Styles.colorRaisinBlack]}>
                        Helping you to invest everyday
                    </Text>
                </View>

                <View style={[Styles.paddingTop16]}>
                    <Text style={[Styles.fontSize16, Styles.manropeRegular, Styles.lineHeight24, Styles.colorRaisinBlack]}>
                        The MFnxt app provides goal-based investment, SIP or Lumpsum investment amount recommendation, portfolio rebalancing, and e-KYC to smoothen the clients' investment journey. In addition, it provides features for individual investors to explore various mutual fund schemes based on their life goals and perform direct investments.
                    </Text>
                </View>

                <View style={[Styles.column, Styles.paddingTop24cd ]}>
                    <Text style={[Styles.fontSize14, Styles.manropeRegular, Styles.lineHeight24, Styles.colorGunSmokeGrey,]}>
                        Send your feedbacks at
                    </Text>

                    <View>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => Linking.openURL('mailto:mfnxt.com@gmail.com')} >
                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.manropeRegular, Styles.colorPrimary]}>
                                mfnxt.com@gmail.com
                            </Text>
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => Linking.openURL(`tel:{+91 9844 9969 61}`)}
                        style={[Styles.marginBottom32]}>
                        <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.manropeRegular, Styles.colorPrimary]}>
                            +91 9844 9969 61
                        </Text>
                    </TouchableOpacity>
                </View>

                <View style={[Styles.rowCenter, Styles.center]}>
                    <Text style={[Styles.manropeRegular, Styles.fontSize10, Styles.lineHeight12, Styles.colorBlackTheme]}>
                        Powered By
                    </Text>
                    <Image source={require("../../../Assets/images/finvesto-logo.png")}
                        style={[Styles.width104, Styles.height24, Styles.marginLeft16]}
                        resizeMode='contain' />
                </View>
                <Text style={[Styles.manropeRegular, Styles.fontSize10, Styles.lineHeight12, Styles.colorVividBlue, Styles.textAlignCenter, Styles.underLine, Styles.marginTop8]}
                    onPress={() => _openURL('https://finvesto.in')}>
                    Finvesto.in
                </Text>
            </ScrollView>
        </SafeAreaView>
    )
};