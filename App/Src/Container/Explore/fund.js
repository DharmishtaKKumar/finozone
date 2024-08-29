/*
 *   File : fund.js
 *   Author URI : https://evoqins.com
 *   Description : funds listing screen
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState, useEffect, useCallback, useRef } from "react";
import { View, Text, StatusBar, FlatList, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation, useIsFocused } from "@react-navigation/native";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { TabHeader } from "../../Components/Header";
import { FundCard } from "../../Components/Card";
import { FundFilter } from "../../Components/Filter";
import { SearchTextInput } from "../../Components/FormElement";
import { Service } from "../../../Service";
import { ListEmptyComponent } from "../../Components/ListEmptyComponent";
import { Store } from "../../../Store";

export default function Fund(props) {

    // reference declarations
    const searchRef = useRef(false);
    const initialRender = useRef(true);

    // navigation declarations
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    // useState declarations
    const [filterModalVisible, setFilterModalVisible] = useState(false);
    const [screenLoading, setScreenLoading] = useState(true);
    const [filterLoading, setFilterLoading] = useState(false);
    const [categories, setCategories] = useState([]);
    const [fundHouses, setFundHouses] = useState([]);
    const [categorySelections, setCategorySelections] = useState(Store.getState().Reducer.FUNDS_FILTER.category_code);
    const [fundHouseSelections, setFundHouseSelections] = useState(Store.getState().Reducer.FUNDS_FILTER.amc_code);
    const [searchQuery, setSearchQuery] = useState(null);
    const [searchResults, setSearchResults] = useState([]);
    const [update, setUpdate] = useState(null);
    const [pageNum, setPageNum] = useState(0);
    const [pageLoading, setPageLoading] = useState(false);
    const [endReached, setEndReached] = useState(false);
    const [fundsList, setFundsList] = useState([]);
    const [filtersLength, setFiltersLength] = useState(0);
    const [searchAmc, setSearchAmc] = useState(null);
    const [amcFundList, setAmcFundList] = useState([]);

    useEffect(() => {
        _getFilterData();
    }, []);

    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            let filter_data = Store.getState().Reducer.FUNDS_FILTER;
            let selected_categories = filter_data.category_code;
            let selected_amcs = filter_data.amc_code;
            let is_categories_changed = _isDifferentArrays(selected_categories, categorySelections);
            let is_amcs_changed = _isDifferentArrays(selected_amcs, fundHouseSelections);
            setAmcFundList([]);
            setSearchResults([]);
            setSearchQuery(null);
            if (is_categories_changed || is_amcs_changed) {
                setCategorySelections(selected_categories);
                setFundHouseSelections(selected_amcs);
                setScreenLoading(true);
                setEndReached(false);
                setFundsList([]);
                if (initialRender.current == false) {
                    setPageNum(0);
                }
            }
        });
        return subscribe;
    }, [isFocused]);

    useEffect(() => {
        if (searchAmc != null && searchAmc.length != 0) {
            _amcSearch();
        } else if (searchAmc == null || searchAmc == '') {
            setAmcFundList([]);
        }
    }, [searchAmc]);

    useEffect(() => {
        if (initialRender.current == false) {
            if (pageNum == 0) {
                setPageNum(1);
                setScreenLoading(true);
                setFundsList([]);
            } else {
                _getFundsList(false);
            }
        }

        // for showing the filter count
        if (categorySelections == [null] && fundHouseSelections == [null]) {
            setFiltersLength(0);
        } else {
            let cat_length = categorySelections.includes(null) ? 0 : categorySelections.length;
            let fund_length = fundHouseSelections.includes(null) ? 0 : fundHouseSelections.length;
            setFiltersLength(cat_length + fund_length);
        }
    }, [categorySelections, fundHouseSelections, filterLoading, pageNum]);

    useEffect(() => {
        _handleSearchFund();
    }, [searchQuery, searchAmc]);

    // function to check the filter changes
    function _isDifferentArrays(arr1, arr2) {
        if (arr1.length != arr2.length) {
            return true;
        }
        if (arr1.sort().join(',') !== arr2.sort().join(',')) {
            return true;
        }
        return false;
    }

    // handling filter visibility
    const _handleFilterVisible = (status) => {
        setFilterModalVisible(status);
    }

    // handling filtering
    const _handleApplyFilter = (catSelections, fundSelections) => {
        setScreenLoading(true);
        setFundsList([]);
        setCategorySelections(catSelections);
        setFundHouseSelections(fundSelections);
        setFilterModalVisible(false);
        setEndReached(false);
        setPageNum(0);
    }

    // handling search query
    const _handleSearchFund = useCallback(() => {
        if (searchQuery == null) {
            setSearchResults([]);
            setUpdate(new Date());
            searchRef.current = true;
        } else if (searchQuery != null && searchQuery == '') {
            setSearchQuery(null);
            setSearchResults([]);
        } else if (searchQuery != null && searchQuery.length != 0) {
            _getFundsList(true);
        } else if (searchAmc == null) {
            setAmcFundList([]);
        } else if (searchAmc != null && searchAmc == '') {
            console.log('2');
            setSearchAmc([]);
            setAmcFundList([]);
        } else if (searchAmc != null || searchAmc.length != 0) {
            console.log('1');
            _amcSearch();
        } else {
            setSearchResults([]);
        }
    }, [searchQuery, searchRef.current, searchAmc]);

    // handling the pagination
    const _handlepagination = () => {
        if (pageLoading == false && endReached == false) {
            setPageNum(pageNum + 1);
            setPageLoading(true);
        }
    }

    // handling fund navigation
    const _handleFund = (id) => {
        navigation.navigate('fundDetail', { can_invest: true, mf_id: id })
    }

    // API - api to get the amc search 
    const _amcSearch = async () => {
        let is_get = false;
        let api = 'amc/search';
        let params = {
            search_text: searchAmc
        };
        try {
            setFilterLoading(true);
            let response = await Service(is_get, api, params);
            if (response.status_code == 200) {
                setAmcFundList(response.data.data.amc);
            } else if (response.status_code == 400) {
                console.log('error');
            }
            setFilterLoading(false);
        } catch (error) {
            setFilterLoading(false);
            // console.log(api + ' error |', error);
        }
    }

    // API - api to get the filter data
    const _getFilterData = async () => {
        let is_get = true;
        let api = 'scheme/filter-data';
        let params = null;

        try {
            setFilterLoading(true);
            let response = await Service(is_get, api, params);
            console.log(api + ' response |', JSON.stringify(response));
            if (response.status_code == 200) {
                setCategories(response.data.category);
                setFundHouses(response.data.amc);
                initialRender.current = false;
            }
            setFilterLoading(false);
        } catch (error) {
            setFilterLoading(false);
            // console.log(api + ' error |', error);
        }
    }

    // API - api to get the funds list
    const _getFundsList = async (is_search) => {
        let is_get = false;
        let api = 'scheme/list';
        let params = {
            page_num: pageNum,
            page_size: 10,
            scheme_name: null,
            scheme_category: categorySelections[0] == null ? null : categorySelections,
            amc_code: fundHouseSelections[0] == null ? null : fundHouseSelections,
        };

        let search_params = {
            page_num: 1,
            page_size: 10,
            scheme_name: searchQuery,
            scheme_category: null,
            amc_code: null,
        }

        try {
            if (is_search == false) {
                setPageLoading(true);
            }
            let response = await Service(is_get, api, is_search == true ? search_params : params);
            // console.log(api + ' response |', JSON.stringify(response));
            if (response.status_code == 200) {
                let data = response.data.funds
                if (is_search == true) {
                    if (searchRef.current == false) {
                        setSearchResults(data);
                    } else {
                        setSearchResults([]);
                        searchRef.current = false;
                    }
                } else {
                    setFundsList([...fundsList, ...data]);
                }
            } else if (response.status_code == 400) {
                if (is_search == true) {
                    setSearchResults([]);
                } else {
                    setEndReached(true);
                }
                setUpdate(new Date());
            }
            setScreenLoading(false);
            setPageLoading(false);
        } catch (error) {
            setPageLoading(false);
            // console.log(api + ' error |', error);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.WHITE} />

            {/* tab header */}
            <View style={[Styles.padding16]}>
                <TabHeader title={'Explore'}
                    type={1} />
            </View>

            {
                screenLoading == true ? (
                    <View style={[Styles.flexOne, Styles.center]}>
                        <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                    </View>
                ) : (
                    <ScrollView keyboardShouldPersistTaps='always'
                        showsVerticalScrollIndicator={false}
                        bounces={false}
                        overScrollMode={'never'}
                        style={[Styles.flexOne]}
                        contentContainerStyle={[Styles.flexOne]}
                        scrollEnabled={searchQuery != null ? false : true}>

                        {/* search button */}
                        <View style={[Styles.paddingBottom16, Styles.paddingHorizontal16, Styles.position, amcFundList.length > 0 && Styles.activeZindex]}>
                            <View style={[Styles.paddingBottom16]}>
                                <SearchTextInput value={searchQuery}
                                    onChange={(val) => setSearchAmc(val)}
                                    // list={searchResults}
                                    list={amcFundList}
                                    onPressFund={_handleFund} />
                            </View>
                        </View>

                        <View style={[Styles.marginTop70]} />

                        <View style={[Styles.paddingHorizontal16, Styles.marginBottom16, Styles.alignSelfFlexEnd]}>
                            <TouchableOpacity activeOpacity={CONSTANTS.halfActiveOpacity}
                                style={[Styles.row, Styles.alignItemsCenter, Styles.alignSelfFlexStart]}
                                // disabled={filterLoading}
                                hitSlop={Styles.hitSlop5}
                                onPress={() => _handleFilterVisible(true)}>

                                <View style={[Styles.paddingRight4]}>
                                    <Text style={[Styles.colorPrimary, Styles.manropeRegular, Styles.fontSize16, Styles.lineHeight20]}>
                                        {filtersLength == 0 ? 'All' : 'Filter'}
                                    </Text>
                                </View>

                                {
                                    filtersLength != 0 &&
                                    <View style={[Styles.center, Styles.backgroundColorPrimary, Styles.alignSelfFlexStart, Styles.height20, Styles.width20, Styles.borderRadius20]}>
                                        <Text style={[Styles.colorWhite, Styles.manropeRegular, Styles.fontSize12, Styles.lineHeight20]}>
                                            {filtersLength}
                                        </Text>
                                    </View>
                                }

                                <Icon name={'chevron-right'}
                                    size={CONSTANTS.Width14}
                                    color={COLORS.PRIMARY_COLOR}
                                    style={[Styles.transForm90, Styles.paddingBottom4]} />
                            </TouchableOpacity>
                        </View>

                        {/* fundList data */}
                        <FlatList data={fundsList}
                            bounces={false}
                            overScrollMode={'never'}
                            keyboardShouldPersistTaps='always'
                            showsVerticalScrollIndicator={false}
                            keyExtractor={(item, i) => `key-${i}`}
                            contentContainerStyle={[Styles.paddingHorizontal16, Styles.paddingBottom16]}
                            scrollEnabled={searchQuery != null ? false : true}
                            onEndReachedThreshold={0.7}
                            onEndReached={_handlepagination}
                            ListEmptyComponent={() => {
                                return (
                                    <View style={[Styles.alignItemsCenter]}>
                                        <ListEmptyComponent
                                            image={require('../../../Assets/images/empty_fund.png')}
                                            text='Nothing in here'
                                            description='There is nothing to show right now ' />
                                    </View>
                                )
                            }}
                            renderItem={({ item, index }) => {
                                return (
                                    <FundCard fund={item} />
                                )
                            }}
                            ListFooterComponent={() => {
                                return (
                                    <View style={[Styles.marginBottom10]}>
                                        {
                                            pageLoading == true
                                                ? (
                                                    <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                                                ) : null
                                        }
                                    </View>
                                )
                            }} />
                    </ScrollView>
                )
            }

            {/* filter modal */}
            {
                filterModalVisible == true &&
                <FundFilter show={filterModalVisible}
                    categories={categories}
                    fundHouses={fundHouses}
                    categorySelections={categorySelections}
                    fundHouseSelections={fundHouseSelections}
                    onClose={() => _handleFilterVisible(false)}
                    onFilter={_handleApplyFilter} />
            }
        </SafeAreaView >
    )
}