/*
 *   File : line.js
 *   Author URI : https://evoqins.com
 *   Description : line button
 *   Integrations : null
 *   Version : v1.1
 */

import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';

//manual import
import { Styles, CONSTANTS, COLORS} from '../../../Theme';

export default function LineButton(props) {
    return (
        <TouchableOpacity style={[(props.disabled) && Styles.opacity50, Styles.borderRadius16, Styles.center, Styles.height56, Styles.backgroundColorWhite, { borderColor: props.color }, props.btnStyle && props.btnStyle, (props.border != true) && Styles.borderWidth1]}
            activeOpacity={CONSTANTS.activeOpacity}
            disabled={props.disabled || props.loading}
            onPress={() => props.onPress()}>

            {
                (props.loading) ?
                    <View style={[Styles.height24]}>
                        <ActivityIndicator color={COLORS.PRIMARY_COLOR} size={'small'} />
                    </View>
                    :
                    <View>
                        {/* label for the button */}
                        < Text style={[Styles.manropeSemiBold, Styles.fontSize16, Styles.lineHeight24, Styles.textAlignCenter, { color: props.color }, props.btnTextStyle && props.btnTextStyle]}>
                            {props.label}
                        </Text>
                    </View>
            }
        </TouchableOpacity >
    );
}

