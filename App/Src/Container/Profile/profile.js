/*
 *   File : profile.js
 *   Author URI : https://evoqins.com
 *   Description : profile screen
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, Image, ActivityIndicator, ImageBackground } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

// manual imports
import { CONSTANTS, Styles, COLORS } from "../../../Theme";
import { CustomNavBar } from "../../Components/Header";
import { Store } from "../../../Store";
import { _getProfile } from "../../../Helper";
import DeviceInfo from "react-native-device-info";

export default function Profile() {

    // navigation declaration
    const navigation = useNavigation();

    // useState variables
    const [apiLoading, setApiLoading] = useState(true);
    const [userData, setUserData] = useState(Store.getState().Reducer.USER_DATA);

    useEffect(() => {
        // Refetch on every screen focus so newly-exposed backend fields surface
        // without a logout (e.g. bank.mandates).
        const unsubscribe = navigation.addListener('focus', () => {
            _getUserData();
        });
        return unsubscribe;
    }, [navigation]);
    
    console.log('profile data :', userData);

    // API - always refetch so newly-exposed backend fields land without a logout.
    // Profile payload is small + low-traffic.
    const _getUserData = async () => {
        await _getProfile();
        setUserData(Store.getState().Reducer.USER_DATA);
        setApiLoading(false);
    };

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]} edges= {CONSTANTS.edges}>

            {/* navigation bar */}
            <View style={[Styles.paddingHorizontal16]}>
                <CustomNavBar navigationEnabled={true}
                    title={'Profile'} />
            </View>

            {
                apiLoading == true ? (
                    <View style={[Styles.flexOne, Styles.center]}>
                        <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                    </View>
                ) : (
                    <View style={[Styles.paddingHorizontal16, Styles.flexOne]}>

                        {/* profile details */}
                        {/* <View style={[Styles.paddingTop16, Styles.backgroundColorWhite, Styles.borderRadius16, Styles.paddingHorizontal16, Styles.paddingBottom16]}> */}
                        <ImageBackground source={require('../../../Assets/images/profilebg.png')}
                            defaultSource={require('../../../Assets/images/profilebg.png')}
                            style={[Styles.padding16, Styles.borderWidth1, Styles.borderColorGreyishWhite, Styles.borderRadius16]}
                            imageStyle={[Styles.flexOne, Styles.borderRadius16]}>

                            <View style={[Styles.row, Styles.marginRight32]} >
                                <Image source={require("../../../Assets/images/profile.png")}
                                    style={[Styles.height48, Styles.Width48]} />

                                <Text style={[Styles.paddingLeft8, Styles.paddingTop10, Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize18, Styles.lineHeight22]}>
                                    {userData.name}
                                </Text>
                            </View>

                            <View style={[Styles.paddingTop16, Styles.spaceBetween, Styles.row]}>
                                <View style={[Styles.column]}>
                                    <Text style={[Styles.colorSecondaryGrey, Styles.fontSize14, Styles.manropeMedium, Styles.lineHeight22]}>
                                        Date of birth
                                    </Text>
                                    <Text style={[Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight22, Styles.manropeBold]}>
                                        {userData.dob != null ? userData.dob : '-'}
                                    </Text>
                                </View>

                                {/* <View style={[Styles.column]}>
                                    <Text style={[Styles.colorSecondaryGrey, Styles.fontSize14, Styles.manropeMedium, Styles.lineHeight22]}>
                                        Gender
                                    </Text>
                                    <Text style={[Styles.colorBlackTheme, Styles.fontSize14, Styles.alignItemsCenter, Styles.lineHeight22, Styles.manropeBold]}>
                                        {userData.gender != null ? userData.gender : '-'}
                                    </Text>
                                </View> */}
                                {/* <View style={[Styles.column]}>
                                    <Text style={[Styles.colorSecondaryGrey, Styles.fontSize14, Styles.manropeMedium, Styles.lineHeight22]}>
                                        Marital status
                                    </Text>
                                    <Text style={[Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight22, Styles.manropeBold]}>
                                        {userData.marital_status != null ? userData.marital_status : '-'}
                                    </Text>
                                </View> */}
                            </View>
                        </ImageBackground>
                        {/* </View> */}

                        {/* contact details */}
                        <View style={[Styles.paddingTop24, Styles.paddingBottom8]}>
                            <Text style={[Styles.fontSize18, Styles.lineHeight24, Styles.manropeBold, Styles.colorBlackTheme]}>
                                Contact details
                            </Text>
                        </View>


                        <View style={[Styles.paddingTop16, Styles.paddingBottom16, Styles.borderWidth1, Styles.borderColorGreyishWhite, Styles.backgroundColorWhite, Styles.borderRadius16]}>

                            <View style={[Styles.row, Styles.paddingLeft16]}>
                                <Icon name='phone'
                                    style={[Styles.paddingTop4]}
                                    size={CONSTANTS.Width24}
                                    color={COLORS.PRIMARY_COLOR} />
                                <View style={[Styles.alignContentStart, Styles.paddingLeft8]}>
                                    <Text style={[Styles.fontSize14, Styles.paddingLeft8, Styles.manropeMedium, Styles.lineHeight22, Styles.colorSecondaryGrey]}>
                                        Phone number
                                    </Text>

                                    <Text style={[Styles.fontSize14, Styles.manropeBold, Styles.lineHeight22, Styles.colorBlackTheme, Styles.paddingLeft4]}>
                                        {userData.phone.country_code != null ? userData.phone.country_code : '-'} {userData.phone.number != null ? userData.phone.number : '-'}
                                    </Text>
                                </View>
                            </View>



                            <View style={[Styles.row, Styles.paddingLeft18, Styles.paddingTop16]}>
                                <Icon name='email'
                                    size={CONSTANTS.Width24}
                                    color={COLORS.PRIMARY_COLOR} />
                                <View style={[Styles.alignContentStart, Styles.paddingLeft12]}>
                                    <Text style={[Styles.fontSize14, Styles.manropeMedium, Styles.lineHeight22, Styles.colorSecondaryGrey]}>
                                        Email
                                    </Text>
                                    <Text style={[Styles.fontSize14, Styles.manropeBold, Styles.lineHeight22, Styles.colorBlackTheme]}>
                                        {userData.email != null ? userData.email : '-'}
                                    </Text>
                                </View>
                            </View>
                        </View>

                        {/* footer — app version pinned to the bottom (M9) */}
                        <View style={{ marginTop: 'auto', paddingVertical: 24, alignItems: 'center' }}>
                            {userData.joined_at ? (
                                <Text style={[Styles.colorSecondaryGrey, { fontSize: 12, fontStyle: 'italic', textAlign: 'center' }]}>
                                    Member since {userData.joined_at}
                                </Text>
                            ) : null}
                            <Text style={[Styles.colorSecondaryGrey, { fontSize: 12, fontStyle: 'italic', textAlign: 'center', marginTop: 4 }]}>
                                MFnxt v{DeviceInfo.getVersion()} ({DeviceInfo.getBuildNumber()})
                            </Text>
                        </View>
                    </View>
                )
            }
        </SafeAreaView>
    );
}