/*
 *   File : order.js
 *   Author URI : https://evoqins.com
 *   Description : orders listing screen
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, StatusBar, ScrollView, TouchableOpacity, SectionList, ActivityIndicator } from 'react-native';
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";

// manual imports
import { CustomNavBar } from "../../Components/Header";
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { OrderCard } from "../../Components/Card";
import { Service } from "../../../Service";
import { ListEmptyComponent } from "../../Components/ListEmptyComponent";

const TABS_DATA = [
    {
        id: 1,
        name: 'Goal level',
        disabled: false,
    },
    {
        id: 2,
        name: 'Fund level',
        disabled: false,
    }
];

const GOAL_ORDERS = [
    {
        "title": "Today",
        "data": [
            {
                "order_id": 1371,
                "order_no": "FINVESTO-PN-2370",
                "name": "Invest for buying your dream home",
                "order_date": "05 Mar 2024",
                "amount": 511.51,
                "amount_text": "₹511.51",
                "icon": "https://finvesto-static-assets.s3.ap-south-1.amazonaws.com/goals/icon/house.png",
                "type": "Withdrawal",
                "nav": null,
                "units_allocated_on": null,
                "payment_status": "Success",
                "order_status": "Success",
                "failure_reason": null,
                "is_goal": true
            }
        ]
    },
    {
        "title": "Yesterday",
        "data": [
            {
                "order_id": 1370,
                "order_no": "FINVESTO-PN-2369",
                "name": "Invest for buying your dream home",
                "order_date": "04 Mar 2024",
                "amount": 510.39,
                "amount_text": "₹510.39",
                "icon": "https://finvesto-static-assets.s3.ap-south-1.amazonaws.com/goals/icon/house.png",
                "type": "Withdrawal",
                "nav": null,
                "units_allocated_on": null,
                "payment_status": "Success",
                "order_status": "Success",
                "failure_reason": null,
                "is_goal": true
            }
        ]
    },
    {
        "title": "29 Feb 2024",
        "data": [
            {
                "order_id": 1363,
                "order_no": "FINVESTO-PN-2362",
                "name": "Invest for buying your dream home",
                "order_date": "29 Feb 2024",
                "amount": 5000.0,
                "amount_text": "₹5,000.0",
                "icon": "https://finvesto-static-assets.s3.ap-south-1.amazonaws.com/goals/icon/house.png",
                "type": "SIP",
                "nav": null,
                "units_allocated_on": null,
                "payment_status": "Success",
                "order_status": "Processing",
                "failure_reason": null,
                "is_goal": true
            },
            {
                "order_id": 1361,
                "order_no": "FINVESTO-PN-2360",
                "name": "Invest for buying your dream home",
                "order_date": "29 Feb 2024",
                "amount": 5000.0,
                "amount_text": "₹5,000.0",
                "icon": "https://finvesto-static-assets.s3.ap-south-1.amazonaws.com/goals/icon/house.png",
                "type": "SIP",
                "nav": null,
                "units_allocated_on": null,
                "payment_status": "Success",
                "order_status": "Processing",
                "failure_reason": null,
                "is_goal": true
            },
            {
                "order_id": 1362,
                "order_no": "FINVESTO-PN-2361",
                "name": "Invest for emergency funds",
                "order_date": "29 Feb 2024",
                "amount": 50000.0,
                "amount_text": "₹50,000.0",
                "icon": "https://finvesto-static-assets.s3.ap-south-1.amazonaws.com/goals/icon/emergency.png",
                "type": "SIP",
                "nav": null,
                "units_allocated_on": null,
                "payment_status": "Success",
                "order_status": "Processing",
                "failure_reason": null,
                "is_goal": true
            }
        ]
    },
    {
        "title": "31 Jan 2024",
        "data": [
            {
                "order_id": 1309,
                "order_no": "FINVESTO-PN-2308",
                "name": "Invest for buying your dream home",
                "order_date": "31 Jan 2024",
                "amount": 50000.0,
                "amount_text": "₹50,000.0",
                "icon": "https://finvesto-static-assets.s3.ap-south-1.amazonaws.com/goals/icon/house.png",
                "type": "Lumpsum",
                "nav": null,
                "units_allocated_on": null,
                "payment_status": "Success",
                "order_status": "Success",
                "failure_reason": null,
                "is_goal": true
            },
            {
                "order_id": 1308,
                "order_no": "FINVESTO-PN-2307",
                "name": "Invest for emergency funds",
                "order_date": "31 Jan 2024",
                "amount": 250000.0,
                "amount_text": "₹2,50,000.0",
                "icon": "https://finvesto-static-assets.s3.ap-south-1.amazonaws.com/goals/icon/emergency.png",
                "type": "Lumpsum",
                "nav": null,
                "units_allocated_on": null,
                "payment_status": "Success",
                "order_status": "Success",
                "failure_reason": null,
                "is_goal": true
            },
            {
                "order_id": 1307,
                "order_no": "FINVESTO-PN-2306",
                "name": "Invest for emergency funds",
                "order_date": "31 Jan 2024",
                "amount": 250000.0,
                "amount_text": "₹2,50,000.0",
                "icon": "https://finvesto-static-assets.s3.ap-south-1.amazonaws.com/goals/icon/emergency.png",
                "type": "Lumpsum",
                "nav": null,
                "units_allocated_on": null,
                "payment_status": "Failed",
                "order_status": "Failed",
                "failure_reason": "Provider is not supported for cardless emi",
                "is_goal": true
            },
            {
                "order_id": 1306,
                "order_no": "FINVESTO-PN-2305",
                "name": "Invest for buying your dream home",
                "order_date": "31 Jan 2024",
                "amount": 80000.0,
                "amount_text": "₹80,000.0",
                "icon": "https://finvesto-static-assets.s3.ap-south-1.amazonaws.com/goals/icon/house.png",
                "type": "Lumpsum",
                "nav": null,
                "units_allocated_on": null,
                "payment_status": "Success",
                "order_status": "Success",
                "failure_reason": null,
                "is_goal": true
            }
        ]
    }
];

const MF_ORDERS = [
    {
        "title": "Yesterday",
        "data": [
            {
                "order_id": 1369,
                "order_no": "FINVESTO-PN-2368",
                "name": "ICICI Prudential Nifty Next 50 Index Fund - Growth",
                "order_date": "04 Mar 2024",
                "amount": 5428.72,
                "amount_text": "₹5,428.72",
                "icon": null,
                "type": "Withdrawal",
                "nav": null,
                "units_allocated_on": "04 Mar 2024",
                "payment_status": "Success",
                "order_status": "Success",
                "failure_reason": null,
                "is_goal": false
            }
        ]
    },
    {
        "title": "29 Feb 2024",
        "data": [
            {
                "order_id": 1364,
                "order_no": "FINVESTO-PN-2363",
                "name": "Nippon India Banking & Financial Services Fund-Growth Plan-Growth Option",
                "order_date": "29 Feb 2024",
                "amount": 7000.0,
                "amount_text": "₹7,000.0",
                "icon": null,
                "type": "SIP",
                "nav": null,
                "units_allocated_on": null,
                "payment_status": "Success",
                "order_status": "Processing",
                "failure_reason": null,
                "is_goal": false
            }
        ]
    },
    {
        "title": "31 Jan 2024",
        "data": [
            {
                "order_id": 1316,
                "order_no": "FINVESTO-PN-2315",
                "name": "IDBI Hybrid Equity Fund IDCW Regular",
                "order_date": "31 Jan 2024",
                "amount": 6000.0,
                "amount_text": "₹6,000.0",
                "icon": null,
                "type": "SIP",
                "nav": null,
                "units_allocated_on": null,
                "payment_status": "Failed",
                "order_status": "Failed",
                "failure_reason": "Your payment didn't go through as it was declined by the bank. Try another payment method or contact your bank.",
                "is_goal": false
            },
            {
                "order_id": 1315,
                "order_no": "FINVESTO-PN-2314",
                "name": "IDBI Hybrid Equity Fund IDCW Regular",
                "order_date": "31 Jan 2024",
                "amount": 0.0,
                "amount_text": "₹0.0",
                "icon": null,
                "type": "SIP",
                "nav": null,
                "units_allocated_on": null,
                "payment_status": "Failed",
                "order_status": "Failed",
                "failure_reason": null,
                "is_goal": false
            },
            {
                "order_id": 1314,
                "order_no": "FINVESTO-PN-2313",
                "name": "ICICI Prudential Nifty Next 50 Index Fund - Growth",
                "order_date": "31 Jan 2024",
                "amount": 5000.0,
                "amount_text": "₹5,000.0",
                "icon": null,
                "type": "SIP",
                "nav": "₹48.2",
                "units_allocated_on": "31 Jan 2024",
                "payment_status": "Success",
                "order_status": "Success",
                "failure_reason": null,
                "is_goal": false
            }
        ]
    }
];

export default function Orders(props) {

    // navigation declaration
    const navigation = useNavigation();

    // useStates variables
    const [selectedTab, setSelectedTab] = useState(props.route.params?.fund_tab == true ? 2 : 1);
    const [sectionsData, setSectionsData] = useState([]);
    const [screenLoading, setScreenLoading] = useState(true);

    useEffect(() => {
        _getOrders();
    }, [selectedTab]);

    // handling tab press
    const _selectTab = (id) => {
        setSelectedTab(id);
    }

    // handling investment if user is not logged in
    const _handleInvestment = () => {
        if (selectedTab == 1) {
            navigation.navigate('life-goals-stack');
        } else {
            navigation.navigate('explore-stack');
        }
    }

    // API - api to get the orders
    const _getOrders = async () => {

        if (selectedTab == 1) {
            setSectionsData(GOAL_ORDERS);
        } else {
            setSectionsData(MF_ORDERS);
        }
        setScreenLoading(false);

        return;
        
        let is_get = false;
        let api = 'order/list';
        let params = {
            is_goal: selectedTab == 1 ? true : false
        };

        try {
            setScreenLoading(true);
            let response = await Service(is_get, api, params);
            // console.log(api + ' response |', JSON.stringify(response));
            if (response.status_code == 200) {
                setSectionsData(response.data);
            } else if (response.status_code == 400) {
                setSectionsData([]);
            }
            setScreenLoading(false);
        } catch (error) {
            // console.log(api + ' error |', error);
            setScreenLoading(false);
        }
    }

    // INLINE-COMPONENT - custom tab for goals and funds
    const CustomTab = (tab_props) => {
        return (
            <View style={[Styles.paddingHorizontal16, Styles.rowCenter, Styles.backgroundColorWhite]}>
                {
                    tab_props.tabs.map((item, index) => {
                        return (
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                key={index}
                                style={[Styles.flexTwo, Styles.paddingVertical16, Styles.alignItemsCenter]}
                                onPress={() => _selectTab(item.id)}>
                                {/* goal and fund level */}
                                <View style={[item.id == selectedTab && [Styles.borderBottomColorPrimary, Styles.borderBottomWidth2]]}>
                                    <Text style={[Styles.fontSize14, Styles.alignSelfCenter, Styles.lineHeight20, Styles.textAlignCenter, Styles.paddingBottom8, item.id == selectedTab ? [Styles.manropeSemiBold, Styles.colorBlackTheme] : [Styles.manropeRegular, Styles.colorGunSmokeGrey]]}>
                                        {item.name}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        )
                    })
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
                    title={'Orders'}
                    rightIcon={null} />
            </View>

            {/* custom tab */}
            <CustomTab tabs={TABS_DATA} />

            <ScrollView style={[Styles.flexOne]}
                contentContainerStyle={[Styles.flexGrowOne]}
                showsVerticalScrollIndicator={false}
                scrollEnabled={true}
                bounces={false}
                overScrollMode={'never'}>
                {
                    screenLoading == true ? (
                        <View style={[Styles.flexOne, Styles.center]}>
                            <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                        </View>
                    ) : (
                        <SectionList sections={sectionsData}
                            keyExtractor={(item, i) => `key-${i}`}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={[Styles.paddingHorizontal16, Styles.backgroundColorWhite]}
                            renderSectionHeader={({ section: { title } }) => {
                                return (
                                    <View style={[Styles.marginBottom8]}>
                                        {/* date */}
                                        <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize18, Styles.lineHeight24]}>
                                            {title}
                                        </Text>
                                    </View>
                                )
                            }}
                            renderItem={({ item, index }) => {
                                return (
                                    <OrderCard data={item}
                                        type={selectedTab}
                                        isDetails={false} />
                                )
                            }}
                            //No data component
                            ListEmptyComponent={() => {
                                return (
                                    <View style={[Styles.alignItemsCenter, Styles.paddingTop32]}>
                                        <ListEmptyComponent type={1}
                                            image={require('../../../Assets/images/empty_order.png')}
                                            text='No orders found'
                                            description='There is nothing to show right now  '
                                            label='Start investing'
                                            onPress={() => _handleInvestment()}
                                        />
                                    </View>
                                )
                            }}
                        />
                    )
                }
            </ScrollView>
        </SafeAreaView>
    )
}