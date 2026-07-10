/*
 *   File : order-detail.js
 *   Author URI : https://evoqins.com
 *   Description : order details screen
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, StatusBar, ScrollView, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

// manual imports
import { CustomNavBar } from "../../Components/Header";
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { OrderCard } from "../../Components/Card";
import { _formatToRupees } from "../../../Helper/converter";
import { Chip } from "../../Components/Chip";
import { Service } from "../../../Service";


export default function OrderDetail(props) {

    // navigation declaration
    const navigation = useNavigation();

    // useState variables
    const [orderId, setOrderId] = useState(props.route.params.order_id);
    const [screenLoading, setScreenLoading] = useState(true);
    const [orderDetails, setOrderDetails] = useState({});
    const [fundsData, setFundsData] = useState([]);

    useEffect(() => {
        _getOrderDetails();
    }, []);

    useEffect(() => {
        setOrderId(props.route.params.order_id);
    }, [props.route.params.order_id]);

    // handling fund navigation
    const _navigateToFund = (mf_id) => {
        navigation.navigate('fundDetail', { can_invest: false, mf_id: mf_id });
    }

    // API - api to get the order details
    const _getOrderDetails = async () => {
        // setOrderDetails(ORDER_DETAILS.summary);
        // setFundsData(ORDER_DETAILS.funds);
        // setScreenLoading(false);
        // return;
        let is_get = false;
        let api = 'order/detail';
        let params = {
            order_id: orderId
        };

        try {
            let response = await Service(is_get, api, params);
            console.log(api, 'response |', JSON.stringify(response));
            if (response.status_code == 200) {
                setOrderDetails(response.data.summary);
                let is_goal = response.data.summary.is_goal;
                if (is_goal == true) {
                    setFundsData(response.data.funds);
                } else {
                    setFundsData([response.data.funds]);
                }
            }
            setScreenLoading(false);
        } catch (error) {
            // console.log(api + ' error |', error);
        }
    }

    // INLINE COMPONENT:- card item
    const CardItem = (props) => {
        return (
            <View style={[Styles.flexOne]}>
                <Text style={[Styles.manropeRegular, Styles.colorGunSmokeGrey, Styles.fontSize14, Styles.lineHeight20]}>
                    {props.label}
                </Text>
                <View style={[Styles.marginTop4, props.isChip == true && Styles.row]}>
                    {
                        (props.isChip == true && props.value != '-') ?
                            <Chip name={props.value}
                                type={3}
                                disabled={true} />
                            :
                            <Text style={[Styles.manropeBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                                {props.value}
                            </Text>
                    }
                </View>
            </View>
        )
    }

    // INLINE-COMPONENT fund card
    const FundStatusCard = ({ data, paymentStatus }) => {
        return (
            <View style={[Styles.backgroundColorWhite, Styles.borderWidth1, Styles.borderColorGreyishWhite, Styles.padding16, Styles.borderRadius16, Styles.marginBottom16]}>
                {/* name of the fund */}
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => _navigateToFund(data.mf_id)}
                    style={[Styles.marginBottom16]}>
                    <Text style={[Styles.manropeBold, Styles.colorPrimary, Styles.fontSize14, Styles.lineHeight20]}>
                        {data.fund_name}
                    </Text>
                </TouchableOpacity>

                <View style={[Styles.rowSpaceCenter, Styles.marginBottom16]}>
                    {/* amount */}
                    <CardItem label={'Amount'}
                        value={data.amount_text} />

                    {/* units */}
                    <CardItem label={'Units'}
                        value={data.units} />
                </View>

                <View style={[Styles.rowSpaceCenter, Styles.marginBottom16]}>
                    {/* transaction id */}
                    <CardItem label={'Transaction ID'}
                        value={data.transaction_id}
                        isChip={true} />

                    {/* amount */}
                    <CardItem label={'NAV'}
                        value={data.nav_value_text} />
                </View>

                <View style={[Styles.rowSpaceCenter]}>
                    {/* transaction id */}
                    <CardItem label={'Folio No'}
                        value={data.folio_number != null ? data.folio_number : '-'} />

                    {/* units */}
                    <CardItem label={'Allocated Date'}
                        value={data.nav_date} />
                </View>

                {/* transaction status */}
                {
                    paymentStatus === 'Success' &&
                    <View style={[Styles.padding16, Styles.borderRadius16, Styles.backgroundColorZircon, Styles.marginTop16]}>
                        <Text style={[Styles.manropeSemiBold, Styles.colorSecondary, Styles.fontSize14, Styles.lineHeight20]}>
                            Transaction Status
                        </Text>

                        <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.marginTop8, Styles.flexOne]}>
                            <View style={[Styles.marginRight6, Styles.alignItemsCenter]}>
                                <Icon name={data.payment_received != '-' ? 'tick' : 'clock'}
                                    size={CONSTANTS.Width20}
                                    color={data.payment_received != '-' ? COLORS.SUCCESS_GREEN : COLORS.ALERT_ORANGE}
                                    style={[Styles.activeZindex]} />

                                {/* vertical line */}
                                <View style={[Styles.borderLeftColorSoftPeachGrey, Styles.borderLeftWidth2, Styles.fullHeight, Styles.marginVerticalMinus2, Styles.zeroZindex]} />
                            </View>
                            <View style={[Styles.marginTop2, Styles.marginBottom16]}>
                                <Text style={[Styles.manropeRegular, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                                    Payment received
                                </Text>
                                <View style={[Styles.marginTop2]}>
                                    <Text style={[Styles.manropeSemiBold, Styles.colorSecondary, Styles.fontSize12, Styles.lineHeight20]}>
                                        {data.payment_received != '-' ? data.payment_received : '-'}
                                    </Text>
                                </View>
                            </View>
                        </View>

                        <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.flexOne]}>
                            <View style={[Styles.marginRight6, Styles.alignItemsCenter]}>
                                {/* This step tracks AMC acceptance (order_accepted), not the
                                    payment — it previously mirrored payment_received, so it
                                    stayed orange even when the AMC had accepted the order. */}
                                <Icon name={data.order_accepted != '-' ? 'tick' : 'clock'}
                                    size={CONSTANTS.Width20}
                                    color={data.order_accepted != '-' ? COLORS.SUCCESS_GREEN : COLORS.ALERT_ORANGE}
                                    style={[Styles.activeZindex]} />

                                {/* vertical line */}
                                <View style={[Styles.borderLeftColorSoftPeachGrey, Styles.borderLeftWidth2, Styles.fullHeight, Styles.marginVerticalMinus2, Styles.zeroZindex]} />
                            </View>
                            <View style={[Styles.marginTop2, Styles.marginBottom16, Styles.paddingRight16]}>
                                <Text style={[Styles.manropeRegular, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20, Styles.flexOne]}>
                                    Order accepted by {data.amc != '-' && data.amc}
                                </Text>
                                <View style={[Styles.marginTop2]}>
                                    <Text style={[Styles.manropeSemiBold, Styles.colorSecondary, Styles.fontSize12, Styles.lineHeight20]}>
                                        {data.order_accepted != '-' ? data.order_accepted : '-'}
                                    </Text>
                                </View>
                            </View>
                        </View>

                        <View style={[Styles.row, Styles.alignItemsFlexStart]}>
                            <View style={[Styles.marginRight6, Styles.alignItemsCenter]}>
                                <Icon name={data.portfolio_updated != '-' ? 'tick' : 'clock'}
                                    size={CONSTANTS.Width20}
                                    color={data.portfolio_updated != '-' ? COLORS.SUCCESS_GREEN : COLORS.ALERT_ORANGE}
                                    style={[Styles.activeZindex]} />
                            </View>
                            <View style={[Styles.marginTop2]}>
                                <Text style={[Styles.manropeRegular, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                                    Portfolio updated
                                </Text>
                                <View style={[Styles.marginTop2]}>
                                    <Text style={[Styles.manropeSemiBold, Styles.colorSecondary, Styles.fontSize12, Styles.lineHeight20]}>
                                        {data.portfolio_updated != '-' ? data.portfolio_updated : '-'}
                                    </Text>
                                </View>
                            </View>
                        </View>
                    </View>
                }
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
                    title={'Order details'}
                    rightIcon={null} />
            </View>

            <ScrollView style={[Styles.flexOne]}
                contentContainerStyle={[Styles.flexGrowOne]}
                showsVerticalScrollIndicator={false}
                scrollEnabled={true}
                bounces={false}
                overScrollMode={'never'}>

                {
                    (screenLoading === true) ? (
                        <View style={[Styles.flexOne, Styles.center]}>
                            <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                        </View>
                    ) : (
                        <View style={[Styles.flexOne, Styles.padding16]}>
                            <OrderCard data={orderDetails}
                                type={1}
                                isDetails={true} />

                            {/* fund card datas */}
                            <FlatList data={fundsData}
                                keyExtractor={(item, i) => `key-${i}`}
                                showsVerticalScrollIndicator={false}
                                ListHeaderComponent={() => {
                                    return (
                                        <View style={[Styles.paddingVertical8]}>
                                            <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize18, Styles.lineHeight24]}>
                                                {fundsData.length > 1 ? 'Funds' : 'Fund'}({fundsData.length})
                                            </Text>
                                        </View>
                                    )
                                }}
                                renderItem={({ item, index }) => {
                                    return (
                                        <FundStatusCard paymentStatus={orderDetails.payment_status}
                                            data={item} />
                                    )
                                }} />
                        </View>
                    )
                }
            </ScrollView>
        </SafeAreaView>
    )
}