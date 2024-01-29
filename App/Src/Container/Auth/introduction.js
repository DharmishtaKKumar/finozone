/*
 *   File : introduction.js
 *   Author URI : https://evoqins.com
 *   Description : introduction screen
 *   Integrations : react-native-encrypted-storage, react-native-splash-screen
 *   Version : v1.1
 */

import React, { useEffect, useState } from "react";
import { View, Text, StatusBar, TouchableOpacity, Image, ActivityIndicator } from 'react-native'
import SafeAreaView from 'react-native-safe-area-view';
import EncryptedStorage from 'react-native-encrypted-storage';
import SplashScreen from 'react-native-splash-screen';

//manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { AuthContext } from "../../../Navigator/router";

export default function Introduction() {

    // context decelaration
    const { oldUer } = React.useContext(AuthContext);

    // useState variables
    const [apiLoader, setApiLoader] = useState(false);

    // hide splash screne
    useEffect(() => {
        SplashScreen.hide();
    }, []);

    // handling next button
    const _handleNext = async () => {
        setApiLoader(true);
        await EncryptedStorage.setItem('@NEW_USER', 'true');
        oldUer();
        setApiLoader(false);
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'}
                backgroundColor={COLORS.PRIMARY_COLOR} />
            <View style={[Styles.center, Styles.paddingTop32, Styles.paddingBottom18]}>
                <Image source={require('../../../Assets/images/logo.png')}
                    style={[Styles.width100, Styles.height20]}
                    resizeMode='cover' />
            </View>
            <Image source={require('../../../Assets/images/introduction.png')}
                style={[Styles.width, Styles.height428]} />

            <View style={[Styles.positionAbsoluteBottom, Styles.paddingHorizontal16, Styles.paddingBottom32]}>
                <Text style={[Styles.manropeBold, Styles.fontSize32, Styles.colorSecondary]}>
                    Welcome
                </Text>
                <View style={[Styles.marginTop4, Styles.marginBottom16]}>
                    <Text style={[Styles.manropeRegular, Styles.fontSize18, Styles.lineHeight26, Styles.colorSecondary]}>
                        Secure your future by investing in Mutual Funds and defining personal Goals
                    </Text>
                </View>

                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.heightWidth56, Styles.backgroundColorButton, Styles.borderRadius30, Styles.center]}
                    onPress={() => _handleNext()}>
                    {
                        apiLoader == true ? (
                            <ActivityIndicator color={COLORS.WHITE}
                                size={'small'} />
                        ) : (
                            <Icon name={'arrow-left'}
                                size={CONSTANTS.Width16}
                                color={COLORS.WHITE}
                                style={[Styles.transForm180]} />
                        )
                    }
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    )
}