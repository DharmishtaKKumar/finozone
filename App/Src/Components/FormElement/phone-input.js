/*
 *   File : phone-input.js
 *   Author URI : https://evoqins.com
 *   Description : phone input component
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef } from "react";
import { View, Text, TextInput, TouchableOpacity, Platform, KeyboardAvoidingView, Keyboard } from 'react-native'

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";

export default function PhoneTextInput(props) {

    // useState variables
    const [value, setValue] = useState(props.value ? props.value : '');
    const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener(
            'keyboardDidShow',
            () => {
                setIsKeyboardVisible(true);
            }
        );
        const keyboardDidHideListener = Keyboard.addListener(
            'keyboardDidHide',
            () => {
                setIsKeyboardVisible(false);
            }
        );

        return () => {
            keyboardDidHideListener.remove();
            keyboardDidShowListener.remove();
        };
    }, []);

    useEffect(() => {
        if (props.onChangeStatus == true) {
            props.onChangeValue(value);
        }
    }, [value]);

    useEffect(() => {
    console.log('value::::==>', props.value);
    },[props.value]);

    return (
        <View>
            {
                props.label &&
                <View style={[Styles.marginBottom8]}>
                    <Text style={[Styles.manropeSemiBold, Styles.colorSecondary, Styles.fontSize14, Styles.lineHeight24]}>
                        {props.label}
                        {(props.isMandatory == true) &&
                            <Text style={[Styles.colorRed]}>*</Text>
                        }
                    </Text>
                </View>
            }
            <View style={[Styles.backgroundColorWhite, Styles.borderRadius8, Styles.borderWidth1, Styles.borderColorLiteDarkGreyish]}>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    disabled={props.editable}
                    style={[Styles.borderRadius5, Styles.row, Styles.center]}
                    onPress={() => props.onPressIcon ? props.onPressIcon() : null}>

                  { (props?.phone_country_code== true)&&
                   <View style={[Styles.heightWidth48, Styles.center, Styles.alignItemsCenter, Styles.marginLeft16, Styles.row]}>
                        <View style={[Styles.height24, Styles.center, Styles.marginTop4]}>
                            <Text style={[Styles.manropeRegular, Styles.lineHeight20, Styles.fontSize14, Styles.colorBlackTheme]}>
                                +91
                            </Text>
                        </View>
                        <View style={[Styles.paddingHorizontal12]}>
                            <View style={[Styles.height24, Styles.width2, Styles.backgroundColorSoftPeachGrey]} />
                        </View>
                    </View>}

                    <TextInput value={props?.value? props.value: value}
                        style={[Styles.manropeRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlackTheme, Styles.flexOne, Styles.paddingRight24, Styles.height56, props?.phone_country_code== false && Styles.marginLeft10]}
                        ref={props.inputRef}
                        maxLength={10}
                        editable={props.editable}
                        keyboardType={'number-pad'}
                        returnKeyType={props.returnKeyType ? props.returnKeyType : 'done'}
                        onSubmitEditing={props.onSubmitEditing}
                        cursorColor={COLORS.PRIMARY_COLOR}
                        placeholder={props.placeholder}
                        placeholderTextColor={COLORS.LIGHT_SILVER}
                        autoFocus={false}
                        onChangeStatus={props.onChangeStatus}
                        onChangeText={(val) => setValue(val)} />
                </TouchableOpacity>
            </View>
            <View style={[Styles.height24]}>
                {
                    props.error && props.error.length != 0 &&
                    <Text style={[Styles.manropeRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorRed]}
                        numberOfLines={1}>
                        {'* '}{props.error}
                    </Text>
                }
            </View>
        </View >
    )
}