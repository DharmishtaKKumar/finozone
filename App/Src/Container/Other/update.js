/*
 *   File : update.js
 *   Author URI : https://evoqins.com
 *   Description : update screen 
 *   Integrations : Nil
 *   Version : v1.1
 */

import React, { useEffect } from "react";
import { View, Text, Image, Linking, BackHandler } from "react-native";
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";

// manual imports
import { Styles, CONSTANTS } from "../../../Theme";
import { PrimaryButton } from "../../Components/Button";

export default function Update(props) {
    
    // navigation declaration
    const navigation = useNavigation();

    //handling physical back button
    useEffect(() => {
        const backAction = () => {
            if (!navigation.isFocused() && (props.route.params.currentVersion >= props.route.params.newVersion)) {
                // console.log('current>new')
                return false;
            }
            if (navigation.isFocused() && (props.route.params.currentVersion < props.route.params.newVersion)) {
                // console.log('new>current')
                return true;
            }
            // console.log("new version is available");
        };

        const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);
        return () => backHandler.removeEventListener("hardwareBackPress", backAction);
    }, [navigation]);

    // open url
    async function _openUrl() {
        let android_url = 'https://play.google.com/store/apps/details?id=com.mfnxt&hl=en';
        let ios_url = 'https://finvesto.in/';
        let url = Platform.OS == 'ios' ? ios_url : android_url;

        const supported = await Linking.canOpenURL(url);
        await Linking.openURL(url);
        if (supported) {
            await Linking.openURL(url);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.alignItemsCenter]}
            forceInset={CONSTANTS.forceInset}>

            {/* image */}
            <View style={[Styles.paddingTop56]}>
                <Image style={[Styles.width156, Styles.height194, Styles.marginTop56]}
                    resizeMode={'center'}
                    source={require('../../../Assets/images/update.png')} />
            </View>

            {/* title and description */}
            <View style={[Styles.paddingTop16]}>
                <Text style={[Styles.manropeSemiBold, Styles.fontSize18, Styles.lineHeight24, Styles.colorBlackTheme, Styles.textAlignCenter]}>
                    We're better than ever
                </Text>

                <View style={[Styles.paddingHorizontal32, Styles.paddingTop8]}>
                    <Text style={[Styles.manropeRegular, Styles.fontSize16, Styles.lineHeight24, Styles.colorRaisinBlack, Styles.textAlignCenter]}
                        numberOfLines={2}>
                        The new version of the application is now available in play store. Update now.
                    </Text>
                </View>
            </View>

            {/* update button */}
            <View style={[Styles.flexOne, Styles.Width238, Styles.paddingHorizontal16, Styles.paddingTop10, Styles.paddingTop32]}>
                <PrimaryButton label={'Update now'}
                    onPress={() => _openUrl()} />
            </View>
        </SafeAreaView>
    )
}
