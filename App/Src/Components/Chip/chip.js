/*
 *   File : chip.js
 *   Author URI : https://evoqins.com
 *   Description : chip component
 *   Integrations : null
 *   Version : v1.1
 */

import React, { memo } from "react";
import { View, Text, TouchableOpacity } from 'react-native';

// manual import
import { CONSTANTS, Styles } from "../../../Theme";

export default memo(Chip);
function Chip(props) {

    //handling pressing of chip
    const _handlePress = () => {
    }
    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            disabled={props.disabled}
            onPress={() => _handlePress()}>
            <View style={[Styles.borderRadius16, Styles.borderWidth1, props.type == 1 ? [Styles.paddingVertical4, Styles.borderColorPrimary, Styles.paddingHorizontal8, Styles.backgroundColorLightBlue] : [Styles.paddingVertical2, Styles.borderColorPrimary, Styles.paddingHorizontal8, Styles.backgroundColorLightBlue], (props.type == 4) && [Styles.paddingVertical4, Styles.paddingHorizontal8, Styles.borderColorPrimary, Styles.backgroundColorWhite], (props.type == 3) && [Styles.paddingVertical2, Styles.paddingHorizontal8, Styles.backgroundColorBlack, Styles.borderColorDarkerishGrey]]}>
                <Text style={[props.type == 3 ? [Styles.manropeSemiBold, Styles.fontSize12, Styles.colorGraniteGray] : [Styles.manropeRegular, Styles.fontSize12, Styles.colorPrimary], (props.type == 2) && [Styles.lineHeight18, Styles.colorPrimary], (props.type == 4) && [Styles.manropeRegular, Styles.fontSize12, Styles.colorPrimary]]}>
                    {props.name}
                </Text>
            </View>
        </TouchableOpacity>
    )
}