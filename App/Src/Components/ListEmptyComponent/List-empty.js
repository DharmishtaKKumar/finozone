/*
 *   File : list-empty.js
 *   Author URI : https://evoqins.com
 *   Description : list empty component
 *   Integrations : Nil
 *   Version : v1.1
 */

import React from 'react';
import { View, Text, Image } from 'react-native';

// manual imports
import { Styles } from "../../../Theme";
import { PrimaryButton } from '../Button';

export default function ListEmptyComponent(props) {

    return (
        <View style={[Styles.center, !props.disableFlexOne && Styles.flexOne]}>
            <Image style={[Styles.Width191, Styles.height178]}
                resizeMode={"contain"}
                source={props.image} />

            {/* empty screen description */}

            <View style={[Styles.width218, Styles.paddingTop16]}>
                <Text style={[Styles.fontSize18, Styles.lineHeight24, Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.textAlignCenter]}
                    numberOfLines={2}>
                    {props.text}
                </Text>
            </View>
            
            <View style={[Styles.Width196, Styles.paddingTop8]}>
                <Text style={[Styles.fontSize14, Styles.lineHeight20, Styles.manropeRegular, Styles.colorBlackTheme, Styles.textAlignCenter]}
                    numberOfLines={2}>
                    {props.description}
                </Text>
            </View>

            {
                props.type == 1 ?
                    <View style={[Styles.paddingTop24, Styles.width222]}>
                        <PrimaryButton label={props.label}
                            loading={false}
                            onPress={() => props.onPress()} />
                    </View>
                    :
                    null
            }


        </View>
    );
}
