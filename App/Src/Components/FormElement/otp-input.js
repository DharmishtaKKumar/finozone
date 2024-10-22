/*
 *   File : otp-input.js
 *   Author URI : https://evoqins.com
 *   Description : otp input component
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Keyboard } from 'react-native'

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";

export default function OtpInput(props) {
    
    // useState variables
    const [value, setValue] = useState('');
    const [error, setError] = useState(props.error);
    const [isKeyboardVisible, setKeyboardVisible] = useState(false);

    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener(
            'keyboardDidShow',
            () => {
                setKeyboardVisible(true);
            }
        );
        const keyboardDidHideListener = Keyboard.addListener(
            'keyboardDidHide',
            () => {
                setKeyboardVisible(false);
            }
        );

        return () => {
            keyboardDidHideListener.remove();
            keyboardDidShowListener.remove();
        };
    }, []);

    //updating error
    useEffect(() => {
        setError(props.error);
    }, [props.error]);

    useEffect(() => {
        if (props.pinInvalid) {
            setValue("")
        }
    }, [props.pinInvalid]);
    
    useEffect(() => {
        if (value.length > 3) {
            props.onChangeValue(true, value);
        } else {
            props.onChangeValue(false, value);
        }
    }, [value]);

    // callback  - clear pin values if pin is invalid
    useEffect(() => {
        if(props.pinInvalid === true){
            setTimeout(() => {
                value.length= 0;
                setValue('');
            }, 800);
        }
    });

    //Function to focus
    const _onFocus = () => {
        props.onFocus && props.onFocus();
    }

    function _focusFields() {
        props.inputRef.current.focus();
        if (isKeyboardVisible == false) {
            props.inputRef.current.blur();
            props.inputRef.current.focus();
        }
    }

    return (
        <View style={[]}>
            {
                props.label &&
                <View style={[Styles.marginBottom8]}>
                    <Text style={[Styles.manropeSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorSecondary]}>
                        {props.label}
                        {(props.isMandatory == true) &&
                            <Text style={[Styles.colorRed]}>*</Text>
                        }
                    </Text>
                </View>
            }
            <View style={[Styles.row, Styles.justifyFlexStart]}>

                {/* Input one */}
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.height52Width48, Styles.borderRadius8, Styles.center, Styles.borderWidth1, Styles.backgroundColorWhite, error.length != 0 ? Styles.borderColorErrorRed : Styles.borderColorLiteDarkGreyish]}
                    onPress={() => _focusFields()}>
                    {(!value.charAt(0)) ? null : (
                        <View style={[Styles.heightWidth10, Styles.borderRadius10, { backgroundColor: error.length != 0 ? COLORS.ERR_RED : COLORS.GUN_SMOKE_GREY }]} />
                    )}
                </TouchableOpacity>

                {/* Input Two */}
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.height52Width48, Styles.borderRadius8, Styles.center, Styles.borderWidth1, Styles.backgroundColorWhite, Styles.marginLeft12, error.length != 0 ? Styles.borderColorErrorRed : Styles.borderColorLiteDarkGreyish]}
                    onPress={() => _focusFields()}>
                    {(!value.charAt(1)) ? null : (
                        <View style={[Styles.heightWidth10, Styles.borderRadius10, { backgroundColor: error.length != 0 ? COLORS.ERR_RED : COLORS.GUN_SMOKE_GREY }]} />
                    )}
                </TouchableOpacity>

                {/* Input Three */}
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.height52Width48, Styles.borderRadius8, Styles.center, Styles.borderWidth1, Styles.backgroundColorWhite, Styles.marginLeft12, error.length != 0 ? Styles.borderColorErrorRed : Styles.borderColorLiteDarkGreyish]}
                    onPress={() => _focusFields()}>
                    {(!value.charAt(2)) ? null : (
                        <View style={[Styles.heightWidth10, Styles.borderRadius10, { backgroundColor: error.length != 0 ? COLORS.ERR_RED : COLORS.GUN_SMOKE_GREY }]} />
                    )}
                </TouchableOpacity>

                {/* Input Four */}
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.height52Width48, Styles.center, Styles.borderRadius8, Styles.center, Styles.borderWidth1, Styles.backgroundColorWhite, Styles.marginLeft12, error.length != 0 ? Styles.borderColorErrorRed : Styles.borderColorLiteDarkGreyish]}
                    onPress={() => _focusFields()}>
                    {(!value.charAt(3)) ? null : (
                        <View style={[Styles.heightWidth10, Styles.borderRadius10, { backgroundColor: error.length != 0 ? COLORS.ERR_RED : COLORS.GUN_SMOKE_GREY }]} />
                    )}
                </TouchableOpacity>

                {/* Text input */}
                <TextInput value={value}
                    ref={props.inputRef}
                    caretHidden={true}
                    maxLength={4}
                    keyboardType={'number-pad'}
                    returnKeyType={'done'}
                    allowFontScaling={false}
                    style={[Styles.width32, Styles.height52, { color: 'transparent' }]}
                    autoFocus={props.autoFocus}
                    onFocus={() => _onFocus()}
                    onChangeText={(val) => setValue(val)} />
            </View>

            <View style={[Styles.height24]}>
                {
                    props.error.length != 0 &&
                    <Text style={[Styles.manropeRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorRed]}
                        numberOfLines={1}>
                        {'* '}{props.error}
                    </Text>
                }
            </View>
        </View>
    );
};