/*
 *   File : kyc-success.js
 *   Author URI : https://evoqins.com
 *   Description : kyc success card component
 *   Integrations : null
 *   Version : v1.1
 */

import React from 'react';
import { View, Text, Image } from 'react-native';
import { useNavigation } from "@react-navigation/native";

//manual imports 
import { Styles } from '../../../Theme';
import { PrimaryButton } from '../Button';

export default function KYCSuccess(props) {

    // navigation declaration
    const navigation = useNavigation();

    // handling go back
    const _handleInvestment = () => {
        navigation.navigate('life-goals-stack')
    }

    return (
        <View style={[Styles.backgroundColorLightishGreen, Styles.borderRadius16]}>
            <View style={[Styles.alignSelfFlexEnd, Styles.position]}>
                <Image source={require("../../../Assets/images/kyc-approved-bubble.png")}
                    style={[Styles.width94, Styles.height72, Styles.alignSelfFlexEnd, Styles.position, Styles.borderTopRightRadius16]} />
            </View>
            <View style={[Styles.paddingTop12, Styles.alignItemsCenter]}>
                <Image source={require("../../../Assets/images/kyc-approved.png")}
                    style={[Styles.Width80, Styles.height72, Styles.paddingTop4]}
                    resizeMode='contain' />
                <View style={[Styles.paddingHorizontal38]}>
                    <Text style={[Styles.fontSize18, Styles.lineHeight26, Styles.manropeSemiBold, Styles.colorRaisinBlack, Styles.textAlignCenter]}>
                        KYC approved successfully
                    </Text>
                </View>

            </View>
            <View style={[Styles.paddingTop8, Styles.paddingHorizontal18, Styles.paddingBottom16]}>
                <Text style={[Styles.fontSize14, Styles.manropeMedium, Styles.lineHeight22, Styles.colorRaisinBlack, Styles.textAlignCenter]}>
                    Your KYC application has been successfully approved by NSE. You can now start your wealth creation journey.
                </Text>
            </View>

            <View style={[Styles.paddingHorizontal64, Styles.paddingBottom16]}>
                <PrimaryButton label={'Start investment'}
                    onPress={() => _handleInvestment()} />
            </View>
        </View>
    );
};