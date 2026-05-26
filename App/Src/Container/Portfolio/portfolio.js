/*
 *   File : portfolio.js
 *   Author URI : https://evoqins.com
 *   Description : my portfolio screen
 *   Integrations : react-redux
 *   Version : v1.1
 */

import React, { useState, useEffect, useRef } from "react";
import { View, Text, ScrollView, StatusBar, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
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
        name: 'Fund Level'
    },
    // {
    //     id: 2,
    //     name: 'Goal Level'
    // },
    {
        id: 3,
        name: 'Basket Level'
    },
];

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

    useEffect(() => {
        if (initialRender.current == false) {
            _getDashboardHoldings();
        }
    }, [holdingsTypeId, screenLoader]);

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
        console.log('id :::', id );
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
        let get = false;
        let api = 'dashboard/holdings';
        let params = {
            investment_type: holdingsTypeId
        };

        try {
            setHoldingsLoader(true);
            let response = await Service(get, api, params);
            console.log(api, 'response |', JSON.stringify(response), params);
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
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            edges= {CONSTANTS.edges}>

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
                    <ScrollView style={[Styles.flexGrowOne, Styles.backgroundColorWhite, Styles.paddingHorizontal16]}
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
                                            <View style= {Styles.paddingBottom80}>
                                                {/* investment card */}
                                                <Text style={[Styles.manropeSemiBold, Styles.fontSize18, Styles.lineHeight24, Styles.colorBlackTheme]}>
                                                    Summary
                                                </Text>

                                                <InvestmentSummaryCard data={portfolio} />

                                                {/* processing amount card */}
                                                {
                                                    portfolio?.summary?.processing_amount.total > 0 &&

                                                    <TouchableOpacity style={[Styles.paddingHorizontal16, Styles.backgroundColorWhite, Styles.borderRadius8, assetsAllocationData.length != 0 && Styles.marginBottom16, Styles.borderWidth1, Styles.borderColorGreyishWhite, Styles.boxShadow]}
                                                        activeOpacity={CONSTANTS.activeOpacity}
                                                        onPress={_handleProcessAmt}>
                                                        <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop16, Styles.paddingBottom8]}>
                                                            <Text style={[Styles.fontSize16, Styles.manropeSemiBold, Styles.colorRaisinBlack, Styles.lineHeight20]}>
                                                                Processing amount
                                                            </Text>
                                                            <View>
                                                                <Icon name={'chevron-right'}
                                                                    size={CONSTANTS.Width24}
                                                                    color={COLORS.THEME_BLACK} />
                                                            </View>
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
                                                                        Wait for Today + 5 days to get reflected in your account.
                                                                    </Text>
                                                                </View>
                                                            </View>
                                                        </View>
                                                    </TouchableOpacity>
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
                                                            {holdingsTypeId == null ? 'All' : holdingsTypeId == 1 ? 'Fund' : holdingsTypeId == 2 ? 'Goal' : 'Basket'}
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
                                                                            text='No data found'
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