/*
 *   File : tab-header.js
 *   Author URI : https://evoqins.com
 *   Description : tab header component
 *   Integrations : null
 *   Version : v1.1
 */

import React from "react";
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from "@react-navigation/native";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";

export default function TabHeader(props) {

    // navigation declarations
    const navigation = useNavigation();

    // handling navigation
    const _openDrawer = () => {
        navigation.openDrawer();
    };

    return (
        <View>
            {
                props.type == 1 ? (
                    <View>
                        <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize24]}>
                            {props.title}
                        </Text>
                    </View>
                ) : (
                    <View style={[Styles.rowSpaceCenter, Styles.padding16, Styles.marginTop8]}>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            hitSlop={Styles.hitSlop5}
                            onPress={() => _openDrawer()}>
                            <Icon name='menu'
                                size={CONSTANTS.Width24}
                                color={COLORS.THEME_BLACK} />
                        </TouchableOpacity>

                        <Image source={require("../../../Assets/images/mfnxt-logo.png")}
                            style={[Styles.width100, Styles.height28]}
                            resizeMode='cover' />


                        <View style={[Styles.row, Styles.paddingRight6]}>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => navigation.navigate('notificationList')}
                                hitSlop={Styles.hitSlop5}>
                                <Icon name='notification'
                                    size={CONSTANTS.Width24}
                                    color={COLORS.BLACK_DARK} />

                            </TouchableOpacity>

                            {
                                props.notificationCount > 0 &&
                                <View style={[Styles.borderRadius20, Styles.backgroundColorPrimary, Styles.marginTopMinus8, Styles.heightWidth22, Styles.marginLeft14, Styles.position]}>
                                    <Text style={[Styles.colorWhite, Styles.manropeMedium, Styles.fontSize10, Styles.lineHeight18, Styles.alignSelfCenter, Styles.paddingTop2]}>
                                        {
                                            (props.notificationCount <= 99) ? (props.notificationCount) : '99+'
                                        }

                                    </Text>
                                </View>
                            }
                        </View>
                    </View>
                )
            }
        </View>
    );
};