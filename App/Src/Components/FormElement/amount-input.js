/*
 *   File : amount-input.js
 *   Author URI : https://evoqins.com
 *   Description : amount input component
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useEffect, useState, memo } from "react";
import { View, Text, TextInput, Platform } from 'react-native'
import { _formatToRupees } from "../../../Helper/converter";

// manual imports
import { COLORS,  Styles } from "../../../Theme";

export default memo(AmountTextInput);
function AmountTextInput(props) {

    // useState variables
    const [value, setValue] = useState('');
    const [maxLength, setMaxLength] = useState(null);

    useEffect(() => {
        // let p_value = (props.value === '' || props.value == '0') ? '' : String(props.value);    //? formating value type to string
        setValue(props.value);
    }, [props.value]);

    useEffect(() => {
        let extended_length = props.maxLength == 7 ? 2 : 3
        setMaxLength(props.maxLength + extended_length);
    }, [props.maxLength]);

    useEffect(() => {
        let formatted_value = value == '' ? '' : typeof (value) != 'string' ? value.toString().replace(/[^0-9]/g, '') : value.replace(/[^0-9]/g, '');
        let extraLength = formatted_value.length - props.maxLength;
        formatted_value = formatted_value.length > props.maxLength ? formatted_value.slice(0, -extraLength) : formatted_value;
        if (Number(formatted_value) != 0) {
            formatted_value = _formatToRupees(formatted_value);
            setValue(formatted_value);
        }
        //  else {
        //     setValue('');
        // }
    }, [value]);

    function _onfocus() {
        props.onFocus && props.onFocus();
    }

    function _onBlur() {
        props.onEndEditing && props.onEndEditing()
    }

    return (
        <View>
            {
                props.label &&
                <View style={[Styles.marginBottom8]}>
                    <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.manropeSemiBold, props.labelColor == undefined ? Styles.colorSecondaryGrey : { color: props.labelColor }]}>
                        {props.label}
                        {(props.isMandatory == true) &&
                            <Text style={[Styles.colorRed]}>*</Text>
                        }
                    </Text>
                </View>
            }
            <View style={[Styles.height52, Styles.row, Styles.alignItemsCenter, Styles.borderWidth1, Styles.borderRadius8, Styles.borderColorLiteLightGreyish, Styles.backgroundColorWhite, Styles.paddingHorizontal16]}>
                <Text style={[Styles.manropeRegular, Styles.fontSize14, Styles.lineHeight17, Styles.colorBlackTheme]}>
                    ₹
                </Text>

                <TextInput value={value}
                    labelcolor={props.labelColor}
                    ref={props.inputRef}
                    keyboardType={props.keyboardType && props.keyboardType}
                    returnKeyType={props.returnKeyType && props.returnKeyType}
                    editable={props.editable != undefined ? props.editable : true}
                    maxLength={props.maxLength && maxLength}
                    placeholder={props.placeHolder && props.placeHolder}
                    placeholderTextColor={COLORS.LIGHT_SILVER}
                    autoCorrect={false}
                    spellCheck={false}
                    cursorColor={COLORS.PRIMARY_COLOR}
                    style={[Styles.fullWidth, Styles.height52, Styles.colorRaisinBlack, Styles.lineHeight17, Styles.manropeRegular, Styles.fontSize14, Platform.OS == 'ios' && Styles.paddingLeft4]}
                    onChangeText={(val) => {
                        let new_val = val.replace(/[^\w\s]/gi, '');
                        new_val = Number(new_val) == 0 ? new_val : new_val.slice(0, props.maxLength).replace(/^0+/, '');
                        props.onChangeText(Number(new_val));
                    }}
                    onSubmitEditing={props.onSubmitEditing}
                    onFocus={() => _onfocus()}
                    onBlur={() => _onBlur()} />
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
}