/*
 *   File : goal-returns.js
 *   Author URI : https://evoqins.com
 *   Description : component for returns comparision chart
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef, memo, Fragment } from "react";
import { View, Text, TouchableOpacity } from 'react-native';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { _amountInWords, _formatToRupees } from "../../../Helper/converter";

export default memo(GoalReturnsChart);
function GoalReturnsChart(props) {

    // useState variables
    const [data, setData] = useState(props.data);
    const [graphHeights, setGraphHeights] = useState({});
    const [loading, setLoading] = useState(true);
    const [investmentStyle, setInvestmentStyle] = useState('Conservative');

    useEffect(() => {
        setData(props.data);
        setLoading(true);
        let max_retruns = Math.max(...[props.data.finvesto, props.data.fd]);
        setGraphHeights({
            fd: _getGraphHeight(props.data.fd, max_retruns),
            finvesto: _getGraphHeight(props.data.finvesto, max_retruns)
        });
        let is_id = props.data.investment_style_id;
        if (is_id == 1) {
            setInvestmentStyle('Conservative');
        } else if (is_id == 2) {
            setInvestmentStyle('Balanced');
        } else {
            setInvestmentStyle('Aggressive');
        }
        setLoading(false);
    }, [props.data]);

    // helper function to find the graph height
    function _getGraphHeight(item_returns, max_returns) {
        let canvas_height = CONSTANTS.Width75;
        let calculated_height = (canvas_height) * item_returns / max_returns;
        if (calculated_height > canvas_height) {
            return calculated_height = canvas_height
        }
        return calculated_height;
    }

    return (
        <Fragment>
            {
                loading == false &&
                <View style={[Styles.backgroundColorWhite, Styles.padding16, Styles.borderRadius16, Styles.marginBottom24, Styles.borderWidth1, Styles.borderColorGreyishWhite, Styles.boxShadow]}>
                    <Text style={[Styles.manropeRegular, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight24]}>
                        Your investment value at the end of tenure
                    </Text>

                    <View style={[Styles.marginTop8]}>
                        <Text style={[Styles.manropeBold, Styles.colorGreen, Styles.fontSize18, Styles.lineHeight28]}>
                            ₹{_formatToRupees(data.finvesto)}
                        </Text>
                    </View>

                    <View style={[Styles.rowCenter, Styles.marginTop4, Styles.marginBottom16]}>
                        <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                            Approx. return
                        </Text>

                        <View style={[Styles.paddingVertical2, Styles.paddingHorizontal8, Styles.borderRadius25, Styles.borderWidth1, Styles.borderColorSuccessGreen, Styles.marginLeft4]}>
                            <Text style={[Styles.manropeBold, Styles.colorSuccessGreen, Styles.fontSize12, Styles.lineHeight18]}>
                                {data.finvesto_returns_p}%
                            </Text>
                        </View>
                    </View>
                    <View style={[Styles.marginHorizontal20, Styles.marginBottom16, Styles.borderLeftBottomWidth1, Styles.height173, Styles.borderColorPaleGrey, Styles.alignItemsFlexEnd, Styles.row, Styles.spaceAround]}>

                        {/* fixed deposit */}
                        <View>
                            <View style={[Styles.paddingVertical2, Styles.paddingHorizontal8, Styles.borderRadius8, Styles.backgroundColorGreyGradient]}>
                                <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                                    FD
                                </Text>
                                <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                                    ₹ {data?.fd < 1000000000 ? _formatToRupees(data?.fd) : _amountInWords(data?.fd)}
                                </Text>
                            </View>

                            <View style={[Styles.marginTop4, Styles.borderTopLeftRadius8, Styles.borderTopRightRadius8, Styles.Width48, Styles.alignSelfCenter, { backgroundColor: COLORS.DARKISH_GREY, height: data.corpus > 0 ? `${graphHeights.fd}%` : '10%' }]} />
                        </View>

                        {/* Finvesto */}
                        <View>
                            <View style={[Styles.paddingVertical2, Styles.paddingHorizontal8, Styles.borderRadius8, Styles.backgroundColorGradientGreen]}>
                                <Text style={[Styles.manropeSemiBold, Styles.colorGreen, Styles.fontSize14, Styles.lineHeight20]}>
                                    {investmentStyle}
                                </Text>
                                <Text style={[Styles.manropeSemiBold, Styles.colorGreen, Styles.fontSize14, Styles.lineHeight20]}>
                                    ₹ {data?.finvesto < 1000000000 ? _formatToRupees(data?.finvesto) : _amountInWords(data?.finvesto)}
                                </Text>
                            </View>

                            <View style={[Styles.marginTop4, Styles.borderTopLeftRadius8, Styles.borderTopRightRadius8, Styles.Width48, Styles.alignSelfCenter, { backgroundColor: COLORS.GREEN, height: data.corpus > 0 ? `${graphHeights.finvesto}%` : '10%' }]} />
                        </View>
                    </View>

                    {/* note section */}
                    <View style={[Styles.padding8, Styles.row, Styles.borderRadius8, Styles.backgroundColorGreyWhite]}>
                        <Icon name='info'
                            size={CONSTANTS.Width24}
                            color={COLORS.THEME_BLACK}
                            style={[Styles.marginRight8]} />

                        <Text style={[Styles.manropeSemiBold, Styles.colorSecondaryGrey, Styles.fontSize14, Styles.lineHeight20, Styles.flexOne]}>
                            The returns calculation is based on historical performance of the fund.
                        </Text>
                    </View>
                </View>
            }
        </Fragment>
    )
}