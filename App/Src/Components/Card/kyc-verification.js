/*
 *   File : kyc-verification.js
 *   Author URI : https://evoqins.com
 *   Description : kyc verification card component
 *   Integrations : null
 *   Version : v1.1
 */

import React from 'react';
import { View, Text, Image } from 'react-native';

//manual imports 
import { Styles } from '../../../Theme';

export default function KycVerification(props) {
    return (
        <View style={[Styles.backgroundColorWhite, Styles.borderRadius16]}>
            <View style={[Styles.alignSelfFlexEnd, Styles.position]}>
                <Image source={require("../../../Assets/images/kyc-verification-bubble.png")}
                    style={[Styles.Width80, Styles.height76, Styles.alignSelfFlexEnd, Styles.position, Styles.borderTopRightRadius16]} />
            </View>
            <View style={[Styles.paddingTop12, Styles.alignItemsCenter]}>
                <Image source={require("../../../Assets/images/kyc-verification.png")}
                    style={[Styles.Width80, Styles.height72, Styles.paddingTop4]}
                    resizeMode='contain' />
                <View style={[Styles.paddingHorizontal38]}>
                    <Text style={[Styles.fontSize18, Styles.lineHeight26, Styles.manropeSemiBold, Styles.colorRaisinBlack, Styles.textAlignCenter]}>
                        Your KYC has been submitted to KRA
                    </Text>
                </View>

            </View>
            <View style={[Styles.paddingTop8, Styles.paddingHorizontal18, Styles.paddingBottom16]}>
                <Text style={[Styles.fontSize14, Styles.manropeMedium, Styles.lineHeight22, Styles.colorRaisinBlack, Styles.textAlignCenter]}>
                    Your KYC application has been successfully submitted to the KRA. Once it has been approved, we will notify you.
                </Text>
            </View>
        </View>
    );
};