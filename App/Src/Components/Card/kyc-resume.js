/*
 *   File : kyc-resume.js
 *   Author URI : https://evoqins.com
 *   Description : kyc resume card component
 *   Integrations : null
 *   Version : v1.1
 */

import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from "@react-navigation/native";

//manual imports 
import { CONSTANTS, Styles } from '../../../Theme';
import { Store } from '../../../Store';

export default function KYCResume() {

    let SIGNUP_PROGRESS_DATA = Store.getState().Reducer.SIGNUP_PROGRESS;
    let progress = Store.getState().Reducer.USER_DATA;

    // navigation declaration
    const navigation = useNavigation();

    // handling primary button
    const _resumeKYC = () => {
        console.log('SIGNUP_PROGRESS_DATA:::', SIGNUP_PROGRESS_DATA);
        // if (SIGNUP_PROGRESS_DATA.status == 'NOMINEE_ADDED') {
        //     navigation.navigate('documents');
        // } else {
        //     navigation.navigate('personalDetail');
        // }
        navigation.navigate('personalDetail');
    }

    return (
        <View style={[Styles.backgroundColorLavender, Styles.borderRadius16, Styles.padding16]}>
            <View style={[Styles.alignSelfFlexEnd, Styles.position]}>
                <Image source={require("../../../Assets/images/kyc-resume-bubble.png")}
                    style={[Styles.width94, Styles.height72, Styles.borderTopRightRadius16]} />
            </View>
            <View style={[Styles.alignItemsCenter, Styles.marginBottom8]}>
                <Image source={require("../../../Assets/images/kyc-resume.png")}
                    style={[Styles.Width60, Styles.height72, Styles.marginBottom20]}
                    resizeMode='contain' />

                <Text style={[Styles.fontSize18, Styles.lineHeight26, Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.textAlignCenter]}>
                   {progress.signup_progress_status == 'NOMINEE_UPDATE' ?  'Authorization Pending' : 'Complete your KYC'}
                </Text>
            </View>

            <View style={[Styles.marginBottom38]}>
                <Text style={[Styles.fontSize14, Styles.manropeMedium, Styles.lineHeight22, Styles.colorBlackTheme, Styles.textAlignCenter]}>
                   {
                //    progress.signup_progress_status == 'NOMINEE_UPDATE' ? 'NSE has sent an email to your email id for nominee authentication. Please approve it and wait for some time.' : 
                   'You almost there. Complete your KYC to start investing.'
                   }
                </Text>
            </View>

            {/* <View style={[Styles.paddingBottom16]}>
                <PrimaryButton label={'Finish set-up'}
                    onPress={() => _resumeKYC()} />
            </View> */}

            {
                (progress.signup_progress_status != 'NOMINEE_UPDATE') &&
                    <TouchableOpacity style={[Styles.backgroundColorPrimary, Styles.marginTop16, Styles.paddingHorizontal32, Styles.paddingVertical16, Styles.alignSelfCenter, Styles.borderRadius16]}
                        activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _resumeKYC()}>
                        <Text style={[Styles.fontSize16, Styles.manropeBold, Styles.lineHeight24, Styles.colorWhite]}>
                            Finish set-up
                        </Text>
                    </TouchableOpacity>
            }
        </View>
    );
};