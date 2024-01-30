/*
 *   File : area.js
 *   Author URI : https://evoqins.com
 *   Description : component for area charts
 *   Integrations : react-native-responsive-linechart
 *   Version : v1.1
 */

import React, { memo, useState, useEffect, useRef, Fragment } from "react";
import { View, Text, FlatList, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { Chart, Line, Area, HorizontalAxis, VerticalAxis } from 'react-native-responsive-linechart';

import { COLORS, CONSTANTS, Styles } from "../../../Theme";

export default memo(AreaChart);
function AreaChart(props) {
    
    // reference declarations
    const lineRef = useRef();
    
    // useStates variables
    const [filterData, setFilterData] = useState(props.filterData);
    const [tenureCode, setTenureCode] = useState(props.filterData[0].period);
    const [chartData, setChartData] = useState(props.data);
    const [returnsPercentage, setReturnsPercentage] = useState(props.filterData[0].returns_percentage);
    const [xMax, setXMax] = useState(null);
    const [yMax, setYMax] = useState(null);
    const [permissableX, setPermissableX] = useState(0);

    useEffect(() => {
        setChartData(props.data);
        if (props.data.length != 0) {
            let x = props.data.reduce((prev, cur) => prev.x > cur.x ? prev : cur);
            let y = props.data.reduce((prev, cur) => prev.y > cur.y ? prev : cur);
            setXMax(x.x);
            setYMax(y.y + 5);
        }
    }, [props.data]);

    useEffect(() => {
        let filter_index = props.filterData.findIndex((item) => item.filter_type == props.filterId);
        if (filter_index != -1) {
            setTenureCode(props.filterData[filter_index].period);
            setReturnsPercentage(props.filterData[filter_index].returns_percentage);
        }
    }, [props.filterId]);


    const _getTenureText = (id) => {
        let tenure_text;
        if (id == '1M') {
            tenure_text = '1 month';
        }
        if (id == '3M') {
            tenure_text = '3 months';
        }
        if (id == '6M') {
            tenure_text = '6 months';
        }
        if (id == '1Y') {
            tenure_text = '1 year';
        }
        if (id == '3Y') {
            tenure_text = '3 years';
        }
        if (id == '5Y') {
            tenure_text = '5 years';
        }
        if (id == 'All') {
            tenure_text = 'life time';
        }
        return tenure_text;
    }

    const _handleTenure = (item) => {
        props.handleFilter(item.filter_type);
        lineRef.current?.setTooltipIndex(0);
    }

    //tooltip component
    const CustomToolTip = (tooltipProps) => {
        var leftSpace = CONSTANTS.Width32;     // leftside empty space
        var leftRigthSpace = 64 + leftSpace;     // empty space on both sides
        var fullWidth = 360;    // fullwidth 
        if (tooltipProps.position.x < leftSpace) {
            let moveToRight = leftSpace - tooltipProps.position.x;   // checking if the tooltip is crossing the graph or not, if yes adding extra poition left to the Tooltip component
            setPermissableX(moveToRight);
        } else if (tooltipProps.position.x + leftRigthSpace > fullWidth - CONSTANTS.Width32) {      //? updated values to prevent tooltip from going out of screen
            let x = tooltipProps.position.x + leftRigthSpace + CONSTANTS.Width32   // checking if the tooltip is crossing the graph or not, if yes removing extra poition left to the Tooltip component
            let moveToLeft = 360 - x;
            setPermissableX(moveToLeft);
        } else {
            setPermissableX(0);
        }
        return (
            <Fragment>

                {/* tooltip text with background */}
                <View style={[Styles.backgroundColorRaisinBlack, Styles.padding4, Styles.borderRadius4, Styles.position, { top: tooltipProps.position.y - 35, left: tooltipProps.position.x - 48 + permissableX }]}>
                    <Text style={[Styles.manropeRegular, Styles.colorWhite, Styles.fontSize11]}>
                        NAV ₹{tooltipProps.value?.price} ({tooltipProps.value?.date})
                    </Text>
                </View>

                {/* bottom arrow */}
                <View style={[{ width: 6, height: 6, top: tooltipProps.position.y - 16, left: tooltipProps.position.x - 4 }]}>
                    <View style={[Styles.width0, Styles.height0, {backgroundColor: 'transparent'}, Styles.solidBorder, Styles.borderTriangleWidth, Styles.borderTriangleColorTransparent, Styles.borderBottomColorRaisinBlack, { transform: [{ rotate: '180deg' }] }]} />
                </View>

                {/* scatter dot image */}
                <Image source={require('../../../Assets/images/scatter.png')}
                    style={[Styles.heightWidth12, Styles.position, { top: tooltipProps.position.y - 6, left: tooltipProps.position.x - 6 }]} />
            </Fragment>
        )
    }

    return (
        <View style={[Styles.backgroundColorWhite, Styles.borderRadius16, Styles.padding16, Styles.borderWidth1,Styles.boxShadow, Styles.borderColorGreyishWhite]}>
            <View style={[Styles.row, Styles.marginBottom8]}>
                <Text style={[Styles.manropeRegular, Styles.colorGunSmokeGrey, Styles.fontSize14, Styles.lineHeight20]}>
                    Total returns in {_getTenureText(tenureCode)}
                </Text>
            </View>

            <View style={[Styles.row, Styles.marginBottom20]}>
                <Text style={[Styles.manropeMedium, Styles.colorBlackTheme, Styles.fontSize18, Styles.lineHeight30]}>
                    Returns  <Text style={[Styles.manropeBold, returnsPercentage >= 0 ? Styles.colorSuccessGreen : Styles.colorRed]}>{returnsPercentage}%</Text>
                </Text>
            </View>

            <FlatList data={filterData}
                bounces={false}
                overScrollMode={'never'}
                horizontal={true}
                keyExtractor={(item, i) => `key-${i}`}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={[Styles.paddingLeft6, Styles.marginBottom30]}
                renderItem={({ item, index }) => {
                    return (
                        <TouchableOpacity style={[Styles.row, Styles.paddingVertical5, Styles.paddingHorizontal8, Styles.marginRight12, tenureCode == item.period && Styles.borderWidth1, Styles.borderRadius8, Styles.borderColorLavenderLightBlue]}
                            activeOpacity={CONSTANTS.activeOpacity}
                            disabled={props.loading}
                            hitSlop={Styles.hitSlop5}
                            onPress={() => _handleTenure(item)}>
                            <Text style={[Styles.fontSize12, Styles.lineHeight17, props.filterId == item.filter_type ? [Styles.manropeBold, Styles.colorPrimary] : [Styles.manropeRegular, Styles.colorBlackTheme]]}>
                                {item.period}
                            </Text>
                        </TouchableOpacity>
                    )
                }} />

            {
                props.loading == true ? (
                    <View style={[Styles.flexOne, Styles.height126, Styles.center]}>
                        <ActivityIndicator color={COLORS.PRIMARY_COLOR} size={'small'} />
                    </View>
                ) : (
                    <Chart style={[Styles.fullWidth, Styles.height126]}
                        data={chartData}
                        xDomain={{ min: 0, max: xMax }}
                        yDomain={{ min: 0, max: yMax }}
                        disableGestures={false}>

                        <VerticalAxis tickCount={4}
                            theme={{
                                axis: {
                                    stroke: { color: COLORS.LIGHTISH_GREY, width: 1 }
                                },
                                labels: { visible: false },
                                ticks: { visible: false },
                                grid: {
                                    stroke: { color: COLORS.LIGHTISH_GREY, width: 1, dashArray: [5] }
                                }
                            }} />
                        <HorizontalAxis theme={{
                            axis: {
                                stroke: { color: COLORS.LIGHTISH_GREY, width: 2 }
                            }
                        }} />
                        <Area smoothing={'cubic-spline'}
                            theme={{
                                gradient: {
                                    from: { color: COLORS.DARK_GREEN, opacity: 0.5 },
                                    to: { color: COLORS.DARK_GREEN, opacity: 0 }
                                }
                            }} />
                        <Line smoothing={'cubic-spline'}
                            ref={lineRef}
                            theme={{
                                stroke: { color: COLORS.GREEN, width: 1 },
                                // scatter: {
                                //     selected: { width: 8, height: 8, rx: 8, color: COLORS.PRIMARY_COLOR },
                                // }
                            }}
                            initialTooltipIndex={0}
                            tooltipComponent={<CustomToolTip />} />
                    </Chart>
                )
            }
        </View>
    );
};
