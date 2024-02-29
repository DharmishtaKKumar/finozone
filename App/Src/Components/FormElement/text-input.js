/*
 *   File : text-input.js
 *   Author URI : https://evoqins.com
 *   Description : custom input component
 *   Integrations : null
 *   Version : v1.1
 */

import React, { memo } from "react";
import { View, Text, TextInput, TouchableOpacity } from 'react-native'

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";

export default memo(CustomTextInput)
function CustomTextInput(props) {

    function _onfocus() {
        props.onFocus && props.onFocus();
    }

    function _onBlur() {
        props.onEndEditing && props.onEndEditing()
    }

    // const _handleInputPress = () => {
    //     props.onPress();
    // }

    return (
        <View>
            {
                props.label &&
                <View style={[Styles.marginBottom8]}>
                    <Text style={[Styles.manropeSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorSecondaryGrey]}>
                        {props.label}
                        {(props.isMandatory == true) &&
                            <Text style={[Styles.colorRed]}>*</Text>
                        }
                    </Text>
                </View>
            }
            <View style={[Styles.height52]}>
                {/* <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.height52]}
                disabled={props.editable == false ? false : true}
                onPress={() => _handleInputPress()}> */}

                <TextInput value={props.value}
                    ref={props.inputRef}
                    keyboardType={props.keyboardType}
                    returnKeyType={props.returnKeyType}
                    maxLength={props.maxLength && props.maxLength}
                    placeholder={props.placeHolder}
                    placeholderTextColor={COLORS.LIGHT_SILVER}
                    autoCorrect={false}
                    spellCheck={false}
                    caretHidden = {false}
                    autoCapitalize={props.autoCapitalize && props.autoCapitalize}
                    autoFocus={props.autoFocus && props.autoFocus}
                    editable={props.editable && props.editable}
                    cursorColor={COLORS.PRIMARY_COLOR}
                    style={[Styles.fullWidth, Styles.height52, Styles.backgroundColorWhite, Styles.colorBlackTheme, Styles.manropeRegular, Styles.fontSize14, Styles.borderRadius8, Styles.borderWidth1, Styles.borderColorLiteLightGreyish, Styles.paddingHorizontal16]}
                    onChangeText={props.onChangeText}
                    onSubmitEditing={props.onSubmitEditing}
                    onFocus={() => _onfocus()}
                    onBlur={() => _onBlur()} />


                {/* right side icon */}
                {
                    props.icon &&
                    <View style={[Styles.position, props.iconStyle, Styles.alignSelfFlexEnd, Styles.center, Styles.fullHeight, Styles.paddingHorizontal16]}>
                        <Icon name={props.icon}
                            style={props.iconStyle ? props.iconStyle : null}
                            size={props.iconSize ? props.iconSize : CONSTANTS.Width24}
                            color={props.iconColor ? props.iconColor : COLORS.LIGHT_SILVER} />
                    </View>
                }

                {
                    props.text &&
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        disabled={props.disableButton}
                        onPress={() => props.onPressText()}
                        style={[Styles.position, Styles.alignSelfFlexEnd, Styles.center, Styles.fullHeight, Styles.paddingHorizontal16]}>
                        <Text style={[Styles.colorPrimary, Styles.manropeMedium, Styles.lineHeight20, Styles.fontSize12]}>
                            {props.text}
                        </Text>
                    </TouchableOpacity>
                }
                {/* </TouchableOpacity> */}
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
        </View>
    );
};


CustomTextInput.defaultProps = {
    disableButton: false
}