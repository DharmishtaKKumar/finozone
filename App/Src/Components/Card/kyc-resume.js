/*
 *   File : kyc-resume.js
 *   Author URI : https://evoqins.com
 *   Description : kyc resume card component
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, Easing, TouchableOpacity } from 'react-native';
import { useNavigation } from "@react-navigation/native";

//manual imports
import { CONSTANTS, Styles } from '../../../Theme';
import { Store } from '../../../Store';

// Hoisted out of render so the asset reference is stable across re-renders
// — previously the carousel re-rendering Home was re-resolving this require()
// and causing the icon to flicker.
const KYC_RESUME_IMG = require("../../../Assets/images/kyc-resume.png");

function KYCResume() {

    let SIGNUP_PROGRESS_DATA = Store.getState().Reducer.SIGNUP_PROGRESS;
    let progress = Store.getState().Reducer.USER_DATA;

    // navigation declaration
    const navigation = useNavigation();

    // Slow up/down float on the icon. Native-driver so it doesn't stutter
    // when the parent Carousel re-renders, and it doubles as motion that
    // draws the eye toward the CTA.
    const floatY = useRef(new Animated.Value(0)).current;
    useEffect(() => {
        const loop = Animated.loop(
            Animated.sequence([
                Animated.timing(floatY, { toValue: -6, duration: 1200, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
                Animated.timing(floatY, { toValue: 0,  duration: 1200, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
            ])
        );
        loop.start();
        return () => loop.stop();
    }, [floatY]);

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

    const isNomineeUpdate = progress.signup_progress_status == 'NOMINEE_UPDATE';

    // Compact horizontal layout: icon left, copy + CTA right.
    // Reduced vertical bulk (was ~400pt, now ~120pt) so the card grabs
    // attention without dominating the home screen, and the CTA stays
    // above the fold even on smaller devices.
    return (
        <View style={[Styles.backgroundColorPastleYellow, Styles.borderRadius16, Styles.padding16, Styles.row, Styles.alignItemsCenter]}>
            <Animated.Image source={KYC_RESUME_IMG}
                style={[Styles.Width60, Styles.height72, Styles.marginRight16, { transform: [{ translateY: floatY }] }]}
                resizeMode='contain' />

            <View style={[Styles.flexOne]}>
                <Text style={[Styles.fontSize16, Styles.lineHeight22, Styles.manropeSemiBold, Styles.colorBlackTheme]}>
                    {isNomineeUpdate ? 'Authorization Pending' : 'Complete your KYC'}
                </Text>
                <Text style={[Styles.fontSize12, Styles.lineHeight18, Styles.manropeMedium, Styles.colorBlackishLight, Styles.marginTop4]}>
                    {isNomineeUpdate
                        ? 'Waiting for nominee approval.'
                        : 'A few quick steps to start investing.'}
                </Text>

                {!isNomineeUpdate && (
                    <TouchableOpacity
                        style={[Styles.backgroundColorPrimary, Styles.marginTop12, Styles.paddingHorizontal20, Styles.paddingVertical10, Styles.alignSelfFlexStart, Styles.borderRadius8]}
                        activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _resumeKYC()}>
                        <Text style={[Styles.fontSize14, Styles.manropeBold, Styles.lineHeight20, Styles.colorWhite]}>
                            Finish set-up
                        </Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

// React.memo skips re-renders when props don't change — KYCResume takes no
// props, so it now stays mounted across Carousel auto-scrolls instead of
// re-rendering (and re-flickering the icon) every 2 seconds.
export default React.memo(KYCResume);