/*
 *   File : sip.js
 *   Author URI : https://evoqins.com
 *   Description :  sip listing screen
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState } from "react";
import { View, StatusBar, FlatList, ActivityIndicator } from "react-native";
import SafeAreaView from 'react-native-safe-area-view';
import Toast from 'react-native-toast-message';
import { useNavigation } from "@react-navigation/native";

// manual imports
import { Styles, COLORS } from "../../../Theme";
import { CustomNavBar } from "../../Components/Header";
import { SIPCard } from "../../Components/Card";
import { CustomTab } from "../../Components/Header";
import { Service } from "../../../Service";
import { ToastView } from "../../Components/Toast";
import { ListEmptyComponent } from "../../Components/ListEmptyComponent";

const TABS_DATA = [
    {
        id: 1,
        name: 'Current schedules',
        disabled: false,
    },
    {
        id: 2,
        name: 'Executed SIPs',
        disabled: false,
    }
];

const ACTIVE_SIPS = [
    {
        "sip_id": 517,
        "goal_id": 579,
        "name": "ICICI Prudential Nifty Next 50 Index Fund - Growth",
        "amount": 5000.0,
        "date": 1,
        "next_sip_date": "01 May 2024",
        "sip_date": "1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28",
        "edit_sip_amount_enabled": false
    },
    {
        "sip_id": 489,
        "goal_id": 575,
        "name": "Invest for emergency funds",
        "amount": 50000.0,
        "date": 1,
        "next_sip_date": "01 December 2024",
        "sip_date": "1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28",
        "edit_sip_amount_enabled": false
    },
    {
        "sip_id": 490,
        "goal_id": 576,
        "name": "Invest for buying your dream home",
        "amount": 5000.0,
        "date": 1,
        "next_sip_date": "01 December 2024",
        "sip_date": "1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28",
        "edit_sip_amount_enabled": false
    }
];

const EXECUTED_SIPS = [
    {
        "order_id": 1361,
        "name": "Invest for buying your dream home",
        "amount": 5000.0,
        "executed_date": "29 Feb 2024",
        "status": "Processing",
        "edit_sip_amount_enabled": false
    },
    {
        "order_id": 1363,
        "name": "Invest for buying your dream home",
        "amount": 5000.0,
        "executed_date": "29 Feb 2024",
        "status": "Processing",
        "edit_sip_amount_enabled": false
    },
    {
        "order_id": 1362,
        "name": "Invest for emergency funds",
        "amount": 50000.0,
        "executed_date": "29 Feb 2024",
        "status": "Processing",
        "edit_sip_amount_enabled": false
    },
    {
        "order_id": 1364,
        "name": "Nippon India Banking & Financial Services Fund-Growth Plan-Growth Option",
        "amount": 7000.0,
        "executed_date": "29 Feb 2024",
        "status": "Processing",
        "edit_sip_amount_enabled": false
    },
    {
        "order_id": 1314,
        "name": "ICICI Prudential Nifty Next 50 Index Fund - Growth",
        "amount": 5000.0,
        "executed_date": "31 Jan 2024",
        "status": "Success",
        "edit_sip_amount_enabled": false
    }
];

export default function Sip() {

    // navigation declaration
    const navigation = useNavigation();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [activeTab, setActiveTab] = useState(TABS_DATA[0].id);
    const [activeSIPs, setActiveSIPs] = useState([]);
    const [processedSIPs, setProcessedSIPs] = useState([]);

    useEffect(() => {
        _getSIPList();
        const unSubscribe = navigation.addListener('focus', () => {
            _getSIPList();
        })
        return unSubscribe;
    }, [activeTab, navigation]);

    // selected_data
    const _handleSelectTab = (item) => {
        setActiveTab(item.id);
    }

    // handling life goal if user is not logged in
    const _handleLifeGoal = () => {
        navigation.navigate('life-goals-stack');
    }

    // API - api to get the sip list
    const _getSIPList = async () => {


        if ( activeTab == 1){
            setActiveSIPs(ACTIVE_SIPS);
        } else {
            setProcessedSIPs(EXECUTED_SIPS);
        }
        setScreenLoading(false);
        return;

        let is_get = true;
        let api = activeTab == 1 ? 'sip/active-list' : 'sip/processed-list';

        try {
            setScreenLoading(true);
            let response = await Service(is_get, api, null);
            console.log(api + ' response |', JSON.stringify(response));
            if (response.status_code = 200) {
                if (activeTab == 1) {
                    setActiveSIPs(response.data);
                } else {
                    setProcessedSIPs(response.data);
                }
            }
            setScreenLoading(false);
        } catch (error) {
            setScreenLoading(false);
            // console.log(api + ' error |', error);
        }
    }

    // API - api to cancel the sip
    const _handleCancelSIP = async (id) => {
        let is_get = false;
        let api = 'sip/cancel';
        let params = {
            sip_id: id
        };

        try {
            setScreenLoading(true);
            let response = await Service(is_get, api, params);
            // console.log(api + ' response |', response);
            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: 'SIP cancelled successfully' });
                _getSIPList();
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setScreenLoading(false);
            }
        } catch (error) {
            setScreenLoading(false);
            // console.log(api + ' error |', error);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.paddingHorizontal16]}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.WHITE} />

            {/* navigation bar */}
            <CustomNavBar navigationEnabled={true}
                title={'Manage SIP'} />

            {/*  select tab bar  */}
            <CustomTab activeTab={activeTab}
                data={TABS_DATA}
                disabled={screenLoading}
                onSelectTab={_handleSelectTab} />

            {
                screenLoading == true ? (
                    <View style={[Styles.flexOne, Styles.center]}>
                        <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                    </View>
                ) : (
                    <View style={[Styles.flexOne]}>
                        <FlatList data={activeTab == 1 ? activeSIPs : processedSIPs}
                            bounces={false}
                            overScrollMode={'never'}
                            keyboardShouldPersistTaps='always'
                            keyExtractor={(item, i) => `key-${i}`}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={[Styles.backgroundColorWhite]}
                            renderItem={({ item, index }) => {
                                return (
                                    <SIPCard data={item}
                                        type={activeTab}
                                        onCancelSIP={_handleCancelSIP} />
                                )
                            }}
                            ListEmptyComponent={() => {
                                return (
                                    <View style={[Styles.alignItemsCenter, Styles.paddingTop32]}>
                                        <ListEmptyComponent type={1}
                                            image={require('../../../Assets/images/empty_sip.png')}
                                            text='No result found'
                                            description='There is nothing to show right now  '
                                            label='Start investing'
                                            onPress={() => _handleLifeGoal()} />
                                    </View>
                                )
                            }} />
                    </View>
                )
            }

            {/* toaster */}
            <ToastView />
        </SafeAreaView>
    );
}