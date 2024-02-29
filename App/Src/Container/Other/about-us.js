/*
 *   File : about-us.js
 *   Author URI : https://evoqins.com
 *   Description : about-us screen
 *   Integrations : null
 *   Version : v1.1
 */
import React from "react";
import { View, Text, SafeAreaView, TouchableOpacity, Linking, Image, ImageBackground, ScrollView } from 'react-native';

// manual imports
import { Styles, CONSTANTS } from "../../../Theme";
import { CustomNavBar } from "../../Components/Header";

export default function AboutUs() {
    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite, Styles.paddingHorizontal16]}>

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
                        The Finvesto app provides goal-based investment, SIP or Lumpsum investment amount recommendation, portfolio rebalancing, and e-KYC to smoothen the clients' investment journey. In addition, it provides features for individual investors to explore various mutual fund schemes based on their life goals and perform direct investments.
                    </Text>
                </View>

                <View style={[Styles.column, Styles.paddingTop24]}>
                    <Text style={[Styles.fontSize14, Styles.manropeRegular, Styles.lineHeight24, Styles.colorGunSmokeGrey,]}>
                        Send your feedbacks at
                    </Text>

                    <View>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => Linking.openURL('mailto:connect@finozone.in')} >
                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.manropeRegular, Styles.colorPrimary]}>
                                feedbacks@finozone.com
                            </Text>
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => Linking.openURL(`tel:{+91 8891 1154 20}`)}
                        style={[Styles.marginBottom32]}
                    >
                        <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.manropeRegular, Styles.colorPrimary]}>
                            +91 8891 1154 20
                        </Text>
                    </TouchableOpacity>

                </View>

            </ScrollView>
        </SafeAreaView>
    )
};