/*
 *   File : drawer-content.js
 *   Author URI : https://evoqins.com
 *   Description : custom drawer screen
 *   Integrations : react-native-encrypted-storage, @react-native-community/netinfo
 *   Version : v1.1
 */

import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, Linking, Image, Platform } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import EncryptedStorage from 'react-native-encrypted-storage';
import Config from 'react-native-config';
import Toast from 'react-native-toast-message';
import NetInfo from "@react-native-community/netinfo";
import VersionInfo from 'react-native-version-info';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../Theme";
import { Store } from "../../Store";
import { Service } from "../../Service";

export default function DrawerContent({ navigation }) {

    useEffect(() => {
        _checkForUpdate();
        _handleUnlock();
    }, []);

    // handling unlock by watching internet connection
    const _handleUnlock = async () => {
        let net_info = await NetInfo.fetch();
        if (Store.getState().Reducer.REFRESH_TOKEN != null) {

            if (net_info.isConnected == true) {
                setTimeout(() => {
                    navigation.navigate('unlock', {
                        isLoggedIn: true,
                        token: Store.getState().Reducer.REFRESH_TOKEN
                    });
                }, 100)
            }
        }
    }

    // handling closing the drawer
    const _goBack = () => {
        navigation.closeDrawer();
    }

    // handling logout
    const _logout = async () => {
        console.log('logout');

        await EncryptedStorage.clear();
        Store.dispatch({ type: 'RESET' });
        await EncryptedStorage.setItem('@NEW_USER', 'true'); // resetting back to introduction screen status
        navigation.navigate('home');
    }

    // handling navigation
    const _navigateToScreen = (screen) => {
        navigation.closeDrawer();
        if (screen == 'about-us' && Store.getState().Reducer.USER_TOKEN == null) {
            navigation.navigate('about-us');
        } else if (Store.getState().Reducer.USER_TOKEN == null) {
            navigation.navigate('signIn');
        } else if (screen == null && Store.getState().Reducer.USER_TOKEN != null) {
            _logout();
        } else if (screen == 'orders') {
            navigation.navigate('orders', { fund_tab: false });
        } else if (screen != null) {
            navigation.navigate(screen);
        }
    }

    //handling terms and condition
    const _openURL = async (url) => {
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


    // drawerItem component
    const DrawerItem = (props) => {
        return (
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => _navigateToScreen(props.screen)}
                style={[Styles.rowSpaceCenter, Styles.paddingHorizontal16, Styles.marginBottom32]}>
                <View style={[Styles.rowCenter]}>
                    <Icon name={props.icon}
                        size={CONSTANTS.Width24}
                        color={COLORS.THEME_BLACK}
                        style={props.style} />

                    <View style={[Styles.marginLeft8]}>
                        <Text style={[Styles.manropeMedium, Styles.colorBlackTheme, Styles.fontSize16, Styles.lineHeight22]}>
                            {props.label}
                        </Text>
                    </View>
                </View>
                {
                    props.label == 'Logout' ?
                        null
                        :
                        <Icon name={'chevron-right'}
                            size={CONSTANTS.Width20}
                            color={COLORS.THEME_BLACK} />

                }

            </TouchableOpacity>
        )
    }

    // API - Get latest versions
    async function _checkForUpdate() {
        let get = true;
        let api = 'general/latest-version';
        let params = null;

        try {
            let response = await Service(get, api, params);
            console.log(api,'response -->', response, Config.ANDROID_RELEASE_VERSION)
            if (response.status_code == 200) {
                let current_version = (Platform.OS === 'ios') ? Config.IOS_RELEASE_VERSION : Config.ANDROID_RELEASE_VERSION;
                let new_version = (Platform.OS === 'ios') ? response.data.ios : response.data.android;
                if (new_version != null && (parseInt(new_version) > parseInt(current_version))) {
                    navigation.navigate('update', {
                        currentVersion: current_version,
                        newVersion: new_version
                    });
                };
            };
        } catch (err) {
            console.log('err', err);
        };
    };

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}>

            <View style={[Styles.flexOne, Styles.borderTopRightRadius16, Styles.borderBottomRightRadius16, Styles.padding16]}>
                <TouchableOpacity hitSlop={Styles.hitSlop5}
                    activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => _goBack()}
                    style={[Styles.marginTop20]}>
                    <Icon name='arrow-left'
                        size={CONSTANTS.Width16}
                        color={COLORS.THEME_BLACK} />
                </TouchableOpacity>

                <View style={[Styles.spaceBetween, Styles.flexGrowOne]}>
                    <View style={[Styles.marginTop28]}>

                        {/* profile */}
                        <DrawerItem label={'Profile'}
                            screen={'profile'}
                            icon={'person'} />

                        {/* orders */}
                        <DrawerItem label={'Orders'}
                            screen={'orders'}
                            icon={'list'} />

                        {/* SIP's */}
                        <DrawerItem label={'Manage SIPs'}
                            screen={'sip'}
                            icon={'manage-sip'} />

                        {/* reports */}
                        <DrawerItem label={'Reports'}
                            screen={'reports'}
                            icon={'report-book'} />

                        {/* account settings */}
                        <DrawerItem label={'Account settings'}
                            screen={'settings'}
                            icon={'account-settings'} />

                        {/* bank accounts */}
                        <DrawerItem label={'Bank accounts'}
                            screen={'bankAccounts'}
                            icon={'bank'} />

                        {/* {About Us} */}
                        <DrawerItem label={'About'}
                            screen={'about-us'}
                            icon={'note'}
                            style={[Styles.transForm180]} />

                        {/* {Logout} */}
                        {
                            (Store.getState().Reducer.USER_TOKEN != null) &&
                            <DrawerItem label={'Logout'}
                                screen={null}
                                icon={'login'} />
                        }

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            hitSlop={Styles.hitSlop5}
                            style={[Styles.marginLeft16]}
                            onPress={() => _openURL('https://mfnxt.com/terms-and-conditions.php')}>
                            <Text style={[Styles.manropeRegular, Styles.colorPrimary, Styles.fontSize12, Styles.lineHeight18, Styles.underLine]}>
                                Terms & Conditions
                            </Text>
                            <View style={[Styles.row, Styles.marginBottom10]}>
                            <Text style={[Styles.medium, Styles.fontSize12, Styles.lineHeight18, Styles.colorPrimary]}>
                                {/* Version - {VersionInfo.appVersion} */}
                                Version - {Platform.OS == 'ios' ? Config.APP_VERSION_IOS : Config.APP_VERSION_ANDROID}
                            </Text>
                        </View>
                        </TouchableOpacity>


                    </View>
                    {/* app version */}
                    <View style={[Styles.marginBottom24]}>
                        {/* <View style={[Styles.row, Styles.marginBottom10]}>
                            <Text style={[Styles.medium, Styles.fontSize12, Styles.lineHeight18, Styles.colorPrimary]}>
                                Version - {VersionInfo.appVersion}
                            </Text>
                        </View> */}
                        {/* <View style={[Styles.rowCenter, Styles.center]}>
                            <Text style={[Styles.manropeRegular, Styles.fontSize10, Styles.lineHeight12, Styles.colorBlackTheme]}>
                                Powered By
                            </Text>
                            <Image source={require("../../Assets/images/finvesto-logo.png")}
                                style={[Styles.width104, Styles.height24, Styles.marginLeft16]}
                                resizeMode='contain' />
                        </View>
                        <Text style={[Styles.manropeRegular, Styles.fontSize10, Styles.lineHeight12, Styles.colorVividBlue,Styles.textAlignCenter,Styles.underLine,Styles.marginTop8]}
                        onPress={() => _openURL('https://finvesto.in')}>
                            Finvesto.in
                        </Text> */}
                    </View>
                </View>
            </View>
        </SafeAreaView>
    )
}   