/*
 *   File : basket-list.js
 *   Author URI : https://evoqins.com
 *   Description : Basket goals screen
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef } from "react";
import { View, Text, ScrollView, StatusBar, FlatList } from 'react-native';
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { TabHeader } from "../../Components/Header";
import { BasketCard, GoalCard } from "../../Components/Card";
import { Service } from "../../../Service";
import { ActivityIndicator } from "react-native";
import { _getProfile } from "../../../Helper";
import { TouchableOpacity } from "react-native";

export default function BasketList() {

    // navigation variables
    const navigation = useNavigation();

    // useState variables
    const [loader, setLoader] = useState(true);
    const [basketsList, setBasketsList] = useState([]);

    useEffect(() => {
        _getBasketsList();
    }, []);

    // handling goal press
    const _handleBasketPress = async (id) => {
        let user_status = await _getProfile();
        if (user_status.status == true) {
            // navigation.navigate(screen, { goal_id: id });
            navigation.navigate('basket-detail', { id: id });
        } else {
            navigation.navigate('signIn');
        }
    }

    //handing back to home
    const _goBack = () => {
        navigation.navigate('home');
    }

    // API - baskets list
    const _getBasketsList = async () => {
        let api = 'baskets/list';
        let isGet = true;
        let params = null;

        try {
            setLoader(true);
            var response = await Service(isGet, api, params);
            console.log(api, 'response |', response);
            
            if (response.status_code == 200) {
                setBasketsList(response.data);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setLoader(false);
        } catch (error) {
            // console.log(api + ' error |', error);
            setLoader(false);
        }
    };


    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.WHITE} />

            <View style={[Styles.paddingHorizontal16, Styles.rowCenter, Styles.paddingTop16]}>
                {/* <View style={[Styles.paddingRight16]}>
                    <TouchableOpacity hitSlop={Styles.hitSlop5}
                        activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _goBack()}>
                        <Icon name='arrow-left'
                            size={CONSTANTS.Width16}
                            color={COLORS.THEME_BLACK} />
                    </TouchableOpacity>
                </View> */}
                {/* tab header */}
                <TabHeader title={'Baskets'}
                    type={1} />
            </View>

            {/* goals list */}
            {
                loader == true ? (
                    <View style={[Styles.flexOne, Styles.center]}>
                        <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                    </View>
                ) : (
                    // goalsListDatas
                    <FlatList data={basketsList}
                        bounces={false}
                        overScrollMode={'never'}
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps={'always'}
                        keyExtractor={(item, i) => `key-${i}`}
                        contentContainerStyle={[Styles.paddingHorizontal16, Styles.paddingTop8, Styles.paddingBottom16]}
                        numColumns={2}
                        renderItem={({ item, index }) => {
                            return (
                                <View style={[Styles.fullWidth50, index % 2 != 0 ? Styles.marginLeft8 : null]}>
                                    <BasketCard goal={item}
                                        onPress={_handleBasketPress} />
                                </View>
                            )
                        }} />
                )
            }
        </SafeAreaView>
    )
}