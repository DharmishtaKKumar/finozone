/*
 *   File : portfolio.js
 *   Author URI : https://evoqins.com
 *   Description : my portfolio screen
 *   Integrations : react-redux
 *   Version : v1.1
 */

import React, { useState, useEffect, useRef } from "react";
import { View, Text, ScrollView, StatusBar, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";
import { useSelector } from "react-redux";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { TabHeader } from "../../Components/Header";
import { PortfolioCard } from "../../Components/Card";
import { HoldingsFilterModal } from "../../Components/Modal";
import { Service } from "../../../Service";
import { ListEmptyComponent } from "../../Components/ListEmptyComponent";
import InvestmentSummaryCard from "../../Components/Card/investment-summary";
import { _formatToRupees } from "../../../Helper/converter";
import { Store } from "../../../Store";
import { _getProfile } from "../../../Helper";

CATEGORIES = [
    {
        id: null,
        name: 'All'
    },
    {
        id: 1,
        name: 'Goal Level'
    },
    {
        id: 2,
        name: 'Fund Level'
    },
];

const ALL_DATA =  [
    {
        "mf_id": 19,
        "scheme_code": "21826",
        "sip_available": true,
        "lumpsum_available": true,
        "type": "Fund",
        "name": "ICICI Prudential Nifty Next 50 Index Fund - Growth",
        "invested_amount": 0.0,
        "invested_amount_text": "₹0.0",
        "current_amount": 0.0,
        "current_amount_text": "₹0.0",
        "returns_amount": 0.0,
        "returns_amount_text": "₹0.0",
        "returns_percentage": 0.0,
        "returns_percentage_text": "0.0%",
        "monthly_sip": "₹5000.0",
        "achieved": null,
        "icon": "https://zappa-9dc5cpgcl.s3.ap-south-1.amazonaws.com/public/amc-images/icici_groww.png"
    },
    {
        "goal_id": 576,
        "type": "Goal",
        "name": "Invest for buying your dream home",
        "invested_amount": 48978.1,
        "invested_amount_text": "₹48978.1",
        "current_amount": 50152.83,
        "current_amount_text": "₹50152.83",
        "returns_amount": 1174.74,
        "returns_amount_text": "₹1174.74",
        "returns_percentage": 2.4,
        "returns_percentage_text": "2.4%",
        "monthly_sip": "₹5000.0",
        "achieved": "5.45%",
        "icon": "https://finvesto-static-assets.s3.ap-south-1.amazonaws.com/goals/icon/house.png"
    },
    {
        "goal_id": 575,
        "type": "Goal",
        "name": "Invest for emergency funds",
        "invested_amount": 250000.0,
        "invested_amount_text": "₹250000.0",
        "current_amount": 255879.03,
        "current_amount_text": "₹255879.03",
        "returns_amount": 5879.03,
        "returns_amount_text": "₹5879.03",
        "returns_percentage": 2.35,
        "returns_percentage_text": "2.35%",
        "monthly_sip": "₹50000.0",
        "achieved": "2.93%",
        "icon": "https://finvesto-static-assets.s3.ap-south-1.amazonaws.com/goals/icon/emergency.png"
    },
    {
        "goal_id": 574,
        "type": "Goal",
        "name": "Invest for buying your dream home",
        "invested_amount": 80000.0,
        "invested_amount_text": "₹80000.0",
        "current_amount": 81881.28,
        "current_amount_text": "₹81881.28",
        "returns_amount": 1881.28,
        "returns_amount_text": "₹1881.28",
        "returns_percentage": 2.35,
        "returns_percentage_text": "2.35%",
        "monthly_sip": null,
        "achieved": "8.38%",
        "icon": "https://finvesto-static-assets.s3.ap-south-1.amazonaws.com/goals/icon/house.png"
    }
];

const GOAL_DATA = [
    {
        "goal_id": 576,
        "type": "Goal",
        "name": "Invest for buying your dream home",
        "invested_amount": 48978.1,
        "invested_amount_text": "₹48978.1",
        "current_amount": 50152.83,
        "current_amount_text": "₹50152.83",
        "returns_amount": 1174.74,
        "returns_amount_text": "₹1174.74",
        "returns_percentage": 2.4,
        "returns_percentage_text": "2.4%",
        "monthly_sip": "₹5000.0",
        "achieved": "5.45%",
        "icon": "https://finvesto-static-assets.s3.ap-south-1.amazonaws.com/goals/icon/house.png"
    },
    {
        "goal_id": 575,
        "type": "Goal",
        "name": "Invest for emergency funds",
        "invested_amount": 250000.0,
        "invested_amount_text": "₹250000.0",
        "current_amount": 255879.03,
        "current_amount_text": "₹255879.03",
        "returns_amount": 5879.03,
        "returns_amount_text": "₹5879.03",
        "returns_percentage": 2.35,
        "returns_percentage_text": "2.35%",
        "monthly_sip": "₹50000.0",
        "achieved": "2.93%",
        "icon": "https://finvesto-static-assets.s3.ap-south-1.amazonaws.com/goals/icon/emergency.png"
    },
    {
        "goal_id": 574,
        "type": "Goal",
        "name": "Invest for buying your dream home",
        "invested_amount": 80000.0,
        "invested_amount_text": "₹80000.0",
        "current_amount": 81881.28,
        "current_amount_text": "₹81881.28",
        "returns_amount": 1881.28,
        "returns_amount_text": "₹1881.28",
        "returns_percentage": 2.35,
        "returns_percentage_text": "2.35%",
        "monthly_sip": null,
        "achieved": "8.38%",
        "icon": "https://finvesto-static-assets.s3.ap-south-1.amazonaws.com/goals/icon/house.png"
    }
];

const MF_DATA = [
    {
        "mf_id": 19,
        "scheme_code": "21826",
        "sip_available": true,
        "lumpsum_available": true,
        "type": "Fund",
        "name": "ICICI Prudential Nifty Next 50 Index Fund - Growth",
        "invested_amount": 0.0,
        "invested_amount_text": "₹0.0",
        "current_amount": 0.0,
        "current_amount_text": "₹0.0",
        "returns_amount": 0.0,
        "returns_amount_text": "₹0.0",
        "returns_percentage": 0.0,
        "returns_percentage_text": "0.0%",
        "monthly_sip": "₹5000.0",
        "achieved": null,
        "icon": "https://zappa-9dc5cpgcl.s3.ap-south-1.amazonaws.com/public/amc-images/icici_groww.png"
    }
];

const PORTFOLIO_DATA = {
    "summary": {
        "invested_amount": 378978.1,
        "invested_amount_text": "₹3,78,978.1",
        "current_amount": 387913.15,
        "current_amount_text": "₹3,87,913.15",
        "returns_amount": 8935,
        "returns_amount_text": "₹8,935",
        "returns_percentage": 2.36,
        "returns_percentage_text": "2.36%",
        "processing_amount": {
            "total": 67000.0,
            "total_text": "₹67,000.0",
            "purchase_amount": 67000.0,
            "purchase_amount_text": "₹67,000.0",
            "withdraw_amount": 0.0,
            "withdraw_amount_text": "₹0.0"
        },
        "xirr": 29.44,
        "xirr_text": "29.44%"
    },
    "asset_allocation": [
        {
            "asset_class": "Debt",
            "percentage": 30.0,
            "color": "#1329E6"
        },
        {
            "asset_class": "Other",
            "percentage": 0.0,
            "color": "#644DEC"
        },
        {
            "asset_class": "Equity",
            "percentage": 39.99,
            "color": "#8C65EC"
        },
        {
            "asset_class": "Hybrid",
            "percentage": 30.00999999999999,
            "color": "#9A87F1"
        }
    ]
};

export default function Portfolio() {

    // navigation declaration
    const navigation = useNavigation();

    // useRef variables
    const initialRender = useRef(true);

    // useState variables
    const [screenLoader, setScreenLoader] = useState(true);
    const [holdingsLoader, setHoldingsLoader] = useState(true);
    const [signupProgress, setSignupProgress] = useState('');
    const [filterModalVisible, setFilterModalVisible] = useState(false);
    const [portfolio, setPortfolio] = useState({});
    const [assetsAllocationData, setAssetsAllocationData] = useState([]);
    const [holdingsData, setHoldingData] = useState([]);
    const [holdingsTypeId, setHoldingsTypeId] = useState(null);

    const USER_TOKEN = useSelector((state) => state.Reducer.USER_TOKEN);

    useEffect(() => {
        const unSubscribe = navigation.addListener('focus', async () => {
            setScreenLoader(true);
            let user_status = await _getProfile();
            if (user_status.status == true) {
                _getDashboard();
            } else {
                setScreenLoader(false);
            }
            let progress = Store.getState().Reducer.USER_DATA;
            setSignupProgress(progress.signup_progress_status);
        });
        return unSubscribe;
    }, [navigation]);

    // useEffect(() => {
    //     if (initialRender.current == false) {
    //         _getDashboardHoldings();
    //     }
    // }, [holdingsTypeId, screenLoader]);
    useEffect(() => {
        _getDashboardHoldings();
    }, []);


    useEffect(() => {
        if (USER_TOKEN == null) {
            setSignupProgress('');
        }
    }, [USER_TOKEN]);

    // handling holdings filter
    const _closeModal = (status, id) => {
        setFilterModalVisible(status);
    }

    //handling filter modal
    const _handleFilterVisible = (status) => {
        setFilterModalVisible(status);
    }

    // holding filter ID
    const _handleChangeFilter = async (id) => {
        setHoldingsTypeId(id);
    }

    // handling signin if user is not logged in
    const _handleSignIn = () => {
        navigation.navigate('signIn');
    }

    // handling investment if user is not invested 
    const _handleInvestment = () => {
        navigation.navigate('life-goals-stack');
    }

    function _handleProcessAmt() {
        navigation.navigate('orders')
    }

    // API - get dashboard
    async function _getDashboard() {

        
        setPortfolio(PORTFOLIO_DATA);
        setScreenLoader(false);
        return;

        let get = true;
        let api = 'dashboard/get';
        let params = null;

        try {
            setScreenLoader(true);
            let response = await Service(get, api, params);
            // console.log(api, 'response |', JSON.stringify(response));
            if (response.status_code == 200) {
                setPortfolio(response.data);
                let { asset_allocation } = response.data;
                setAssetsAllocationData(asset_allocation);
                initialRender.current = false;
            } else if (response.status_code == 400) {
                setPortfolio({});
            }
            setScreenLoader(false);
        } catch (err) {
            // console.log('err', err);
        }
    };

    // API - get holdings of selected type
    async function _getDashboardHoldings() {
        if (holdingsTypeId == null) {
            setHoldingData(ALL_DATA);
        } else if (holdingsTypeId == 1) {
            setHoldingData(GOAL_DATA);
        } else {
            setHoldingData(MF_DATA);
        }
        setHoldingsLoader(false);
        
        return;

        let get = false;
        let api = 'dashboard/holdings';
        let params = {
            is_goal: holdingsTypeId == null ? null : holdingsTypeId == 1 ? true : false
        };

        try {
            setHoldingsLoader(true);
            let response = await Service(get, api, params);
            // console.log(api, 'response |', JSON.stringify(response));
            if (response.status_code == 200) {
                setHoldingData(response.data);
            } else if (response.status_code == 400) {
                setHoldingData([]);
            }
            setHoldingsLoader(false);
        } catch (err) {
            setHoldingsLoader(false);
            // console.log('err', err);
        }
    };

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'}
                backgroundColor={COLORS.WHITE} />

            {/* tab header */}
            {
                (signupProgress == 'INVESTED' || true) ?
                    <View style={[Styles.padding16]}>
                        <TabHeader title={'Portfolio'}
                            type={1} />
                    </View>
                    :
                    null
            }

            {
                screenLoader == true ? (
                    <View style={[Styles.flexOne, Styles.center]}>
                        <ActivityIndicator size={'small'}
                            color={COLORS.PRIMARY_COLOR} />
                    </View>
                ) : (
                    <ScrollView style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.paddingHorizontal16]}
                        showsVerticalScrollIndicator={false}
                        scrollEnabled={true}
                        bounces={false}
                        overScrollMode={'never'}>

                        {
                            //user who haven't logged in
                            (USER_TOKEN != null) ?
                                (
                                    // invested in any goals or funds, view invested cards, processing amount cards, scheme distribution or else view empty component
                                    (signupProgress != 'INVESTED' && false) ?
                                        <View style={[Styles.paddingTop182]}>
                                            <ListEmptyComponent type={1}
                                                image={require("../../../Assets/images/empty.png")}
                                                text='Investment not yet done'
                                                description='There is nothing to show right now '
                                                label='Start investing'
                                                onPress={() => _handleInvestment()} />
                                        </View>
                                        :
                                        (
                                            <View>
                                                {/* investment card */}
                                                <Text style={[Styles.manropeSemiBold, Styles.fontSize18, Styles.lineHeight24, Styles.colorBlackTheme]}>
                                                    Summary
                                                </Text>

                                                <InvestmentSummaryCard data={portfolio} />

                                                {/* processing amount card */}
                                                {
                                                    portfolio?.summary?.processing_amount.total > 0 &&

                                                    <View style={[Styles.paddingHorizontal16, Styles.backgroundColorWhite, Styles.borderRadius8, assetsAllocationData.length != 0 && Styles.marginBottom16, Styles.borderWidth1, Styles.borderColorGreyishWhite, Styles.boxShadow]}>
                                                        <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop16, Styles.paddingBottom8]}>
                                                            <Text style={[Styles.fontSize16, Styles.manropeSemiBold, Styles.colorRaisinBlack, Styles.lineHeight20]}>
                                                                Processing amount
                                                            </Text>
                                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                onPress={_handleProcessAmt}>
                                                                <Icon name={'chevron-right'}
                                                                    size={CONSTANTS.Width24}
                                                                    color={COLORS.THEME_BLACK} />
                                                            </TouchableOpacity>
                                                        </View>

                                                        <Text style={[Styles.manropeBold, Styles.fontSize18, Styles.lineHeight24, Styles.colorGreen]}>
                                                            {portfolio.summary.processing_amount.total_text}
                                                        </Text>

                                                        {
                                                            portfolio.summary.processing_amount.purchase_amount > 0 &&
                                                            <View style={[Styles.row, Styles.spaceBetween, Styles.marginTop8]}>
                                                                <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.colorSecondaryGrey]}>
                                                                    Purchase amount
                                                                </Text>
                                                                <Text style={[Styles.fontSize14, Styles.manropeSemiBold, Styles.lineHeight24, Styles.colorRaisinBlack]}>
                                                                    {portfolio.summary.processing_amount.purchase_amount_text}
                                                                </Text>
                                                            </View>
                                                        }

                                                        {
                                                            portfolio.summary.processing_amount.withdraw_amount > 0 &&
                                                            <View style={[Styles.row, Styles.spaceBetween, Styles.marginTop8]}>
                                                                <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.colorSecondaryGrey]}>
                                                                    Withdraw amount
                                                                </Text>
                                                                <Text style={[Styles.fontSize14, Styles.manropeSemiBold, Styles.lineHeight24, Styles.colorRaisinBlack]}>
                                                                    {portfolio.summary.processing_amount.withdraw_amount_text}
                                                                </Text>
                                                            </View>
                                                        }

                                                        <View style={[Styles.padding8, Styles.backgroundColorGreyWhite, Styles.borderRadius8, Styles.marginVertical16]}>
                                                            <View style={[Styles.row]}>
                                                                <Icon name={'info'}
                                                                    size={CONSTANTS.Width19}
                                                                    color={COLORS.THEME_BLACK}
                                                                    style={[Styles.paddingHorizontal8]} />
                                                                <View style={[Styles.Width245]}>
                                                                    <Text style={[Styles.fontSize12, Styles.manropeMedium, Styles.lineHeight18, Styles.colorSecondaryGrey]}>
                                                                        Wait for T+5 days to get reflected in your account.
                                                                    </Text>
                                                                </View>
                                                            </View>
                                                        </View>
                                                    </View>
                                                }

                                                {/* scheme distribution */}
                                                {
                                                    assetsAllocationData.length != 0 &&
                                                    <View style={[Styles.padding16, Styles.backgroundColorWhite, Styles.borderRadius16, Styles.borderWidth1, Styles.borderColorGreyishWhite, Styles.boxShadow]}>
                                                        <Text style={[Styles.manropeSemiBold, Styles.fontSize16, Styles.lineHeight20, Styles.colorBlackTheme]}>
                                                            Scheme distribution
                                                        </Text>

                                                        <View style={[Styles.height40, Styles.row, Styles.marginVertical16]}>
                                                            {
                                                                assetsAllocationData.map((item, index) => {
                                                                    return (
                                                                        <View key={index}
                                                                            style={[index == 0 && [Styles.borderTopLeftRadius8, Styles.borderBottomLeftRadius8], index == assetsAllocationData.length - 1 && [Styles.borderTopRightRadius8, Styles.borderBottomRightRadius8], Styles.height40, { backgroundColor: item.color, width: (CONSTANTS.Width - CONSTANTS.Width64) * (item.percentage) / 100 }]} />
                                                                    )
                                                                })
                                                            }
                                                        </View>

                                                        <View style={[Styles.rowCenter, Styles.alignContentCenter, Styles.alignItemsCenter, Styles.flexWrap]}>
                                                            {
                                                                assetsAllocationData.map((item, index) => {
                                                                    return (
                                                                        <View key={index}
                                                                            style={[Styles.rowCenter, Styles.marginBottom8, Styles.paddingRight16]}>
                                                                            <View style={[Styles.heightWidth12, Styles.textAlignCenter, Styles.alignItemsCenter, Styles.borderRadius8, Styles.marginRight8, { backgroundColor: item.color }]} />
                                                                            <Text style={[Styles.manropeRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorSecondaryGrey]}>
                                                                                {item.asset_class}  <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                                                                                    {Math.round(item.percentage * 100) / 100}%
                                                                                </Text>
                                                                            </Text>
                                                                        </View>
                                                                    )
                                                                })
                                                            }
                                                        </View>
                                                    </View>
                                                }

                                                <View style={[Styles.rowSpaceCenter, Styles.marginTop24, Styles.marginBottom16]}>
                                                    <Text style={[Styles.manropeSemiBold, Styles.fontSize18, Styles.lineHeight24, Styles.colorBlackTheme]}>
                                                        My Holdings
                                                    </Text>

                                                    {/* selections of holdings type Ids */}
                                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                        style={[Styles.rowCenter]}
                                                        disabled={holdingsLoader}
                                                        onPress={() => _handleFilterVisible(true)}>
                                                        <Text style={[Styles.manropeRegular, Styles.fontSize16, Styles.lineHeight20, Styles.colorPrimary]}>
                                                            {holdingsTypeId == null ? 'All' : holdingsTypeId == 1 ? 'Goal' : 'Fund'}
                                                        </Text>
                                                        <Icon name={'chevron-right'}
                                                            size={CONSTANTS.Width14}
                                                            color={COLORS.PRIMARY_COLOR}
                                                            style={[Styles.transForm90, Styles.marginLeft4]} />
                                                    </TouchableOpacity>
                                                </View>

                                                {
                                                    holdingsLoader == true ? (
                                                        <View style={[Styles.height100, Styles.center]}>
                                                            <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                                                        </View>
                                                    ) : (
                                                        // holding datas
                                                        <FlatList data={holdingsData}
                                                            bounces={false}
                                                            overScrollMode={'never'}
                                                            showsVerticalScrollIndicator={false}
                                                            keyExtractor={(item, i) => `key-${i}`}
                                                            renderItem={({ item, index }) => {
                                                                return (
                                                                    <View style={[Styles.flexOne]}>
                                                                        <PortfolioCard data={item} />
                                                                    </View>
                                                                )
                                                            }}

                                                            //no data then view list empty component
                                                            ListEmptyComponent={() => {
                                                                return (
                                                                    <View style={[Styles.marginVertical16, Styles.center]}>
                                                                        <ListEmptyComponent
                                                                            image={require("../../../Assets/images/empty.png")}
                                                                            text='No result found'
                                                                            description='There is nothing to show right now ' />
                                                                    </View>
                                                                )
                                                            }} />
                                                    )
                                                }
                                            </View>
                                        )
                                )
                                :
                                <View style={[Styles.paddingTop182]}>
                                    <ListEmptyComponent type={1}
                                        image={require("../../../Assets/images/empty.png")}
                                        text='No result found'
                                        description='There is nothing to show right now '
                                        label='SignIn'
                                        onPress={() => _handleSignIn()} />
                                </View>
                        }
                    </ScrollView>
                )
            }

            {
                // Holding filter modal
                filterModalVisible == true &&
                <HoldingsFilterModal show={filterModalVisible}
                    onClose={_closeModal}
                    categories={CATEGORIES}
                    selectedId={holdingsTypeId}
                    onChangeFilter={_handleChangeFilter} />
            }

        </SafeAreaView>
    )
}