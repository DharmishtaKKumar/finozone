/*
 *   File : radio-group.js
 *   Author URI : https://evoqins.com
 *   Description : radio button component
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef, memo } from "react";
import { View, Text, TouchableOpacity, Image } from 'react-native';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";

export default memo(RadioGroup);
function RadioGroup(props) {
    
    // useState variables
    const [selectedId, setSelectedId] = useState('');

    useEffect(() => {
        setSelectedId(props.selectedId);
    }, [props.selectedId]);
    
    // handling button press
    const _handlePress = (id) => {
        props.onChange(id);
    }

    return (
        <View>
            {
                props.label &&
                    <Text style={[Styles.manropeSemiBold, Styles.colorSecondaryGrey, Styles.fontSize14, Styles.lineHeight24]}>
                        {props.label}{props.isMandatory == true && <Text style={[Styles.colorRed]}>*</Text>}
                    </Text>
            }
            
            <View style={[Styles.rowCenter, Styles.marginTop8, Styles.flexWrap]}>
                {
                    props.data.map((item, index) => {
                        return (
                            <TouchableOpacity key={index}
                                activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.rowCenter, Styles.marginRight16, Styles.marginBottom8]}
                                onPress={() => _handlePress(item.id)}>
                                <Icon name={item.id == selectedId ? 'radio-checked' : 'radio-unchecked'}
                                    size={CONSTANTS.Width24}
                                    color={item.id == selectedId ? COLORS.PRIMARY_COLOR : COLORS.LITE_GREY}
                                    style={[Styles.marginRight4]} />
                                    
                                <Text style={[Styles.manropeMedium, Styles.fontSize14, Styles.lineHeight19, item.id == selectedId ? Styles.colorPrimary : Styles.colorLiteGrey]}>
                                    {item.display_name}
                                </Text>
                            </TouchableOpacity>
                        )
                    })
                }
            </View>
            
            {/* error message */}
            <View style={[Styles.height24]}>
                {
                    props?.error?.length != 0 &&
                    <Text style={[Styles.manropeRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorRed]}
                        numberOfLines={1}>
                        {'* '}{props.error}
                    </Text>
                }
            </View>
        </View>
    )
}
