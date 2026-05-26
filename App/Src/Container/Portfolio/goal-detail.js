/*
 *   File : goal-detail.js
 *   Author URI : https://evoqins.com
 *   Description : goal details screen of holdings
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, StatusBar, ScrollView, FlatList, TouchableOpacity, ActivityIndicator, Image } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

// manual imports
import { CustomNavBar } from "../../Components/Header";
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { _formatToRupees } from "../../../Helper/converter";
import { Service } from "../../../Service";
import { LineButton, PrimaryButton } from "../../Components/Button";

export default function GoalDetail(props) {

    // navigation declaration
    const navigation = useNavigation();

    // useState variables
    const [screenLoader, setScreenLoader] = useState(true);
    const [data, setData] = useState({});
    const [summary, setSummary] = useState({});
    const [investedFunds, setInvestedFunds] = useState([]);

    useEffect(() => {
        _getHoldingDetails();
    }, []);

    // handling redeem now
    const _handleRedeem = () => {
        navigation.navigate('redeem', {
            id: data.goal_id,
            type: 'Goal',
        });
    }

    // handling invest more
    const _handleInvestMore = () => {
        if (data.type == 'Goal') {
            navigation.navigate('invest-more-goal', { id: data.goal_id });
        } else {
            let mf_data = {
                id: data.basket_id,
                flow: 'BASKET',
                type: 'REINVEST',
                available_investments: {
                    sip_invest: true,
                    lumpsum_invest: true,
                }
            };
            navigation.navigate('direct-investment', { data: mf_data });
        }
    }

    // amount converter function
    function _formatAmount(val) {
        let value = Math.floor(val * 100) / 100;     // rounds value to two decimal places
        value = value.toString().split('.');

        var lastThree = value[0].substring(value[0].length - 3);
        var otherNumbers = value[0].substring(0, value[0].length - 3);
        var decimalValue = '';
        if (Number(val) < 1000000) {
            decimalValue = (value[1] != undefined) ? Number('0.' + value[1]).toFixed(2).replace(/^0+/, '') : '.00';
        }

        if (otherNumbers != '' && otherNumbers != '-')
            lastThree = ',' + lastThree;

        var res = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree + decimalValue;
        return res;
    };

    // API - api to get the holdings details
    const _getHoldingDetails = async () => {
        let api = 'dashboard/goal';
        let is_get = false;
        let params = {
            goal_id: props.route.params.id
        };

        try {
            setScreenLoader(true);
            let response = await Service(is_get, api, params);
            console.log(api, 'response |', JSON.stringify(response), params);
            if (response.status_code == 200) {
                let { data } = response;
                setData(data);
                setSummary(data.summary);
                setInvestedFunds(data.funds);
            }
            setScreenLoader(false);
        } catch (err) {
            setScreenLoader(false);
            console.log('err', err);
        }
    }

    // INLINE COMPONENT:- card item
    const CardItem = (card_props) => {
        return (
            <View style={[Styles.minWidthFull33, Styles.marginBottom16]}>
                <Text style={[Styles.manropeRegular, Styles.colorSecondary, Styles.fontSize14, Styles.lineHeight20]}>
                    {card_props.label}
                </Text>
                <View style={[Styles.marginTop4, Styles.rowCenter]}>
                    <Text style={[Styles.manropeBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20, card_props.valueStyle && card_props.valueStyle]}>
                        {card_props.value}
                    </Text>
                    <Text style={[Styles.manropeBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20, Styles.marginLeft10, card_props.secondValueStyle && card_props.secondValueStyle]}>
                        {card_props.secondValue}
                    </Text>
                </View>
            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
            edges= {CONSTANTS.edges}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.WHITE} />

            {/* navigation bar */}
            <View style={[Styles.paddingHorizontal16]}>
                <CustomNavBar navigationEnabled={true}
                    title={'Portfolio detail'}
                    rightIcon={null} />
            </View>

            {
                screenLoader == true ? (
                    <View style={[Styles.flexOne, Styles.center]}>
                        <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                    </View>
                ) : (
                    <View style={[Styles.flexOne, Styles.paddingHorizontal16]}>
                        <ScrollView style={[Styles.flexOne]}
                            contentContainerStyle={[Styles.paddingBottom32]}
                            showsVerticalScrollIndicator={false}
                            scrollEnabled={true}
                            bounces={false}
                            overScrollMode={'never'}>

                            <View style={[Styles.padding16, Styles.backgroundColorWhite, Styles.borderRadius16, Styles.borderWidth1, Styles.borderColorGreyishWhite, Styles.boxShadow]}>
                                <View style={[Styles.row, Styles.spaceBetween, Styles.marginBottom24]}>
                                    <Text style={[Styles.manropeBold, Styles.colorBlackTheme, Styles.fontSize18, Styles.lineHeight22, Styles.flexOne]}>
                                        {data.name}
                                    </Text>
                                    <Image source={{ uri: data.icon }}
                                        style={[Styles.heightWidth44]}
                                        resizeMode='contain' />
                                </View>

                                <View style={[Styles.row, Styles.flexWrap]}>

                                    {/* current amount */}
                                    <CardItem label={'Curr. amount'}
                                        value={`₹${_formatAmount(summary.current_amount)}`} />

                                    {/* invested amount */}
                                    <CardItem label={'Invt. amount'}
                                        value={`₹${_formatAmount(summary.invested_amount)}`} />

                                    {/* xirr */}
                                    <CardItem label={'XIRR'}
                                        value={summary.xirr_text} />

                                    {/* achieved */}
                                    {
                                        (summary.achieved) &&
                                        <CardItem label={'Achieved'}
                                            value={summary.achieved} />
                                    }

                                    {/* monthly SIP */}
                                    {
                                        summary.monthly_sip != null &&
                                        <CardItem label={'Monthly SIP'}
                                            value={summary.monthly_sip} />
                                    }

                                    {/* p&l */}
                                    <CardItem label={'P&L'}
                                        value={summary.returns_amount_text}
                                        valueStyle={[Styles.manropeBold, summary.returns_amount == 0 ? Styles.colorBlackTheme : summary.returns_amount > 0 ? Styles.colorSuccessGreen : Styles.colorRed]} />

                                    <CardItem label={'P&L %'}
                                        secondValue={summary.returns_percentage_text}
                                        secondValueStyle={[Styles.manropeBold, summary.returns_percentage == 0 ? Styles.colorBlackTheme : summary.returns_percentage > 0 ? Styles.colorSuccessGreen : Styles.colorRed]} />


                                </View>
                            </View>

                            {/* processing amount card */}
                            {
                                summary.processing_amount?.total != undefined && summary.processing_amount.total > 0 &&
                                <View style={[Styles.padding16, Styles.backgroundColorWhite, Styles.borderRadius8, Styles.marginTop16, Styles.borderColorGreyishWhite, Styles.borderWidth1, Styles.boxShadow]}>
                                    <View style={[Styles.paddingBottom8]}>
                                        <Text style={[Styles.fontSize16, Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.lineHeight20]}>
                                            Processing amount
                                        </Text>
                                    </View>

                                    <Text style={[Styles.manropeBold, Styles.fontSize18, Styles.lineHeight24, Styles.colorGreen]}>
                                        {summary.processing_amount.total_text}
                                    </Text>

                                    {
                                        summary.processing_amount.purchase_amount > 0 &&
                                        <View style={[Styles.row, Styles.spaceBetween, Styles.marginTop8]}>
                                            <Text style={[Styles.manropeRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorSecondaryGrey]}>
                                                Purchase amount
                                            </Text>
                                            <Text style={[Styles.fontSize14, Styles.manropeSemiBold, Styles.lineHeight24, Styles.colorBlackTheme]}>
                                                {summary.processing_amount.purchase_amount_text}
                                            </Text>
                                        </View>
                                    }

                                    {
                                        summary.processing_amount.withdraw_amount > 0 &&
                                        <View style={[Styles.row, Styles.spaceBetween, Styles.marginTop8]}>
                                            <Text style={[Styles.manropeRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorSecondaryGrey]}>
                                                Withdraw amount
                                            </Text>
                                            <Text style={[Styles.fontSize14, Styles.manropeSemiBold, Styles.lineHeight24, Styles.colorBlackTheme]}>
                                                {summary.processing_amount.withdraw_amount_text}
                                            </Text>
                                        </View>
                                    }

                                    <View style={[Styles.padding8, Styles.backgroundColorGreyWhite, Styles.borderRadius8, Styles.marginTop16]}>
                                        <View style={[Styles.row]}>
                                            <Icon name={'info'}
                                                size={CONSTANTS.Width19}
                                                color={COLORS.THEME_BLACK}
                                                style={[Styles.paddingHorizontal8]} />
                                            <View style={[Styles.Width245]}>
                                                <Text style={[Styles.fontSize14, Styles.manropeBold, Styles.lineHeight20, Styles.colorSecondaryGrey]}>
                                                    Wait for Today + 5 days to get reflected in your account.
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            }

                            <View style={[Styles.marginTop24, Styles.marginBottom16]}>
                                <Text style={[Styles.manropeSemiBold, Styles.fontSize18, Styles.lineHeight24, Styles.colorBlackTheme]}>
                                    Investment fund detail
                                </Text>
                            </View>

                            <View style={[Styles.padding16, Styles.backgroundColorWhite, Styles.borderRadius16, Styles.borderWidth1, Styles.borderColorGreyishWhite, Styles.boxShadow]}>
                                <View style={[Styles.rowSpaceCenter, Styles.marginBottom8]}>
                                    <View style={[Styles.width120]}>
                                        <Text style={[Styles.manropeSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlackTheme]}>
                                            Fund name
                                        </Text>
                                    </View>
                                    <View style={[Styles.flexTwo, Styles.rowCenter]}>
                                        <View style={[Styles.flexOne, Styles.center, Styles.paddingLeft6]}>
                                            <Text style={[Styles.manropeSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlackTheme, Styles.marginRight16]}>
                                                Allocation
                                            </Text>
                                        </View>
                                        <View style={[Styles.flexOne, Styles.center]}>
                                            <Text style={[Styles.manropeSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlackTheme]}>
                                                Amount
                                            </Text>
                                        </View>
                                    </View>
                                </View>

                                {/* invested funds */}
                                <FlatList data={investedFunds}
                                    keyExtractor={(item, i) => `key-${i}`}
                                    bounces={false}
                                    overScrollMode={'never'}
                                    showsVerticalScrollIndicator={false}
                                    renderItem={({ item, index }) => {
                                        return (
                                            <View style={[Styles.rowSpaceCenter, index != investedFunds.length - 1 && Styles.marginBottom16]}>
                                                <View style={[Styles.width120]}>
                                                    <Text style={[Styles.manropeRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlackTheme]}>
                                                        {item.scheme_name}
                                                    </Text>
                                                </View>
                                                <View style={[Styles.flexTwo, Styles.rowCenter]}>
                                                    <View style={[Styles.flexOne, Styles.center, Styles.paddingLeft6]}>
                                                        <Text style={[Styles.manropeRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlackTheme, Styles.marginRight16]}>
                                                            {item.allocation}%
                                                        </Text>
                                                    </View>

                                                    <View style={[Styles.flexOne, Styles.center]}>
                                                        <Text style={[Styles.manropeRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlackTheme]}>
                                                            ₹{_formatToRupees(item.invested_amount)}
                                                        </Text>
                                                    </View>
                                                </View>
                                            </View>
                                        )
                                    }} />
                            </View>
                        </ScrollView>

                        {/* redeem and invest more buttons */}
                        <View style={[Styles.row, Styles.spaceBetween, Styles.backgroundColorWhite, Styles.paddingTop16, Styles.bottom24]}>
                            <View style={[Styles.flexTwo, Styles.marginRight16]}>
                                <LineButton label={'Redeem now'}
                                    color={COLORS.PRIMARY_COLOR}
                                    disabled={summary.current_amount <= 0}
                                    btnTextStyle={[Styles.manropeBold, summary.current_amount <= 0 && Styles.opacity50]}
                                    onPress={_handleRedeem} />
                            </View>

                            <View style={[Styles.flexTwo]}>
                                <PrimaryButton type={2}
                                    label='Invest more'
                                    loading={false}
                                    onPress={_handleInvestMore} />
                            </View>
                        </View>
                    </View>
                )
            }
        </SafeAreaView>
    )
}