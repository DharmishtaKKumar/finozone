/*
 *   File : fund.js
 *   Author URI : https://evoqins.com
 *   Description : modal component for fund filter
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useEffect, useState, memo } from "react";
import { View, Text, TouchableOpacity, Modal, TouchableWithoutFeedback, FlatList, ScrollView, Platform } from 'react-native';

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { FilterChip } from "../Chip";
import { Store } from "../../../Store";

export default memo(FundFilter);
function FundFilter(props) {

    //useState variables
    const [visible, setVisible] = useState(props.show);
    const [categories, setCategories] = useState(props.categories);
    const [fundHouses, setFundHouses] = useState(props.fundHouses)
    const [categorySelections, setCategorySelections] = useState(props.categorySelections);
    const [fundHouseSelections, setFundHouseSelections] = useState(props.fundHouseSelections);

    useEffect(() => {
        setVisible(props.show);
    }, [props.show]);

    useEffect(() => {
        setCategories(props.categories);
    }, [props.categories]);

    useEffect(() => {
        setFundHouses(props.fundHouses);
    }, [props.fundHouses]);

    useEffect(() => {
        setFundHouseSelections(props.fundHouseSelections);
    }, [props.fundHouseSelections]);

    useEffect(() => {
        setCategorySelections(props.categorySelections);
    }, [props.categorySelections]);

    // handling go back
    const _goBack = () => {
        props.onClose();
    }

    // handling selections
    const _onSelectCategory = (id, is_active) => {
        if (id == null) {
            setCategorySelections([null]);
            return false;
        }
        if (is_active == true) {
            let item_index = categorySelections.indexOf(id);
            let new_arr = [...categorySelections];
            new_arr.splice(item_index, 1);

            //  if user un-selects the only selected item then selecting the all
            new_arr.length == 0 ? setCategorySelections([null]) : setCategorySelections(new_arr);
        } else {
            let new_arr = [...categorySelections];
            let is_all = new_arr.includes(null);
            if (is_all) {
                new_arr.splice(0, 1);
            }
            new_arr.push(id);

            //  if user selects all the filters then selecting all or else selections only
            new_arr.length == categories.length - 1 ? setCategorySelections([null]) : setCategorySelections(new_arr);
        }
    }

    //handling selections of funds
    const _onSelectFund = (id, is_active) => {
        if (id == null) {
            setFundHouseSelections([null]);
            return false;
        }
        if (is_active == true) {
            let item_index = fundHouseSelections.indexOf(id);
            let new_arr = [...fundHouseSelections];
            new_arr.splice(item_index, 1);

            //  if user un-selects the only selected item then selecting the all
            new_arr.length == 0 ? setFundHouseSelections([null]) : setFundHouseSelections(new_arr);
        } else {
            let new_arr = [...fundHouseSelections];
            let is_all = new_arr.includes(null);
            if (is_all) {
                new_arr.splice(0, 1);
            }
            new_arr.push(id);

            //  if user selects all the filters then selecting all or else selections only
            new_arr.length == fundHouses.length - 1 ? setFundHouseSelections([null]) : setFundHouseSelections(new_arr);
        }
    }

    // clearing the fund and category selections
    const _clearAll = () => {
        setCategorySelections([null]);
        setFundHouseSelections([null]);
    }

    // applying filter for category and fund
    const _applyFilter = () => {
        let filter_data = {
            category_code: categorySelections,
            amc_code: fundHouseSelections
        };
        Store.dispatch({ type: 'EXPLORE_FUNDS_FILTER', payload: filter_data });
        props.onFilter(categorySelections, fundHouseSelections);
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}
            onRequestClose={() => _goBack()}>

            {/* close modal */}
            <TouchableWithoutFeedback>
                <View style={[Styles.flexGrowOne, Styles.backgroundColorModal]} />
            </TouchableWithoutFeedback>


            <View style={[Styles.justifyFlexEnd, Styles.backgroundColorModal, Styles.maxHeightFull70]}>
                <View style={[Styles.flexGrowOne, Styles.backgroundColorWhite, Styles.padding16, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>
                    <View style={[Styles.rowSpaceCenter, Styles.marginBottom16]}>
                        <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize18, Styles.lineHeight23]}>
                            Filter
                        </Text>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _clearAll()}>
                            <Text style={[Styles.manropeBold, Styles.colorPrimary, Styles.fontSize14, Styles.lineHeight24]}>
                                Clear all
                            </Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}
                        bounces={false}>
                        <View style={[Styles.marginBottom8]}>
                            <Text style={[Styles.manropeSemiBold, Styles.colorLiteGrey, Styles.fontSize16, Styles.lineHeight24]}>
                                Category 
                            </Text>
                        </View>

                        {/* categories */}
                        <FlatList data={categories}
                            horizontal={true}
                            bounces={false}
                            keyExtractor={(item, i) => `key-${i}`}
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={[Styles.fullWidth, Styles.flexWrap]}
                            renderItem={({ item, index }) => {
                                return (
                                    <View style={[Styles.marginBottom8]}>
                                        <FilterChip chip={item}
                                            type={1}
                                            selections={categorySelections}
                                            onSelect={_onSelectCategory} />
                                    </View>
                                )
                            }} />

                        <View style={[Styles.marginVertical8]}>
                            <Text style={[Styles.manropeSemiBold, Styles.colorLiteGrey, Styles.fontSize16, Styles.lineHeight24]}>
                                Fund House
                            </Text>
                        </View>

                        {/* fund houses */}
                        <FlatList data={fundHouses}
                            horizontal={true}
                            bounces={false}
                            keyExtractor={(item, i) => `key-${i}`}
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={[Styles.fullWidth, Styles.flexWrap]}
                            renderItem={({ item, index }) => {
                                return (
                                    <View style={[Styles.marginBottom8]}>
                                        <FilterChip chip={item}
                                            type={2}
                                            selections={fundHouseSelections}
                                            onSelect={_onSelectFund} />
                                    </View>
                                )
                            }} />

                        <View style={[Styles.marginBottom70]} />
                    </ScrollView>

                    <View style={[Styles.rowCenter, Styles.paddingHorizontal24, Styles.paddingVertical8, Styles.backgroundColorWhite, Styles.positionAbsoluteBottom, Styles.leftRight0, Platform.OS == 'ios' && Styles.bottom12]}>
                        <TouchableOpacity style={[Styles.flexTwo,Styles.borderRadius16, Styles.marginRight12, Styles.paddingVertical16]}
                            activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _goBack()}>
                            <Text style={[Styles.manropeSemiBold, Styles.colorPrimary, Styles.fontSize16, Styles.lineHeight24, Styles.textAlignCenter]}>
                                Cancel
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={[Styles.flexTwo, Styles.borderRadius16, Styles.marginLeft12, Styles.paddingVertical16, Styles.backgroundColorPrimary]}
                            activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _applyFilter()}>
                            <Text style={[Styles.manropeBold, Styles.colorWhite, Styles.fontSize16, Styles.lineHeight24, Styles.textAlignCenter]}>
                                Filter
                            </Text>
                        </TouchableOpacity>
                    </View>

                </View>
            </View>
        </Modal>
    )
}