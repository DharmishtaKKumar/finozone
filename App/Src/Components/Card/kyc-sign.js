/*
 *   File : kyc-sign.js
 *   Author URI : https://evoqins.com
 *   Description : kyc Esign card component
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState } from 'react';
import { View, Text, Image } from 'react-native';
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

//manual imports 
import { Styles } from '../../../Theme';
import { PrimaryButton } from '../Button';
import { Store } from '../../../Store';
import { Service } from '../../../Service';
import { ToastView } from "../../Components/Toast";

export default function KYCEsign(props) {

    // navigation declaration
    const navigation = useNavigation();

    //useState declaration
    const [loading, setLoading] = useState(false);;

    // API - api to get the e-sign url
    async function _getEsign() {

        let get = true;
        let api = 'kyc/create-esign';
        let params = null;

        try {
            setLoading(true);
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                setLoading(false);
                navigation.navigate('webview', {
                    url: response.data.redirect_url,
                    title: 'Create E-Sign',
                    type: 4,
                });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            };
            setLoading(false);
        } catch (error) {
            // console.log('error', err);
            setLoading(false);
        };
    };

    return (
        <View style={[Styles.backgroundColorLightCream, Styles.borderRadius16]}>
            <View style={[Styles.alignSelfFlexEnd, Styles.position]}>
                <Image source={require("../../../Assets/images/e-sign-bubble.png")}
                    style={[Styles.width94, Styles.height72, Styles.alignSelfFlexEnd, Styles.position, Styles.borderTopRightRadius16]} />
            </View>
            <View style={[Styles.paddingTop12, Styles.alignItemsCenter]}>
                <Image source={require("../../../Assets/images/e-sign.png")}
                    style={[Styles.Width80, Styles.height72, Styles.paddingTop4]}
                    resizeMode='contain' />
                <View style={[Styles.paddingHorizontal38]}>
                    <Text style={[Styles.fontSize18, Styles.lineHeight26, Styles.manropeSemiBold, Styles.colorRaisinBlack, Styles.textAlignCenter]}>
                        E-sign required
                    </Text>
                </View>

            </View>
            <View style={[Styles.paddingTop8, Styles.paddingHorizontal18, Styles.paddingBottom16]}>
                <Text style={[Styles.fontSize14, Styles.manropeMedium, Styles.lineHeight22, Styles.colorRaisinBlack, Styles.textAlignCenter]}>
                    E-sign to complete your final KYC application submission. Please click the button and do the E-sign
                </Text>
            </View>

            <View style={[Styles.paddingHorizontal106, Styles.paddingBottom16]}>
                <PrimaryButton loading={loading}
                    type={2}
                    onPress={_getEsign}
                    label={'E-sign'} />
            </View>
            <ToastView />
        </View>
    );
};