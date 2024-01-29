/*
 *   File : line.js
 *   Author URI : https://evoqins.com
 *   Description : line button
 *   Integrations : null
 *   Version : v1.1
 */

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

//manual import
import { Styles, CONSTANTS } from '../../../Theme';

export default function LineButton (props) {
    return (
            <TouchableOpacity style={[Styles.borderWidth1, Styles.borderRadius16, Styles.center, Styles.height56, Styles.backgroundColorWhite, { borderColor: props.color }, props.btnStyle && props.btnStyle]}
                activeOpacity={CONSTANTS.activeOpacity}
                disabled={props.disabled}
                onPress= {()=> props.onPress()}>
                    
                {/* label for the button */}
                <Text style={[Styles.manropeSemiBold, Styles.fontSize16, Styles.lineHeight24, Styles.textAlignCenter, { color: props.color }, props.btnTextStyle && props.btnTextStyle]}>
                    {props.label}
                </Text>
            </TouchableOpacity>
    );
}

