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
            <View style={[Styles.backgroundColorLightBlue, Styles.borderRadius16, Styles.borderWidth1, Styles.borderColorPrimary, props.type == 1 ? [Styles.paddingVertical4, Styles.paddingHorizontal8] : [Styles.paddingVertical2, Styles.paddingHorizontal8]]}>
                <Text style={[Styles.colorPrimary, props.type == 3 ? [Styles.manropeSemiBold, Styles.fontSize12] : [Styles.manropeRegular, Styles.fontSize12], props.type == 2 && Styles.lineHeight18]}>
                    {props.name}
                </Text>
            </View>
        </TouchableOpacity>
    )
}