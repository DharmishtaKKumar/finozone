/*
 *   File : investment-summary.js
 *   Author URI : https://evoqins.com
 *   Description : investment summary component
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, ImageBackground } from "react-native";

// manual imports
import { COLORS, Styles } from "../../../Theme";
import { _formatToRupees } from "../../../Helper/converter";
import LinearGradient from "react-native-linear-gradient";

export default function InvestmentSummaryCard(props) {

    // useState variables
    const [data, setData] = useState(props.data);

    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    return (
        <View style={[Styles.padding8, Styles.backgroundColorWhite, Styles.borderRadius16, Styles.marginTop8, Styles.marginBottom16, Styles.borderWidth1, Styles.boxShadow, Styles.borderColorGreyishWhite]}>
            <View style={[Styles.row, Styles.spaceBetween]}>
                <ImageBackground source={require('../../../Assets/images/investbg.png')}
                    resizeMode='contain'
                    style={[Styles.height82, Styles.Width152, Styles.borderRadius16, Styles.paddingTop8, Styles.paddingHorizontal16]}>
                    <Text style={[Styles.manropeRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorSecondaryGrey]}>
                        Invested amount
                    </Text>
                    <Text style={[Styles.manropeBold, Styles.fontSize18, Styles.lineHeight24, Styles.colorBlackTheme, Styles.marginTop8]}>
                        {data?.summary?.invested_amount_text}
                    </Text>
                </ImageBackground>

                <ImageBackground source={require('../../../Assets/images/currentbg.png')}
                    resizeMode='contain'
                    style={[Styles.height82, Styles.Width152, Styles.borderRadius16, Styles.paddingTop8, Styles.paddingHorizontal16]}>
                    <Text style={[Styles.manropeRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorSecondaryGrey]}>
                        Current value
                    </Text>

                    <Text style={[Styles.manropeBold, Styles.fontSize18, Styles.lineHeight24, Styles.marginTop8, data?.summary?.returns_percentage >= 0 ? Styles.colorBlackTheme : Styles.colorRed]}>
                        {data?.summary?.current_amount_text}
                    </Text>
                </ImageBackground>
            </View>

            {/* p and l */}
            <LinearGradient colors={[COLORS.BLACK_DARK, COLORS.BLACK_LIGHT]}
                style={[Styles.marginTop8, Styles.paddingHorizontal16, Styles.paddingVertical19, Styles.backgroundColorBlackGradient, Styles.borderRadius16]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }} >
                <View style={[Styles.rowSpaceCenter]}>
                    <Text style={[Styles.manropeBold, Styles.fontSize18, Styles.lineHeight24, Styles.colorWhite]}>
                        P&L
                    </Text>
                    <Text style={[Styles.manropeBold, Styles.fontSize18, Styles.lineHeight24, Styles.colorBlackTheme, [data?.summary?.returns_amount >= 0 ? Styles.colorWhite : Styles.colorErrorRed]]}>
                        {data?.summary?.returns_amount_text}
                        <Text style={[(data?.summary?.returns_percentage >= 0) ? Styles.colorSuccessGreen : Styles.colorRed]}>
                            ({data?.summary?.returns_percentage_text})
                        </Text>
                    </Text>
                </View>

                {/* xirr */}
                <View style={[Styles.rowSpaceCenter, Styles.marginTop16]}>
                    <Text style={[Styles.manropeBold, Styles.fontSize18, Styles.lineHeight24, Styles.colorWhite]}>
                        XIRR
                    </Text>
                    <Text style={[Styles.manropeBold, Styles.fontSize18, Styles.lineHeight24, Styles.colorBlackTheme, [data?.summary?.xirr >= 0 ? Styles.colorWhite : Styles.colorErrorRed]]}>
                        {data?.summary?.xirr_text}
                    </Text>
                </View>
            </LinearGradient>

            <View style= {[Styles.marginLeft8, Styles.marginTop4]}>
                <Text style= {[Styles.manropeRegular, Styles.fontSize12, Styles.lineHeight24]}>
                    Last updated {data?.summary?.last_updated}
                </Text>
            </View>
        </View>
    )
};