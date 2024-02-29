/*
 *   File : tab-element.js
 *   Author URI : https://evoqins.com
 *   Description : bottom tab bar element
 *   Integrations : Null
 *   Version : v1.1
 */

import React from 'react';
import { View, Text, Platform } from 'react-native';
import { COLORS, CONSTANTS, Styles } from '../../Theme';

const ICONS = ['home', 'life-goals', 'fund', 'portfolio'];
const LABELS = ["Home", "Life goals", "Explore fund", "My portfolio"];

export default function TabElement(props) {
    return (
        <View style={[Styles.center, Styles.height72, Platform.OS === 'ios' ? [Styles.paddingVertical4, Styles.marginTop10] : [Styles.paddingVertical8]]}>

            {/* icon */}
            <Icon name={ICONS[props.index]}
                size={CONSTANTS.Width24}
                color={props.isFocused ? COLORS.PRIMARY_COLOR : COLORS.LITE_LIGHT_GREY} />

            {/* name */}
            <View style={[Styles.marginTop4]}>
                <Text style={[Styles.fontSize12, Styles.lineHeight15, Styles.manropeMedium, props.isFocused ? [Styles.manropeSemiBold, Styles.colorPrimary] : [Styles.manropeRegular, Styles.colorLiteLightGrey]]}>
                    {LABELS[props.index]}
                </Text>
            </View>
        </View>
    )
}