/*
 *   File : investment-style.js
 *   Author URI : https://evoqins.com
 *   Description : component for investment style selection
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useEffect, useState, Fragment, memo } from "react";
import { View, Text, TouchableOpacity } from 'react-native'

// manual import
import { COLORS, CONSTANTS, Styles } from "../../../Theme";

// types of investment styles
const INVESTMENT_STYLES = [
    {
        id: 1,
        name: 'Conservative',
        color: COLORS.ELF_GREEN,
        icon: 'rupees'
    },
    {
        id: 2,
        name: 'Balanced',
        color: COLORS.TEAL_BLUE,
        icon: 'money'
    },
    {
        id: 3,
        name: 'Aggressive',
        color: COLORS.BUTTON_COLOR,
        icon: 'bank'
    },
];

export default memo(InvestmentStyle);
function InvestmentStyle(props) {

    // useState variables
    const [selectedId, setSelected] = useState('');

    useEffect(() => {
        setSelected(props.selectedId);
    }, [props.selectedId]);

    // handling button press
    const _handlePress = (id) => {
        console.log('djncdjcd', id);
        props.onChange(id);
    }

    return (
        <Fragment>
            <View style={[Styles.marginTop24, Styles.marginBottom16]}>
                <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize18, Styles.lineHeight24]}>
                    My investment style
                </Text>
            </View>

            <View style={[Styles.rowSpaceCenter, Styles.marginBottom16, Styles.flexWrap]}>
                {
                    INVESTMENT_STYLES.map((item, index) => {
                        return (
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _handlePress(item.id)}
                                style={[Styles.padding8, Styles.width104, Styles.borderRadius16, Styles.borderWidth1, Styles.borderColorSoftPeachGrey, Styles.cardShadow,{ backgroundColor: item.id == selectedId ? item.color : COLORS.WHITE }]}
                                // style={[Styles.padding8, Styles.width104, Styles.borderRadius16, Styles.borderWidth1, Styles.borderColorSoftPeachGrey, Styles.cardShadow, (item.id == '1') ? [Styles.backgroundColoreElfGreen] : (item.id == '2') ? [Styles.backgroundColorTealBlue] : (item.id == '3') ? [Styles.backgroundColorButton] : [Styles.backgroundColorWhite]]}
                                key={index}>
                                <View style={[Styles.rowSpaceCenter, Styles.marginBottom12]}>
                                    <Icon name={item.id == selectedId ? 'radio-checked' : 'radio-unchecked'}
                                        size={CONSTANTS.Width24}
                                        color={item.id == selectedId ? COLORS.WHITE : COLORS.GUN_SMOKE_GREY}
                                        style={[Styles.marginRight4]} />

                                    {
                                        item.id == selectedId &&
                                        <Icon name={item.icon}
                                            size={CONSTANTS.Width24}
                                            color={item.id == selectedId ? COLORS.WHITE : item.color} />
                                    }
                                </View>

                                <Text style={[Styles.fontSize12, Styles.lineHeight24, item.id == selectedId ? [Styles.colorWhite, Styles.manropeSemiBold] : [Styles.colorBlackTheme, Styles.manropeRegular]]}>
                                    {item.name}
                                </Text>
                            </TouchableOpacity>
                        )
                    })
                }
            </View>
        </Fragment>
    )
}