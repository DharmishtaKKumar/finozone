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
        name: 'Goal/Basket level',
        disabled: false,
    },
    {
        id: 2,
        name: 'Fund level',
        disabled: false,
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

        let is_get = false;
        let api = 'order/list';
        let params = {
            is_goal: selectedTab == 1 ? true : false
        };

        try {
            setScreenLoading(true);
            let response = await Service(is_get, api, params);
            console.log(api + ' response |', JSON.stringify(response));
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