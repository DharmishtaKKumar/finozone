/*
 *   File : order.js
 *   Author URI : https://evoqins.com
 *   Description : orders listing screen with goal / order-status / payment-status filters
 *   Integrations : null
 *   Version : v1.2
 */

import React, { useState, useEffect } from "react";
import { View, Text, StatusBar, ScrollView, TouchableOpacity, SectionList, ActivityIndicator, Modal } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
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
        name: 'Basket level',
        disabled: false,
    },
    {
        id: 2,
        name: 'Fund level',
        disabled: false,
    }
];

// Empty multi-select state. `null` ids in filter-data represent "All" and are stripped.
const EMPTY_FILTERS = {
    goal_id: [],          // list of goal ids
    payment_status: [],   // 1/2/3 = Processing/Success/Failed
    order_status: [],     // 1/2/3/4 = Processing/Partial/Success/Failed
};

export default function Orders(props) {

    // navigation declaration
    const navigation = useNavigation();

    // useStates variables
    const [selectedTab, setSelectedTab] = useState(props.route.params?.fund_tab == true ? 2 : 1);
    const [sectionsData, setSectionsData] = useState([]);
    const [screenLoading, setScreenLoading] = useState(true);

    // filter state
    const [filterOptions, setFilterOptions] = useState({ goals: [], payment_status: [], order_status: [] });
    const [filters, setFilters] = useState(EMPTY_FILTERS);
    const [draftFilters, setDraftFilters] = useState(EMPTY_FILTERS); // pending changes inside the modal
    const [filterModalVisible, setFilterModalVisible] = useState(false);

    const activeFilterCount =
        filters.goal_id.length + filters.payment_status.length + filters.order_status.length;

    useEffect(() => { _getFilterData(); }, []);
    useEffect(() => { _getOrders(); }, [selectedTab, filters]);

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

    // API - get filter options for the modal
    const _getFilterData = async () => {
        try {
            const response = await Service(true, 'order/filter-data', null);
            if (response.status_code == 200 && response.data) {
                setFilterOptions({
                    goals: (response.data.goals || []).filter(g => g.id != null),
                    payment_status: (response.data.payment_status || []).filter(p => p.id != null),
                    order_status: (response.data.order_status || []).filter(o => o.id != null),
                });
            }
        } catch (e) {
            // filter options are optional UI sugar
        }
    };

    // API - api to get the orders (with filter params)
    const _getOrders = async () => {

        let is_get = false;
        let api = 'order/list';
        let params = {
            is_goal: selectedTab == 1 ? true : false,
            goal_id: filters.goal_id.length > 0 ? filters.goal_id : null,
            payment_status: filters.payment_status.length > 0 ? filters.payment_status : null,
            order_status: filters.order_status.length > 0 ? filters.order_status : null,
        };

        try {
            setScreenLoading(true);
            let response = await Service(is_get, api, params);
            if (response.status_code == 200) {
                setSectionsData(response.data);
            } else if (response.status_code == 400) {
                setSectionsData([]);
            }
            setScreenLoading(false);
        } catch (error) {
            setScreenLoading(false);
        }
    }

    const _openFilters = () => {
        setDraftFilters(filters);
        setFilterModalVisible(true);
    };

    const _toggleDraft = (key, value) => {
        setDraftFilters(prev => {
            const set = new Set(prev[key]);
            if (set.has(value)) set.delete(value);
            else set.add(value);
            return { ...prev, [key]: Array.from(set) };
        });
    };

    const _applyFilters = () => {
        setFilters(draftFilters);
        setFilterModalVisible(false);
    };

    const _clearAll = () => setDraftFilters(EMPTY_FILTERS);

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

    // INLINE - one chip group inside the filter sheet
    const ChipGroup = ({ title, options, selected, onToggle }) => {
        if (!options || options.length === 0) return null;
        return (
            <View style={{ marginBottom: 20 }}>
                <Text style={[Styles.fontSize14, Styles.manropeSemiBold, Styles.colorBlackTheme, { marginBottom: 8 }]}>
                    {title}
                </Text>
                <View style={[Styles.row, { flexWrap: 'wrap' }]}>
                    {options.map(opt => {
                        const isOn = selected.includes(opt.id);
                        return (
                            <TouchableOpacity key={`${title}-${opt.id}`}
                                activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => onToggle(opt.id)}
                                style={{
                                    paddingHorizontal: 12,
                                    paddingVertical: 8,
                                    borderRadius: 16,
                                    borderWidth: 1,
                                    marginRight: 8,
                                    marginBottom: 8,
                                    backgroundColor: isOn ? COLORS.PRIMARY_COLOR : 'transparent',
                                    borderColor: isOn ? COLORS.PRIMARY_COLOR : COLORS.LITE_LIGHT_GREYISH,
                                }}>
                                <Text style={[
                                    Styles.fontSize14,
                                    isOn ? Styles.manropeSemiBold : Styles.manropeRegular,
                                    { color: isOn ? COLORS.WHITE : COLORS.BLACK_THEME },
                                ]}>
                                    {opt.label}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
            edges= {CONSTANTS.edges}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.WHITE} />

            {/* navigation bar with right-side filter trigger */}
            <View style={[Styles.paddingHorizontal16, Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
                <View style={[Styles.flexOne]}>
                    <CustomNavBar navigationEnabled={true}
                        title={'Orders'}
                        rightIcon={null} />
                </View>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onPress={_openFilters}
                    hitSlop={Styles.hitSlop5}
                    style={{ paddingHorizontal: 8, paddingVertical: 6 }}>
                    <Text style={[Styles.fontSize14, Styles.manropeSemiBold, Styles.colorPrimary]}>
                        {activeFilterCount > 0 ? `Filters · ${activeFilterCount}` : 'Filter'}
                    </Text>
                </TouchableOpacity>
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
                            //No data component — distinguishes "no orders at all" from
                            //"filters returned nothing" so the CTA is appropriate.
                            ListEmptyComponent={() => {
                                return (
                                    <View style={[Styles.alignItemsCenter, Styles.paddingTop32]}>
                                        <ListEmptyComponent type={1}
                                            image={require('../../../Assets/images/empty_order.png')}
                                            text={activeFilterCount > 0 ? 'No orders match these filters' : 'No orders found'}
                                            description={activeFilterCount > 0 ? 'Try clearing some filters' : 'There is nothing to show right now  '}
                                            label={activeFilterCount > 0 ? 'Clear filters' : 'Start investing'}
                                            onPress={() => activeFilterCount > 0 ? setFilters(EMPTY_FILTERS) : _handleInvestment()}
                                        />
                                    </View>
                                )
                            }}
                        />
                    )
                }
            </ScrollView>

            {/* filter sheet */}
            <Modal visible={filterModalVisible} animationType="slide" transparent onRequestClose={() => setFilterModalVisible(false)}>
                <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.35)' }}>
                    <View style={{
                        backgroundColor: COLORS.WHITE,
                        borderTopLeftRadius: 20,
                        borderTopRightRadius: 20,
                        paddingHorizontal: 16,
                        paddingTop: 16,
                        paddingBottom: 24,
                        maxHeight: '85%',
                    }}>
                        <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, { marginBottom: 16 }]}>
                            <Text style={[Styles.fontSize18, Styles.manropeSemiBold, Styles.colorBlackTheme]}>
                                Filter orders
                            </Text>
                            <TouchableOpacity onPress={() => setFilterModalVisible(false)} hitSlop={Styles.hitSlop5}>
                                <Text style={[Styles.fontSize16, Styles.colorSecondaryGrey]}>✕</Text>
                            </TouchableOpacity>
                        </View>

                        <ScrollView showsVerticalScrollIndicator={false}>
                            <ChipGroup
                                title="Goal"
                                options={filterOptions.goals}
                                selected={draftFilters.goal_id}
                                onToggle={(id) => _toggleDraft('goal_id', id)}
                            />
                            <ChipGroup
                                title="Order status"
                                options={filterOptions.order_status}
                                selected={draftFilters.order_status}
                                onToggle={(id) => _toggleDraft('order_status', id)}
                            />
                            <ChipGroup
                                title="Payment status"
                                options={filterOptions.payment_status}
                                selected={draftFilters.payment_status}
                                onToggle={(id) => _toggleDraft('payment_status', id)}
                            />
                        </ScrollView>

                        <View style={[Styles.row, Styles.spaceBetween, { marginTop: 16 }]}>
                            <TouchableOpacity onPress={_clearAll} activeOpacity={CONSTANTS.activeOpacity}
                                style={{ paddingVertical: 12, paddingHorizontal: 16 }}>
                                <Text style={[Styles.fontSize14, Styles.manropeSemiBold, Styles.colorSecondaryGrey]}>
                                    Clear all
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={_applyFilters} activeOpacity={CONSTANTS.activeOpacity}
                                style={{
                                    paddingVertical: 12,
                                    paddingHorizontal: 32,
                                    backgroundColor: COLORS.PRIMARY_COLOR,
                                    borderRadius: 8,
                                }}>
                                <Text style={[Styles.fontSize14, Styles.manropeSemiBold, { color: COLORS.WHITE }]}>
                                    Apply
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    )
}
