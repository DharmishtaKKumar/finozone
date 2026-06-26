/*
 *   File : area.js
 *   Author URI : https://evoqins.com
 *   Description : component for area charts
 *   Integrations : react-native-gifted-charts
 *   Version : v1.2
 */

import React, { memo, useEffect, useMemo, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';

import { COLORS, CONSTANTS, Styles } from "../../../Theme";

export default memo(AreaChart);
function AreaChart(props) {

    const [tenureCode, setTenureCode] = useState(props.filterData?.[0]?.period);
    const [returnsPercentage, setReturnsPercentage] = useState(props.filterData?.[0]?.returns_percentage);

    useEffect(() => {
        const idx = props.filterData.findIndex((item) => item.filter_type == props.filterId);
        if (idx !== -1) {
            setTenureCode(props.filterData[idx].period);
            setReturnsPercentage(props.filterData[idx].returns_percentage);
        }
    }, [props.filterId, props.filterData]);

    // gifted-charts needs a flat array of { value, index }. The parent still passes
    // the legacy [{ x, y, price, date }, ...] shape — convert here and derive labels.
    const { chartPoints, labels, minYAxis } = useMemo(() => {
        const raw = Array.isArray(props.data) ? props.data : [];
        if (raw.length < 2) {
            return { chartPoints: [], labels: [], minYAxis: 0 };
        }
        const points = raw.map((d, i) => ({ value: Number(d.y) || 0, index: i }));
        const lbls = raw.map((d) => d.date);
        const minY = Math.min(...points.map((p) => p.value)) - 4;
        return { chartPoints: points, labels: lbls, minYAxis: minY };
    }, [props.data]);

    const chartWidth = CONSTANTS.Width328;
    const initialSpacing = CONSTANTS.Width4;
    const endSpacing = CONSTANTS.Width12; // right-side breathing room so the last point isn't clipped by the overflow:hidden wrapper
    const spacing = chartPoints.length > 1
        ? (chartWidth - initialSpacing - endSpacing) / (chartPoints.length - 1)
        : 0;

    const _getTenureText = (id) => {
        switch (id) {
            case '1M': return '1 month';
            case '3M': return '3 months';
            case '6M': return '6 months';
            case '1Y': return '1 year';
            case '3Y': return '3 years';
            case '5Y': return '5 years';
            case 'All': return 'life time';
            default: return '';
        }
    };

    const _handleTenure = (item) => {
        if (item.filter_type != props.filterId) {
            props.handleFilter(item.filter_type);
        }
    };

    return (
        <View style={[Styles.backgroundColorWhite, Styles.borderRadius16, Styles.padding16]}>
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

            <FlatList data={props.filterData}
                bounces={false}
                overScrollMode={'never'}
                horizontal={true}
                keyExtractor={(item, i) => `key-${i}`}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={[Styles.paddingLeft6, Styles.marginBottom30]}
                renderItem={({ item }) => (
                    <TouchableOpacity style={[Styles.row, Styles.paddingVertical5, Styles.paddingHorizontal8, Styles.marginRight12, tenureCode == item.period && Styles.borderWidth1, Styles.borderRadius8, Styles.borderColorLiteRed]}
                        activeOpacity={CONSTANTS.activeOpacity}
                        disabled={props.loading}
                        hitSlop={Styles.hitSlop5}
                        onPress={() => _handleTenure(item)}>
                        <Text style={[Styles.fontSize12, Styles.lineHeight17, props.filterId == item.filter_type ? [Styles.manropeBold, Styles.colorPrimary] : [Styles.manropeRegular, Styles.colorBlackTheme]]}>
                            {item.period}
                        </Text>
                    </TouchableOpacity>
                )} />

            {
                props.loading == true ? (
                    <View style={[Styles.flexOne, Styles.height126, Styles.center]}>
                        <ActivityIndicator color={COLORS.PRIMARY_COLOR} size={'small'} />
                    </View>
                ) : chartPoints.length === 0 ? (
                    <View style={[Styles.flexOne, Styles.height126, Styles.center]}>
                        <Text style={[Styles.manropeRegular, Styles.colorGunSmokeGrey, Styles.fontSize12]}>
                            No data found
                        </Text>
                    </View>
                ) : (
                    <View style={{ width: '100%', height: CONSTANTS.Width164, overflow: 'hidden' }}>
                        <LineChart
                            data={chartPoints}
                            areaChart
                            curved={false}
                            color={COLORS.GREEN}
                            startFillColor={COLORS.DARK_GREEN}
                            endFillColor={COLORS.WHITE}
                            startOpacity={0.5}
                            endOpacity={0}
                            width={chartWidth}
                            height={CONSTANTS.Width164 - 10}
                            spacing={spacing}
                            initialSpacing={initialSpacing}
                            adjustToWidth={false}
                            endSpacing={endSpacing}
                            noOfSections={4}
                            noOfVerticalLines={0}
                            hideYAxisText={true}
                            showYAxisIndices={false}
                            showXAxisIndices={false}
                            yAxisOffset={minYAxis}
                            xAxisColor="transparent"
                            yAxisColor="transparent"
                            hideDataPoints
                            pointerConfig={{
                                pointerStripHeight: CONSTANTS.Width164 - 10,
                                pointerStripColor: COLORS.PRIMARY_COLOR,
                                pointerStripWidth: 1,
                                radius: 4,
                                activatePointersOnLongPress: false,
                                autoAdjustPointerLabelPosition: true,
                                showPointerStrip: true,
                                showPointer: true,
                                persistPointer: true,
                                initialPointerIndex: Math.max(0, chartPoints.length - 1),
                                // Without a delay the initial pointer is placed during mount, before the
                                // chart's SVG layout is final — so the strip/dot get positioned against
                                // stale layout and end up clipped (only the auto-clamped label shows).
                                // Deferring to after first paint makes the dot + strip render correctly.
                                // (showPointerInitially is not supported in this lib version; initialPointerIndex drives it.)
                                initialPointerAppearDelay: 300,
                                pointerLabelWidth: CONSTANTS.Width150,
                                pointerLabelHeight: CONSTANTS.Width120,
                                pointerComponent: () => (
                                    <View style={[Styles.center, {
                                        backgroundColor: COLORS.WHITE,
                                        height: 12,
                                        width: 12,
                                        borderRadius: 6,
                                        shadowColor: '#000',
                                        shadowOffset: { width: 0, height: 1 },
                                        shadowOpacity: 0.2,
                                        shadowRadius: 2,
                                        elevation: 3,
                                    }]}>
                                        <View style={{
                                            height: 8,
                                            width: 8,
                                            backgroundColor: COLORS.GREEN,
                                            borderRadius: 4,
                                        }} />
                                    </View>
                                ),
                                pointerLabelComponent: (items) => {
                                    const [item1] = items;
                                    const idx = item1?.index ?? 0;
                                    const labelW = CONSTANTS.Width150;
                                    // Edge clamping is handled by autoAdjustPointerLabelPosition (it pins
                                    // the label just right of the dot near the left edge and just left of it
                                    // near the right edge). Don't also shift via translateX here — the two
                                    // adjustments stack and over-shift the label at both ends.
                                    return (
                                        <View style={[Styles.backgroundColorWhite, Styles.borderRadius4, Styles.paddingHorizontal8, Styles.paddingVertical5, Styles.center, {
                                            shadowColor: '#000',
                                            shadowOffset: { width: 0, height: 1 },
                                            shadowOpacity: 0.2,
                                            shadowRadius: 2,
                                            elevation: 3,
                                            width: labelW,
                                        }]}>
                                            <Text style={[Styles.fontSize11, Styles.manropeRegular, Styles.colorBlackTheme]}>
                                                NAV ₹{item1?.value} ({labels[idx] ?? '-'})
                                            </Text>
                                        </View>
                                    );
                                },
                            }}
                        />
                    </View>
                )
            }
        </View>
    );
};
