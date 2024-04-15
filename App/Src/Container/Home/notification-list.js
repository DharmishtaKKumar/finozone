/*
 *   File : notification-list.js
 *   Author URI : https://evoqins.com
 *   Description : Notifications list Screen
 *   Integrations : null
 *   Version : v1.1
 */
import React, { useEffect, useState } from "react";
import { View, SafeAreaView, Text, FlatList, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";

// manual imports
import { Styles, COLORS } from "../../../Theme";
import { CustomNavBar } from "../../Components/Header";
import { NotificationCard } from "../../Components/Card";
import { Service } from "../../../Service";
import { ListEmptyComponent } from "../../Components/ListEmptyComponent";

const NOTIFICATIONS_DATA = [
    {
        "notification_id": 1567,
        "message": "Withdrawal of ₹511.51 from Invest for buying your dream home processed successfully.",
        "is_read": false,
        "is_general": false,
        "created": "05 Mar 2024 09:45 AM",
        "image": "https://mira-static-assets.s3.ap-south-1.amazonaws.com/goals/Banner/house_banner.png",
        "is_goal": true,
        "extra_data": "1371",
        "notification_type": 1,
        "order_status": "Successful"
    },
    {
        "notification_id": 1566,
        "message": "Withdrawal order of ₹511.51 from Invest for buying your dream home has been placed.",
        "is_read": false,
        "is_general": false,
        "created": "05 Mar 2024 09:44 AM",
        "image": "https://mira-static-assets.s3.ap-south-1.amazonaws.com/goals/Banner/house_banner.png",
        "is_goal": true,
        "extra_data": "1371",
        "notification_type": 1,
        "order_status": "Successful"
    },
    {
        "notification_id": 1565,
        "message": "Withdrawal of ₹510.39 from Invest for buying your dream home processed successfully.",
        "is_read": false,
        "is_general": false,
        "created": "04 Mar 2024 03:54 PM",
        "image": "https://mira-static-assets.s3.ap-south-1.amazonaws.com/goals/Banner/house_banner.png",
        "is_goal": true,
        "extra_data": "1370",
        "notification_type": 1,
        "order_status": "Successful"
    },
    {
        "notification_id": 1564,
        "message": "Withdrawal order of ₹510.39 from Invest for buying your dream home has been placed.",
        "is_read": false,
        "is_general": false,
        "created": "04 Mar 2024 03:53 PM",
        "image": "https://mira-static-assets.s3.ap-south-1.amazonaws.com/goals/Banner/house_banner.png",
        "is_goal": true,
        "extra_data": "1370",
        "notification_type": 1,
        "order_status": "Successful"
    },
    {
        "notification_id": 1563,
        "message": "Withdrawal of ₹5,428.72 from ICICI Prudential Nifty Next 50 Index Fund - Growth processed successfully.",
        "is_read": false,
        "is_general": false,
        "created": "04 Mar 2024 03:53 PM",
        "image": null,
        "is_goal": false,
        "extra_data": "1369",
        "notification_type": 1,
        "order_status": "Successful"
    },
    {
        "notification_id": 1530,
        "message": "Units allocation failed for your investment in - IDBI Hybrid Equity Fund IDCW Regular",
        "is_read": true,
        "is_general": false,
        "created": "01 Feb 2024 10:48 AM",
        "image": null,
        "is_goal": false,
        "extra_data": "1315",
        "notification_type": 1,
        "order_status": "Failed"
    },
    {
        "notification_id": 1517,
        "message": "Payment of ₹ 6,000 made for IDBI Hybrid Equity Fund IDCW Regular failed due to None",
        "is_read": true,
        "is_general": false,
        "created": "01 Feb 2024 10:48 AM",
        "image": null,
        "is_goal": false,
        "extra_data": "1315",
        "notification_type": 1,
        "order_status": "Failed"
    },
    {
        "notification_id": 1518,
        "message": "Payment of ₹6,000 made for IDBI Hybrid Equity Fund IDCW Regular failed due to Your payment didn't go through as it was declined by the bank. Try another payment method or contact your bank.",
        "is_read": true,
        "is_general": false,
        "created": "31 Jan 2024 04:25 PM",
        "image": null,
        "is_goal": false,
        "extra_data": "1316",
        "notification_type": 1,
        "order_status": "Failed"
    },
    {
        "notification_id": 1516,
        "message": "Purchase order of ₹5,000 made for ICICI Prudential Nifty Next 50 Index Fund - Growth succeeded.",
        "is_read": true,
        "is_general": false,
        "created": "31 Jan 2024 04:19 PM",
        "image": null,
        "is_goal": false,
        "extra_data": "1314",
        "notification_type": 1,
        "order_status": "Successful"
    },
    {
        "notification_id": 1515,
        "message": "Payment of ₹5,000 made for ICICI Prudential Nifty Next 50 Index Fund - Growth succeeded.",
        "is_read": true,
        "is_general": false,
        "created": "31 Jan 2024 04:19 PM",
        "image": null,
        "is_goal": false,
        "extra_data": "1314",
        "notification_type": 1,
        "order_status": "Successful"
    },
    {
        "notification_id": 1514,
        "message": "Purchase order of ₹50,000 made for Invest for buying your dream home succeeded.",
        "is_read": true,
        "is_general": false,
        "created": "31 Jan 2024 03:56 PM",
        "image": "https://mira-static-assets.s3.ap-south-1.amazonaws.com/goals/Banner/house_banner.png",
        "is_goal": true,
        "extra_data": "1309",
        "notification_type": 1,
        "order_status": "Successful"
    },
    {
        "notification_id": 1513,
        "message": "Payment of ₹50,000 made for Invest for buying your dream home succeeded.",
        "is_read": true,
        "is_general": false,
        "created": "31 Jan 2024 03:56 PM",
        "image": "https://mira-static-assets.s3.ap-south-1.amazonaws.com/goals/Banner/house_banner.png",
        "is_goal": true,
        "extra_data": "1309",
        "notification_type": 1,
        "order_status": "Successful"
    },
    {
        "notification_id": 1512,
        "message": "Purchase order of ₹2,50,000 made for Invest for emergency funds succeeded.",
        "is_read": true,
        "is_general": false,
        "created": "31 Jan 2024 03:50 PM",
        "image": "https://miramoney-static-assets.s3.ap-south-1.amazonaws.com/banner/kid.png",
        "is_goal": true,
        "extra_data": "1308",
        "notification_type": 1,
        "order_status": "Successful"
    },
    {
        "notification_id": 1511,
        "message": "Payment of ₹2,50,000 made for Invest for emergency funds succeeded.",
        "is_read": true,
        "is_general": false,
        "created": "31 Jan 2024 03:50 PM",
        "image": "https://miramoney-static-assets.s3.ap-south-1.amazonaws.com/banner/kid.png",
        "is_goal": true,
        "extra_data": "1308",
        "notification_type": 1,
        "order_status": "Successful"
    },
    {
        "notification_id": 1510,
        "message": "Payment of ₹2,50,000 made for Invest for emergency funds failed due to Provider is not supported for cardless emi.",
        "is_read": true,
        "is_general": false,
        "created": "31 Jan 2024 03:50 PM",
        "image": "https://miramoney-static-assets.s3.ap-south-1.amazonaws.com/banner/kid.png",
        "is_goal": true,
        "extra_data": "1307",
        "notification_type": 1,
        "order_status": "Failed"
    },
    {
        "notification_id": 1509,
        "message": "Purchase order of ₹80,000 made for Invest for buying your dream home succeeded.",
        "is_read": true,
        "is_general": false,
        "created": "31 Jan 2024 03:43 PM",
        "image": "https://mira-static-assets.s3.ap-south-1.amazonaws.com/goals/Banner/house_banner.png",
        "is_goal": true,
        "extra_data": "1306",
        "notification_type": 1,
        "order_status": "Successful"
    }
];

export default function NotificationList() {

    // navigation declaration
    const navigation = useNavigation();

    // useState variables
    const [loader, setLoader] = useState(true);
    const [pageNum, setPageNum] = useState(1);
    const [notifications, setNotifications] = useState([]);
    const [pageLoading, setPageLoading] = useState(true);
    const [pageEnding, setPageEnding] = useState(false);

    useEffect(() => {
        _readNotifications();
    }, []);

    useEffect(() => {
        if (loader) {
            setPageLoading(true);
            _getNotifications();
        }
    }, [pageNum]);

    useEffect(() => {
        if (pageNum == 0) {
            setPageNum(1);
            setPageLoading(true);
            setNotifications([]);
        } else {
            _getNotifications();
        }
    }, [pageNum]);

    // onEndReached
    const _fetchMoreData = () => {
        if (pageLoading == false && pageEnding == false) {
            setPageNum(pageNum + 1);
            setPageLoading(true);
        }
    };

    // navigation to orderDetail
    const _handleNotification = (data) => {
        navigation.popToTop();
        if (data.is_goal == true) {
            navigation.navigate('orderDetail', { order_id: data.extra_data });
        } else {
            navigation.navigate('orders', { fund_tab: true });
        }
    }

    // INLINE-COMPONENT -  ListFooterComponent
    const _renderFooter = () => {
        return (
            <View style={[Styles.center]}>
                {
                    pageLoading == true ? (
                        <View style={Styles.paddingVertical16}>
                            <ActivityIndicator
                                size={'small'} color={COLORS.PRIMARY_COLOR} />
                        </View>
                    ) : null
                }
            </View>
        )

    };

    // API - api to read notification
    async function _readNotifications() {
        let get = false;
        let api = 'notification/read';
        let params = {
            notification_id: null,
        };

        try {
            let response = await Service(get, api, params);
            // console.log('read notification', response, params);
            if (response.status_code == 200) {
            } else {
                if (response.status_code == 400) {
                }
            }
        } catch (err) {
            // console.log('err', err);
        }
    };

    // API - api to get notifications list
    async function _getNotifications() {
        setNotifications([...NOTIFICATIONS_DATA]);
        setPageLoading(false);
        setLoader(false);
        return;

        let get = false;
        let api = 'notification/list';
        let params = {
            page_num: pageNum,
        };

        try {
            let response = await Service(get, api, params);
            // console.log('notification response', response);

            if (response.status_code == 200) {
                setNotifications([...notifications, ...response.data]);
                setPageLoading(false);
                setLoader(false);
            } else {
                if (response.status_code == 400) {
                    setPageLoading(false)
                    setPageEnding(true);
                    setLoader(false);
                }
            }
        } catch (err) {
            // console.log('err', err);
        }
    };

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}>

            {/* navigation bar */}
            <View style={[Styles.paddingHorizontal20]}>
                <CustomNavBar navigationEnabled={true}
                    title={'Notifications'} />
            </View>

            {
                loader == true ? (
                    <View style={[Styles.flexOne, Styles.center]}>
                        <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                    </View>
                ) :
                    <View style={[Styles.paddingHorizontal16, Styles.marginBottom66]}>
                        <FlatList data={notifications}
                            bounces={false}
                            showsVerticalScrollIndicator={false}
                            onEndReachedThreshold={0.8}
                            onEndReached={_fetchMoreData}
                            ListFooterComponent={_renderFooter}
                            ListEmptyComponent={() => {
                                return (
                                    <View style={[Styles.flexGrowOne, Styles.paddingTop138]}>
                                        <ListEmptyComponent
                                            image={require('../../../Assets/images/empty_notification.png')}
                                            text={'No notifications yet'}
                                            description={'You have no notifications right now.'} />
                                    </View>
                                )
                            }
                            }
                            renderItem={({ item, index }) => {
                                return (
                                    <NotificationCard data={item}
                                        onPress={_handleNotification} />
                                )
                            }}
                            keyExtractor={(_, index) => `key${index.toString()}`} />
                    </View>
            }
        </SafeAreaView >
    );
}