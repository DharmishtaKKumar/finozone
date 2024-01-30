/*
 *   File : nominee-view.js
 *   Author URI : https://evoqins.com
 *   Description : nominee cards 
 *   Integrations : null
 *   Version : v1.1
 */
import React, { useState, useEffect } from "react";
import { View, Text } from "react-native";

// manual import
import { Styles } from "../../../Theme";

export default function NomineeViewCard(props) {

    // useState variables
    const [data, setData] = useState([props.data]);

    useEffect(() => {
        setData(props.data);
    }, [props.data])

    return (
        <View style={[Styles.padding16, Styles.backgroundColorWhite, Styles.borderRadius8, Styles.marginTop8, Styles.borderWidth1, Styles.borderColorSoftPeachGrey]}>
            <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.manropeRegular, Styles.colorSecondaryGrey]}>
                Nominee
            </Text>

            <View style={[Styles.row, Styles.paddingTop4, Styles.paddingRight8]}>
                <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.paddingRight8]}>
                    {data.name}
                </Text>
                <View style={[Styles.paddingHorizontal8, Styles.paddingVertical2, Styles.borderRadius13, Styles.borderWidth1, Styles.borderColorPrimary]}>
                    <Text style={[Styles.fontSize12, Styles.lineHeight18, Styles.manropeSemiBold, Styles.colorPrimary]}>
                        {data.relation_name}
                    </Text>
                </View>
            </View>

            <View style={[Styles.paddingTop16, Styles.row, Styles.spaceBetween, Styles.paddingBottom8]}>
                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.manropeRegular, Styles.colorSecondaryGrey]}>
                    Date of Birth
                </Text>
                <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.paddingRight8]}>
                    {data.dob}
                </Text>
            </View>

            <View style={[Styles.row, Styles.spaceBetween, Styles.paddingVertical12, Styles.backgroundColorGreyWhite, Styles.paddingHorizontal16, Styles.borderRadius8]}>
                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.manropeRegular, Styles.colorSecondaryGrey]}>
                    Allocation%
                </Text>
                <Text style={[Styles.fontSize14, Styles.lineHeight20, Styles.manropeSemiBold, Styles.colorPrimary]}>
                    {data.allocation}%
                </Text>
            </View>
        </View>
    );
}