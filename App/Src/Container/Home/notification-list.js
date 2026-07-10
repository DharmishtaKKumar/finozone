/*
 *   File : notification-list.js
 *   Author URI : https://evoqins.com
 *   Description : Notifications list Screen
 *   Integrations : null
 *   Version : v1.1
 */
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

// manual imports
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { CustomNavBar } from "../../Components/Header";
import { NotificationCard } from "../../Components/Card";
import { Service } from "../../../Service";
import { ListEmptyComponent } from "../../Components/ListEmptyComponent";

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
        _readNotifications(data.notification_id);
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

    // Mark ALL notifications read when the list opens (the backend marks all when
    // no notification_id is sent). Fixes informational notifications — e.g. SIP
    // reminders — that aren't tappable and so never cleared the unread badge.
    useEffect(() => {
        _markAllRead();
    }, []);

    // API - mark all notifications as read (no notification_id)
    async function _markAllRead() {
        try {
            await Service(false, 'notification/read', { notification_id: null });
        } catch (err) {
            console.log('markAllRead err', err);
        }
    }

    // API - api to read notification
    async function _readNotifications(id) {
        let get = false;
        let api = 'notification/read';
        let params = {
            notification_id: id,
        };

        try {
            let response = await Service(get, api, params);
            console.log('read notification', response, params);
            if (response.status_code == 200) {
            } else {
                if (response.status_code == 400) {
                }
            }
        } catch (err) {
            console.log('err', err);
        }
    };

    // API - api to get notifications list
    async function _getNotifications() {

        let get = false;
        let api = 'notification/list';
        let params = {
            page_num: pageNum,
        };

        try {
            let response = await Service(get, api, params);
            console.log('notification response', JSON.stringify(response));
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
            console.log('err', err);
        }
    };

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
            edges= {CONSTANTS.edges}>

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