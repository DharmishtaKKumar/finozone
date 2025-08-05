/*
 *   File : custom-tab.js
 *   Author URI : https://evoqins.com
 *   Description :  custom tab component 
 *   Integrations : null
 *   Version : v1.1
 */

import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

//manual imports
import { Styles, CONSTANTS } from "../../../Theme";

export default function CustomTab(props) {

    //select tab 
    function _selectTab(item) {
        props.onSelectTab(item);
    }

    return (
        <View style={[Styles.paddingHorizontal16, props.type === 1 && Styles.spaceBetween, Styles.rowCenter, Styles.backgroundColorWhite]}>
            {
                props.data.map((item, index) => {
                    return (
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            disabled={item.disabled}
                            key={index}
                            style={[props.type !== 1 && Styles.flexTwo, Styles.paddingVertical16, Styles.alignItemsCenter]}
                            onPress={() => _selectTab(item)}>
                            <View style={[item.id == props.activeTab && [Styles.borderBottomColorPrimary, Styles.borderBottomWidth2]]}>
                                <Text style={[Styles.fontSize14, Styles.alignSelfCenter, Styles.lineHeight20, Styles.textAlignCenter, Styles.paddingBottom8, item.id == props.activeTab ? [Styles.manropeSemiBold, Styles.colorBlackTheme] : [Styles.manropeRegular, Styles.colorGunSmokeGrey]]}>
                                    {item.name}
                                </Text>
                            </View>
                        </TouchableOpacity>
                    )
                })
            }
        </View>
    );
}