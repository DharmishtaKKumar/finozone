/*
 *   File : search-input.js
 *   Author URI : https://evoqins.com
 *   Description : Component for searching in funds listing
 *   Integrations : react-native-autocomplete-input
 *   Version : v1.1
 */

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, TextInput, Platform } from "react-native";
import Autocomplete from 'react-native-autocomplete-input';

// manual imports
import { Styles, COLORS, CONSTANTS } from "../../../Theme";

export default function SearchTextInput(props) {
    
    // useState variables
    const [fundsData, setFundsData] = useState(props.list);

    useEffect(() => {
        setFundsData(props.list);

    }, [props.list]);

    const _handleQuery = (val) => {
        props.onChange(val);
    }

    const _handleFund = (id) => {
        props.onPressFund(id);
    }

    return (
        <Autocomplete value={props.value}
            data={fundsData}
            onChangeText={(val) => _handleQuery(val)}
            renderTextInput={(inputProps) => {
                return (
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.borderWidth1, Styles.borderRadius8, Styles.paddingHorizontal16, Styles.borderColorGeyser, Styles.backgroundColorWhite, { width: CONSTANTS.Width - CONSTANTS.Width32 }]}>
                        <View style={[Styles.row, Styles.alignItemsCenter]}>

                            {/* search icon */}
                            <View style={[Platform.OS == 'ios' && Styles.marginRight4]}>
                                <Icon name={'search'}
                                    size={CONSTANTS.Width24}
                                    color={COLORS.LIGHT_SILVER} />
                            </View>
                            <TextInput {...inputProps}
                                cursorColor={'red'}
                                style={[Styles.height56, Styles.manropeRegular, Styles.colorBlackTheme, Styles.fontSize14, Styles.fullWidth80]} />
                        </View>

                        {
                            props.value != null && props.value.length != 0 &&
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _handleQuery('')}
                                style={[Styles.paddingLeft18]}>
                                <Icon name={'close'}
                                    size={CONSTANTS.Width20}
                                    color={COLORS.THEME_BLACK} />
                            </TouchableOpacity>
                        }

                    </View>
                )
            }}
            placeholder='Search with fund name'
            placeholderTextColor={COLORS.LIGHT_SILVER}
            selectionColor={COLORS.LITE_LIGHT_GREY}
            inputContainerStyle={[Styles.borderWidth1, Styles.borderRadius8]}
            flatListProps={{
                keyExtractor: (_, idx) => idx,
                renderItem: ({ item, index }) => {
                    return (
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _handleFund(item.mf_id)}>
                            <Text style={[Styles.manropeMedium, Styles.fontSize12, Styles.lineHeight24, Styles.colorBlackTheme, index != fundsData.length - 1 && Styles.marginBottom16]}
                            numberOfLines={2}>
                                {item.scheme_name}
                            </Text>
                        </TouchableOpacity>
                    )
                },
                style: [Styles.borderRadius10, Styles.marginTop6, Styles.borderWidth0, Styles.marginHorizontal0, { maxHeight: CONSTANTS.Width }],
                contentContainerStyle: [Styles.padding16, Styles.borderRadius8, Styles.backgroundColorWhite],
                overScrollMode: 'never',
                showsVerticalScrollIndicator: false,
                keyboardShouldPersistTaps: 'always'
            }} />
    );
}

