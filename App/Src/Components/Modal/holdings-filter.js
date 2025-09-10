/*
 *   File : holding-filter.js
 *   Author URI : https://evoqins.com
 *   Description : holding filter 
 *   Integrations : 
 *   Version : v1.1
 */

import React, { useEffect, useState } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, TouchableOpacity, FlatList } from "react-native";

//manual imports
import { Styles, CONSTANTS } from "../../../Theme";
import { FilterChip } from "../Chip";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HoldingsFilterModal(props) {

    //useState variables
    const [visible, setVisible] = useState(props.show);
    const [categories, setCategories] = useState(props.categories);
    const [selectedId, setSelectedId] = useState(props.selectedId);

    useEffect(() => {
        setVisible(props.show);
    }, [props.show]);

    useEffect(() => {
        setCategories(props.categories);
    }, []);

    useEffect(() => {
        setSelectedId(props.selectedId);
    }, [props.selectedId]);

    //handling go back
    const _goBack = () => {
        props.onClose();
    }

    // handling selections
    const _onSelectCategory = (id, status) => {
        setSelectedId(id);
    }

    //handling clear 
    const _clearAll = (id) => {
        setSelectedId(id);
    }

    //applying filter
    const _applyFilter = () => {
        props.onChangeFilter(selectedId);
        props.onClose();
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

            <SafeAreaView style={[Styles.flexOne, Styles.justifyFlexEnd, Styles.backgroundColorModal]}>
                <View style={[Styles.backgroundColorWhite, Styles.paddingBottom24, Styles.paddingTop16, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>

                    <View style={[Styles.row, Styles.spaceBetween, Styles.paddingHorizontal16]}>
                        <Text style={[Styles.manropeBold, Styles.colorBlackTheme, Styles.fontSize18, Styles.lineHeight23]}>
                            Filter
                        </Text>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _clearAll(null)}>
                            <Text style={[Styles.manropeBold, Styles.colorPrimary, Styles.fontSize14, Styles.lineHeight24]}>
                                Clear all
                            </Text>
                        </TouchableOpacity>
                    </View>

                    <View style={[Styles.paddingTop17, Styles.paddingHorizontal16]}>
                        <Text style={[Styles.fontSize16, Styles.manropeBold, Styles.lineHeight24, Styles.colorLiteGrey]}>
                            Orders
                        </Text>
                    </View>

                    {/* categories */}
                    <View style={[Styles.paddingHorizontal16, Styles.paddingTop10, Styles.paddingBottom76]}>
                        <FlatList data={categories}
                            horizontal={true}
                            keyExtractor={(item, i) => `key-${i}`}
                            contentContainerStyle={[Styles.fullWidth, Styles.flexWrap]}
                            renderItem={({ item, index }) => {
                                return (
                                    <View style={[Styles.marginBottom8]}>
                                        <FilterChip chip={item}
                                            type={3}
                                            selections={[selectedId]}
                                            onSelect={_onSelectCategory} />
                                    </View>
                                )
                            }} />
                    </View>

                    <View style={[Styles.paddingTop13, Styles.row, Styles.paddingHorizontal24, Styles.spaceBetween]}>
                        <TouchableOpacity style={[Styles.flexTwo, Styles.marginRight12, Styles.paddingVertical16]}
                            activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _goBack()}>
                            <Text style={[Styles.manropeBold, Styles.colorPrimary, Styles.fontSize16, Styles.lineHeight24, Styles.textAlignCenter]}>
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
            </SafeAreaView>

        </Modal>

    );
}


