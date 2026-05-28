/*
 *   File : basket-detail.js
 *   Author URI : https://evoqins.com
 *   Description : basket details screen of holdings
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState, useEffect, Fragment } from "react";
import { View, Text, StatusBar, ScrollView, FlatList, TouchableOpacity, ActivityIndicator, Image } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

// manual imports
import { CustomNavBar } from "../../Components/Header";
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { _formatToRupees } from "../../../Helper/converter";
import { Service } from "../../../Service";
import { LineButton, PrimaryButton } from "../../Components/Button";
import { BasketAllocationCard } from "../../Components/Card";
import { _checkKycStatus, _getProfile } from "../../../Helper";
import { Store } from "../../../Store";

export default function BasketDetail(props) {
    // navigation declaration
    const navigation = useNavigation();
    let SIGNUP_PROGRESS_DATA = Store.getState().Reducer.SIGNUP_PROGRESS;
    

    // useState variables
    const [screenLoader, setScreenLoader] = useState(true);
    const [SIPLoader, setSIPLoader] = useState(false);
    const [lumpsumLoader, setLumpsumLoader] = useState(false);
    const [basketBasicData, setBasketBasicData] = useState({});

    useEffect(() => {
        _getBasketDetails();
    }, []);

    // handing go back
    const _goBack = () => {
        navigation.goBack();
    }

    //navigation to fundDetails screen
    // can_invest:true lets the standalone fund-detail "Start SIP / Lumpsum" CTA
    // render — same purchase flow as Explore -> fund-detail. Lets users buy a
    // single fund directly from inside a basket. The order-details + goal-funds
    // screens still pass false intentionally (read-only contexts).
    const _handleFund = (id) => {
        navigation.navigate('fundDetail', { can_invest: true, mf_id: id });
    }

    // API - handle Invest
    const _handleInvestment = async (tab) => {
        if (tab == 1) setSIPLoader(true); else setLumpsumLoader(true);
        let user_status = await _getProfile();

        if (user_status.status == false) {
            if (tab == 1) setSIPLoader(false); else setLumpsumLoader(false);
            navigation.navigate('signIn');
            return;
        }

        let kyc_status = await _checkKycStatus();
        if (kyc_status == 3) {
            let data = {
                id: props.route.params.id,
                flow: 'BASKET',
                type: null,
                available_investments: {
                    sip_invest: true,
                    lumpsum_invest: true,
                }
            }
            navigation.navigate('direct-investment', {
                data: data,
                activeTab: tab
            });
        } else if (kyc_status == 2) {
            Toast.show({ type: 'success', text1: 'Your KYC is under verification. We will update you on the status soon.' });
        } else if (kyc_status == 1) {
            // if (SIGNUP_PROGRESS_DATA.status == 'NOMINEE_ADDED') {
            //     navigation.navigate('documents');
            // } else {
                navigation.navigate('personalDetail');
            // }
        }
        if (tab == 1) setSIPLoader(false); else setLumpsumLoader(false);
    }

    // API - basket details
    const _getBasketDetails = async () => {
        let api = 'baskets/detail';
        let is_get = false;
        let params = {
            basket_id: props.route.params.id
        };

        try {
            setScreenLoader(true);
            var response = await Service(is_get, api, params);
            console.log(api, 'response |', JSON.stringify(response));

            if (response.status_code == 200) {
                setBasketBasicData(response.data);
                setScreenLoader(false);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setTimeout(() => {
                    navigation.goBack();
                }, 1000);
            }
        } catch (error) {
            console.log(api + ' catch error |', error);
        }
    }

    const DetailData = (props) => {
        return (
            <View style={[Styles.fullWidth50, Styles.paddingTop10]}>
                <Text style={[Styles.manropeRegular, Styles.colorSecondaryGrey, Styles.fontSize14, Styles.lineHeight20]}>
                    {props.title}
                </Text>
                {
                    (props.returns == true) ?
                        <Text style={[Styles.manropeSemiBold, (props.value >= '0') ? Styles.colorSuccessGreen : Styles.colorErrorRed, Styles.fontSize14, Styles.lineHeight20]}>
                            {props.value}
                        </Text>
                        :
                        <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                            {props.value}
                        </Text>
                }

            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorLightBlue]}
            edges= {CONSTANTS.edges}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.LIGHT_BLUE} />

            {/* navigation bar */}
            <View style={[Styles.paddingHorizontal16, Styles.backgroundColorLightBlue]}>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.paddingVertical16]}
                    hitSlop={Styles.hitSlop5}
                    onPress={() => _goBack()}>
                    <Icon name='arrow-left'
                        size={16}
                        color={COLORS.THEME_BLACK} />
                </TouchableOpacity>
            </View>

            {
                screenLoader == true ? (
                    <View style={[Styles.flexOne, Styles.center]}>
                        <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                    </View>
                ) : (
                    <View style={[Styles.flexOne, Styles.paddingHorizontal16]}>
                        <ScrollView style={[Styles.flexOne]}
                            contentContainerStyle={[Styles.paddingBottom24]}
                            showsVerticalScrollIndicator={false}
                            scrollEnabled={true}
                            bounces={false}
                            overScrollMode={'never'}>


                            <View style={[Styles.backgroundColorWhite, Styles.borderRadius16, Styles.bordelrWidth1, Styles.borderColorGrelyishWhite, Styles.boxShadow]}>
                                <View style={[Styles.row, Styles.spaceBetween]}>
                                    <View style={[Styles.padding16, Styles.flexOne]}>
                                        <Text style={[Styles.manropeBold, Styles.colorBlackTheme, Styles.fontSize24, Styles.lineHeight30, Styles.flexOne]}>
                                            {basketBasicData?.name}
                                        </Text>
                                    </View>
                                    <Image source={{ uri: basketBasicData?.icon }}
                                        style={[Styles.height52, Styles.Width52, Styles.marginRight16, Styles.marginTop20]}
                                        resizeMode='cover' />
                                </View>

                                <View style={[Styles.paddingHorizontal16, Styles.paddingTop20]}>
                                    <Text style={[Styles.manropeRegular, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20, Styles.flexOne]}>
                                       {basketBasicData?.content}
                                    </Text>

                                    <View style={[Styles.backgroundColorLightBlue, Styles.borderRadius8, Styles.marginTop12, Styles.paddingBottom8]}>
                                        <View style={[Styles.paddingHorizontal8, Styles.paddingTop16]}>
                                            <Text style={[Styles.manropeMedium, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20, Styles.flexOne]}>
                                                Why invest in High yield basket?
                                            </Text>

                                            <View>
                                                <FlatList data={basketBasicData?.why_invest}
                                                    bounces={false}
                                                    overScrollMode={'never'}
                                                    showsVerticalScrollIndicator={false}
                                                    keyboardShouldPersistTaps={'always'}
                                                    keyExtractor={(item, i) => `key-${i}`}
                                                    contentContainerStyle={[Styles.paddingTop8, Styles.paddingBottom16]}
                                                    numColumns={1}
                                                    renderItem={({ item, index }) => {
                                                        return (
                                                            <View style={[Styles.row, Styles.paddingBottom4]}>
                                                                <Icon name={'done'}
                                                                    size={CONSTANTS.Width20}
                                                                    style={[Styles.paddingRight4]}
                                                                    color={COLORS.SUCCESS_GREEN} />
                                                                <Text style={[Styles.manropeMedium, Styles.colorBlackTheme, Styles.fontSize12, Styles.lineHeight18, Styles.flexOne]}>
                                                                    {item}
                                                                </Text>
                                                            </View>
                                                        )
                                                    }} />
                                            </View>

                                            <View style={[Styles.width270, Styles.height2, Styles.backgroundColorLightGreyBlue]} />

                                            <View style={[Styles.row, Styles.flexWrap]}>
                                                <DetailData title={'Min. SIP'}
                                                    value={`₹${_formatToRupees(basketBasicData?.min_invest_sip)}`} />
                                                <DetailData title={'Min Lumpsum'}
                                                    value={`₹${_formatToRupees(basketBasicData?.min_lumspum_invest)}`} />
                                                <DetailData title={'Risk'}
                                                    value={basketBasicData?.risk} />
                                                <DetailData title={'Ideal for'}
                                                    value={basketBasicData?.ideal_for} />
                                                {/* <DetailData title={basketBasicData?.returns_label}
                                                    returns={true}
                                                    value={basketBasicData?.returns_text} /> */}
                                            </View>
                                        </View>
                                    </View>

                                    <View style={[Styles.paddingTop20]}>
                                        <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize16, Styles.lineHeight20, Styles.flexOne]}>
                                            Fund breakdown
                                        </Text>

                                        <View style={[Styles.paddingBottom12]}>
                                            <BasketAllocationCard data={basketBasicData?.asset_allocation || []} />
                                        </View>
                                    </View>

                                </View>
                            </View>

                            {
                                (basketBasicData?.scheme_allocation?.length != 0) && (
                                    <Fragment>
                                        <View style={[Styles.paddingTop24, Styles.paddingBottom16]}>
                                            <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize18, Styles.lineHeight24]}>
                                                Mutual funds & allocations
                                            </Text>
                                        </View>

                                        <View style={[Styles.backgroundColorWhite, Styles.borderRadius16, Styles.paddingHorizontal16, Styles.paddingTop16]}>
                                            <View style={[Styles.row, Styles.flexOne]}>
                                                <View style={[Styles.flexThree]}>
                                                    <Text style={[Styles.manropeSemiBold, Styles.colorSecondaryGrey, Styles.fontSize14, Styles.lineHeight24]}>
                                                        Fund name
                                                    </Text>
                                                </View>
                                                <View style={[Styles.flexOne]}>
                                                    <Text style={[Styles.manropeSemiBold, Styles.colorSecondaryGrey, Styles.fontSize14, Styles.lineHeight24]}>
                                                        Allocation
                                                    </Text>
                                                </View>
                                            </View>
                                            <FlatList data={basketBasicData?.scheme_allocation || []}
                                                bounces={false}
                                                overScrollMode={'never'}
                                                showsVerticalScrollIndicator={false}
                                                keyboardShouldPersistTaps={'always'}
                                                keyExtractor={(item, i) => `key-${i}`}
                                                contentContainerStyle={[Styles.paddingTop8]}
                                                numColumns={1}
                                                renderItem={({ item, index }) => {
                                                    return (
                                                        <View style={[Styles.row, Styles.flexOne, Styles.paddingBottom16]}>
                                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                style={[Styles.flexThree]}
                                                                onPress={() => _handleFund(item.mf_id)}>
                                                                <Text style={[Styles.manropeMedium, Styles.colorPrimary, Styles.fontSize12, Styles.lineHeight18]}>
                                                                    {item?.scheme_name}
                                                                </Text>
                                                            </TouchableOpacity>
                                                            <View style={[Styles.flexOne]}>
                                                                <Text style={[Styles.manropeSemiBold, Styles.alignSelfCenter, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                                                                    {item?.percentage}%
                                                                </Text>
                                                            </View>
                                                        </View>
                                                    )
                                                }} />
                                        </View>
                                    </Fragment>
                                )
                            }
                        </ScrollView>

                        <View style={[Styles.row, Styles.marginVertical16]}>
                            <View style={[Styles.flexOne, Styles.paddingRight8]}>
                                <LineButton label={'Lumpsum'}
                                    loading={lumpsumLoader}
                                    onPress={() => _handleInvestment(2)} />
                            </View>

                            <View style={[Styles.flexOne]}>
                                <PrimaryButton label={"SIP"}
                                    loading={SIPLoader}
                                    onPress={() => _handleInvestment(1)} />
                            </View>
                        </View>
                    </View>
                )
            }
        </SafeAreaView>
    )

}