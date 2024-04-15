/*
 *   File : order-detail.js
 *   Author URI : https://evoqins.com
 *   Description : order details screen
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, StatusBar, ScrollView, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";

// manual imports
import { CustomNavBar } from "../../Components/Header";
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { OrderCard } from "../../Components/Card";
import { _formatToRupees } from "../../../Helper/converter";
import { Chip } from "../../Components/Chip";
import { Service } from "../../../Service";

const ORDER_DETAILS = {
    "summary": {
        "order_id": 1371,
        "order_no": "FINVESTO-PN-2370",
        "name": "Invest for buying your dream home",
        "order_date": "05 Mar 2024",
        "amount": 511.51,
        "amount_text": "₹511.51",
        "type": "Withdrawal",
        "payment_status": "Success",
        "order_status": "Success",
        "icon": "https://finvesto-static-assets.s3.ap-south-1.amazonaws.com/goals/icon/house.png",
        "is_goal": true
    },
    "funds": [
        {
            "order_detail_id": 2514,
            "finvesto_order_id": "FINVESTO-MFPN-3539",
            "folio_no": "YWQ25SYEWHWSC",
            "fund_name": "Nippon India Floating Rate Fund - Growth Plan-Growth Option",
            "mf_id": 30,
            "amc": "Nippon Life India Asset Management Limited",
            "units": 3.736,
            "amount": 151.19,
            "amount_text": "₹151.19",
            "order_status": "Success",
            "transaction_id": "88165",
            "payment_date": "05 Mar 2024",
            "payment_received": "05 Mar 2024",
            "order_accepted": "05 Mar 2024",
            "portfolio_updated": "05 Mar 2024",
            "nav_date": "05 Mar 2024",
            "nav_value": 40.47,
            "nav_value_text": "₹40.47"
        },
        {
            "order_detail_id": 2513,
            "finvesto_order_id": "FINVESTO-MFPN-3538",
            "folio_no": "LQGIGAMVGTZ3X",
            "fund_name": "Nippon India Hybrid Bond Fund-Growth Plan",
            "mf_id": 25,
            "amc": "Nippon Life India Asset Management Limited",
            "units": 2.937,
            "amount": 151.74,
            "amount_text": "₹151.74",
            "order_status": "Success",
            "transaction_id": "88164",
            "payment_date": "05 Mar 2024",
            "payment_received": "05 Mar 2024",
            "order_accepted": "05 Mar 2024",
            "portfolio_updated": "05 Mar 2024",
            "nav_date": "05 Mar 2024",
            "nav_value": 51.67,
            "nav_value_text": "₹51.67"
        },
        {
            "order_detail_id": 2512,
            "finvesto_order_id": "FINVESTO-MFPN-3537",
            "folio_no": "6VIUOBSVTN4CW",
            "fund_name": "Nippon India Banking & Financial Services Fund-Growth Plan-Growth Option",
            "mf_id": 42,
            "amc": "Nippon Life India Asset Management Limited",
            "units": 0.403,
            "amount": 208.57,
            "amount_text": "₹208.57",
            "order_status": "Success",
            "transaction_id": "88163",
            "payment_date": "05 Mar 2024",
            "payment_received": "05 Mar 2024",
            "order_accepted": "05 Mar 2024",
            "portfolio_updated": "05 Mar 2024",
            "nav_date": "05 Mar 2024",
            "nav_value": 517.56,
            "nav_value_text": "₹517.56"
        }
    ]
};
     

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
        setOrderDetails(ORDER_DETAILS.summary);
        setFundsData(ORDER_DETAILS.funds);
        setScreenLoading(false);
        return;
        let is_get = false;
        let api = 'order/detail';
        let params = {
            order_id: orderId
        };

        try {
            let response = await Service(is_get, api, params);
            // console.log(api, 'response |', JSON.stringify(response));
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
                        props.isChip == true ?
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
            <View style={[Styles.backgroundColorWhite,Styles.borderWidth1, Styles.borderColorGreyishWhite, Styles.padding16, Styles.borderRadius16, Styles.marginBottom16]}>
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

                    {/* transaction id */}
                    <CardItem label={'Transaction ID'}
                        value={data.transaction_id}
                        isChip={true} />
                </View>

                <View style={[Styles.rowSpaceCenter]}>

                    {/* amount */}
                    <CardItem label={'NAV'}
                        value={data.nav_value_text} />

                    {/* units */}
                    <CardItem label={'Allocated Date'}
                        value={data.nav_date} />

                    {/* transaction id */}
                    <CardItem label={''}
                        value={''} />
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
                                <Icon name={data.payment_received != null ? 'tick' : 'clock'}
                                    size={CONSTANTS.Width20}
                                    color={data.payment_received != null ? COLORS.SUCCESS_GREEN : COLORS.ALERT_ORANGE}
                                    style={[Styles.activeZindex]} />

                                {/* vertical line */}
                                <View style={[Styles.borderLeftColorSoftPeachGrey, Styles.borderLeftWidth2, Styles.fullHeight, Styles.marginVerticalMinus2, Styles.zeroZindex]} />
                            </View>
                            <View style={[Styles.marginTop2, Styles.marginBottom16]}>
                                <Text style={[Styles.manropeRegular, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                                    Payment recieved
                                </Text>
                                <View style={[Styles.marginTop2]}>
                                    <Text style={[Styles.manropeSemiBold, Styles.colorSecondary, Styles.fontSize12, Styles.lineHeight20]}>
                                        {data.payment_received != null ? data.payment_received : '-'}
                                    </Text>
                                </View>
                            </View>
                        </View>

                        <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.flexOne]}>
                            <View style={[Styles.marginRight6, Styles.alignItemsCenter]}>
                                <Icon name={data.payment_received != null ? 'tick' : 'clock'}
                                    size={CONSTANTS.Width20}
                                    color={data.payment_received != null ? COLORS.SUCCESS_GREEN : COLORS.ALERT_ORANGE}
                                    style={[Styles.activeZindex]} />

                                {/* vertical line */}
                                <View style={[Styles.borderLeftColorSoftPeachGrey, Styles.borderLeftWidth2, Styles.fullHeight, Styles.marginVerticalMinus2, Styles.zeroZindex]} />
                            </View>
                            <View style={[Styles.marginTop2, Styles.marginBottom16, Styles.paddingRight16]}>
                                <Text style={[Styles.manropeRegular, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20, Styles.flexOne]}>
                                    Order accepted by {data.amc != null && data.amc}
                                </Text>
                                <View style={[Styles.marginTop2]}>
                                    <Text style={[Styles.manropeSemiBold, Styles.colorSecondary, Styles.fontSize12, Styles.lineHeight20]}>
                                        {data.payment_received != null ? data.payment_received : '-'}
                                    </Text>
                                </View>
                            </View>
                        </View>

                        <View style={[Styles.row, Styles.alignItemsFlexStart]}>
                            <View style={[Styles.marginRight6, Styles.alignItemsCenter]}>
                                <Icon name={data.portfolio_updated != null ? 'tick' : 'clock'}
                                    size={CONSTANTS.Width20}
                                    color={data.portfolio_updated != null ? COLORS.SUCCESS_GREEN : COLORS.ALERT_ORANGE}
                                    style={[Styles.activeZindex]} />
                            </View>
                            <View style={[Styles.marginTop2]}>
                                <Text style={[Styles.manropeRegular, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                                    Portfolio updated
                                </Text>
                                <View style={[Styles.marginTop2]}>
                                    <Text style={[Styles.manropeSemiBold, Styles.colorSecondary, Styles.fontSize12, Styles.lineHeight20]}>
                                        {data.portfolio_updated != null ? data.portfolio_updated : '-'}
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
            forceInset={CONSTANTS.forceInset}>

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