/*
 *   File : button-primary.js
 *   Author URI : https://evoqins.com
 *   Description : Primary button
 *   Integrations : null
 *   Version : v1.1
 */

import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';

// manual import
import { Styles, CONSTANTS, COLORS } from '../../../Theme';

export default function PrimaryButton(props) {
    return (
        <View style={[Styles.backgroundColorWhite, props.type === 3 ? Styles.borderRadius10 : Styles.borderRadius16]}>
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                disabled={props.disabled || props.loading}
                onPress={() => props.onPress()}
                style={[Styles.padding16, Styles.borderRadius16, Styles.center, Styles.backgroundColorPrimary,
                props.type === 2 && [Styles.height56],
                props.type === 3 && [Styles.paddingHorizontal16, Styles.paddingVertical8, Styles.borderRadius10],
                props.disabled === true && [Styles.opacity50],
                props.btnStyle != undefined && props.btnStyle]}>
                {
                    (props.loading) ?
                        <View style={[Styles.height24]}>
                            <ActivityIndicator color={COLORS.WHITE} size={'small'} />
                        </View>
                        :
                        // label for the button
                        <Text style={[Styles.manropeBold, Styles.fontSize16, Styles.lineHeight24, Styles.colorWhite, props.textStyle]}>
                            {props.label}
                        </Text>
                }
            </TouchableOpacity>
        </View>
    );
}

