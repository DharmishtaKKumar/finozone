/*
 *   File : goal-list.js
 *   Author URI : https://evoqins.com
 *   Description : Life goals screen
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
import { GoalCard } from "../../Components/Card";
import { Service } from "../../../Service";
import { ActivityIndicator } from "react-native";
import { _getProfile } from "../../../Helper";

export default function LifeGoals() {

    // navigation variables
    const navigation = useNavigation();

    // useState variables
    const [loader, setLoader] = useState(false);
    const [goalsList, setGoalsList] = useState([]);

    useEffect(() => {
        _getGoalList();
    }, []);

    // handling goal press
    const _handleGoalPress = async (id, screen) => {
        let user_status = await _getProfile();

        if (user_status.status == true) {
            navigation.navigate(screen, { goal_id: id });
        } else {
            navigation.navigate('signIn');
        }

    }

    // API - Goals list
    const _getGoalList = async () => {
        let api = 'goal/list';
        let isGet = true;
        let params = null;

        try {
            setLoader(true);
            var response = await Service(isGet, api, params);
            // console.log('goal response???', response)
            if (response.status_code == 200) {
                setGoalsList(response.data);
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

            <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
                {/* tab header */}
                <TabHeader title={'Life goals'}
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
                    <FlatList data={goalsList}
                        bounces={false}
                        overScrollMode={'never'}
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps={'always'}
                        keyExtractor={(item, i) => `key-${i}`}
                        contentContainerStyle={[Styles.paddingHorizontal16, Styles.paddingTop8, Styles.paddingBottom16]}
                        numColumns={2}
                        renderItem={({ item, index }) => {
                            return (
                                <View style={[Styles.flexOne, index % 2 == 0 ? Styles.marginRight8 : null]}>
                                    <GoalCard goal={item}
                                        onPress={_handleGoalPress} />
                                </View>
                            )
                        }} />
                )
            }
        </SafeAreaView>
    )
}