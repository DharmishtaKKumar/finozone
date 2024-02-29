/*
 *   File : goal-funds.js
 *   Author URI : https://evoqins.com
 *   Description : component for list of funds in a goal
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useEffect, useState, memo } from "react";
import { View, Text, TouchableOpacity, FlatList } from 'react-native'
import { useNavigation } from "@react-navigation/native";

//manual import
import { CONSTANTS, Styles } from "../../../Theme";

export default memo(GoalFunds);
function GoalFunds(props) {

    // useStates variables
    const [data, setData] = useState(props.data);

    // navigation declaration
    const navigation = useNavigation();

    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    // handling fund press
    const _handleFund = (mf_id) => {
        navigation.navigate('fundDetail', { can_invest: false, mf_id: mf_id });
    }

    return (
        <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderRadius16, Styles.padding16, Styles.marginBottom24, Styles.borderWidth1, Styles.borderColorGreyishWhite, Styles.boxShadow]}>
            <View style={[Styles.row, Styles.spaceBetween]}>
                <Text style={[Styles.manropeSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorSecondaryGrey]}>
                    Fund name
                </Text>
                <Text style={[Styles.manropeSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorSecondaryGrey, Styles.width70, Styles.textAlignCenter]}>
                    Allocation
                </Text>
            </View>
            
            {/* fund datas */}
            <FlatList data={data}
                bounces={false}
                style={[Styles.flexOne]}
                contentContainerStyle={[Styles.flexGrowOne]}
                showsHorizontalScrollIndicator={false}
                overScrollMode={'never'}
                keyExtractor={(item, i) => `key-${i}`}
                renderItem={({ item }) => {
                    return (
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _handleFund(item.mf_id)}
                            style={[Styles.row, Styles.spaceBetween, Styles.marginTop16]}>
                            <Text style={[Styles.manropeMedium, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlackTheme, Styles.flexOne, Styles.marginRight20]}>
                                {item.mf_name}
                            </Text>
                            <Text style={[Styles.manropeSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlackTheme, Styles.width70, Styles.textAlignCenter]}>
                                {item.allocation}
                            </Text>
                        </TouchableOpacity>
                    )
                }
                }
            />
        </View>
    )
}