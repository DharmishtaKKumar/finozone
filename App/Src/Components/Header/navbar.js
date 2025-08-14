/*
 *   File : navbar.js
 *   Author URI : https://evoqins.com
 *   Description : navbar component
 *   Integrations : null
 *   Version : v1.1
 */

import React from "react";
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from "@react-navigation/native";

//manual import
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Store } from "../../../Store";

export default function CustomNavBar(props) {

    const SIGNUP_PROGRESS_DATA = Store.getState().Reducer.SIGNUP_PROGRESS;

    // navigation declarations
    const navigation = useNavigation();

    // handing go back
    const _goBack = () => {
        if (props.navigationEnabled == true) {
            // if (SIGNUP_PROGRESS_DATA.status == 'NOMINEE_ADDED') {
            //     navigation.navigate('home');
            // } else {
                //navigation.goBack();
            // }
            // console.log("props.onPress", props?.isPreventBack)
            // if (props?.isPreventBack) {
            //     props.onPress();
            // } else {
            //     console.log("props.onPress ::", props.onPress())
                
            // }
            navigation.goBack();
        }
    }
    
    return (
        <View style={[Styles.rowSpaceCenter, Styles.backgroundColorWhite, Styles.paddingVertical16]}>
            <View style={[Styles.row, Styles.alignItemsCenter]}>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.marginRight20]}
                    hitSlop={Styles.hitSlop5}
                    onPress={() => _goBack()}>
                    <Icon name='arrow-left'
                        size={16}
                        color={COLORS.THEME_BLACK} />
                </TouchableOpacity>

                {
                    props.title != null &&
                    <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize24, Styles.lineHeight30]}>
                        {props.title}
                    </Text>
                }

            </View>
            <View>
                {
                    props.rightIcon != null &&
                    <Icon name={props.rightIcon}
                        size={16}
                        color={COLORS.THEME_BLACK} />
                }
            </View>
        </View>
    )
}