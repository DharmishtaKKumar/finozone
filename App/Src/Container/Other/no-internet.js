/*
 *   File : no-internet.js
 *   Author URI : https://evoqins.com
 *   Description : no internet screen
 *   Integrations : @react-native-community/netinfo
 *   Version : v1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";
import NetInfo from "@react-native-community/netinfo";

// manual imports
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Store } from "../../../Store";

export default function NoInternet(props) {

    // navigation declaration
    const navigation = useNavigation();

    // useState variables
    const [loading, setLoading] = useState(false);
    const [isNetworkAvailable, setIsNetworkAvailable] = useState(null);
    const [isCheckAvailability, setIsCheckAvailability] = useState(false);

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener(state => {
            if (state.isConnected) {
                setIsNetworkAvailable(state.isConnected);
            }
        });
        return () => unsubscribe();
    }, [isCheckAvailability]);

    useEffect(() => {
        if (isNetworkAvailable == true) {
            if (Store.getState().Reducer.REFRESH_TOKEN != null) {
                navigation.push('unlock', {
                    isLoggedIn: true,
                    token: Store.getState().Reducer.REFRESH_TOKEN,
                    from: 'noInternet'
                });
            } else {
                navigation.navigate('home');
            }
        }
    }, [isNetworkAvailable]);

    // prevent back button 
    useEffect(() =>
        navigation.addListener('beforeRemove', (e) => {
            if (isNetworkAvailable == true) {
                // If we don't have unsaved changes, then we don't need to do anything
                return;
            }

            e.preventDefault();
        }), []
    );

    function _tryAgain() {
        setLoading(true);
        setIsCheckAvailability(!isCheckAvailability);
        setTimeout(() => {
            setLoading(false);
        }, 500);
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.center, Styles.backgroundColorAliceBlue]}
            forceInset={CONSTANTS.forceInset}>

            <View style={[Styles.center]}>

                {/* content  */}
                <Image style={[Styles.Width191, Styles.height178]}
                    resizeMode={"contain"}
                    source={require("../../../Assets/images/no-internet.png")} />

                {/* title */}
                <View style={[Styles.paddingTop16]}>
                    <Text style={[Styles.semiBold, Styles.fontSize18, Styles.lineHeight24, Styles.colorRaisinBlack, Styles.textAlignCenter]}
                        numberOfLines={1}>
                        No internet connection
                    </Text>
                </View>

                {/* message */}
                <View style={[Styles.paddingHorizontal92, Styles.paddingTop8]}>
                    <Text style={[Styles.fontSize14, Styles.lineHeight20, Styles.manropeRegular, Styles.colorBlackTheme, Styles.textAlignCenter]}
                        numberOfLines={2}>
                        Check your connection or try again later
                    </Text>
                </View>

                <View style={[Styles.paddingTop24]}>
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        disabled={loading}
                        onPress={() => { _tryAgain() }}
                        style={[Styles.borderRadius16, Styles.width222, Styles.center, Styles.paddingHorizontal68, Styles.backgroundColorPrimary, Styles.height56]}>
                        {
                            loading ?
                                <View style={[Styles.height24]}>
                                    <ActivityIndicator color={COLORS.WHITE} size={'small'} />
                                </View>
                                :
                                <Text style={[Styles.semiBold, Styles.fontSize16, Styles.lineHeight24, Styles.colorWhite, Styles.textAlignCenter]}>
                                    Try again
                                </Text>
                        }
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    )
}
