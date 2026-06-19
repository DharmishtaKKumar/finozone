/*
 *   File : home.js
 *   Author URI : https://evoqins.com
 *   Description : Home screen
 *   Integrations : react-native-permissions, react-native-onesignal, react-native-reanimated-carousel, @react-native-community/netinfo, react-native-toast-message, react-native-splash-screen
 *   Version : v1.1
 */

import React, { useState, useEffect, useRef } from "react";
import { View, Text, StatusBar, ScrollView, TouchableOpacity, ImageBackground, Image, FlatList, ActivityIndicator, Platform } from 'react-native';
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { check, PERMISSIONS } from 'react-native-permissions';
import { OneSignal } from 'react-native-onesignal';
import Carousel from 'react-native-reanimated-carousel';
import NetInfo from "@react-native-community/netinfo";
import Toast from 'react-native-toast-message';
import SplashScreen from 'react-native-splash-screen';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { TabHeader } from "../../Components/Header";
import { BasketCard, GoalCard, KYCEsign, KYCResume, KYCSuccess, KycFailed, KycVerification } from "../../Components/Card";
import { _formatToRupees } from "../../../Helper/converter";
import { Service } from "../../../Service";
import { Store } from '../../../Store';
import { _getProfile, _getSignupProgress } from "../../../Helper";
import { useSelector } from "react-redux";
import InvestmentSummaryCard from "../../Components/Card/investment-summary";
import { _getNotificationCount } from "../../../Helper/api";

// Hoisted OUT of the Home component so its function identity stays stable
// across Home re-renders. Previously this was defined inside Home(), which
// meant every Home re-render (e.g. the banner Carousel autoplay calling
// setBannerIndex every 2s) created a brand-new KycCards function reference.
// React treated each as a different component type → unmount+remount of the
// entire KycCards subtree → KYCResume's intro animation restarted from 0,
// producing the visible "banner blink" every 2 seconds.
// React.memo on KYCResume can't help when the subtree is being torn down.
const KycCards = React.memo(function KycCards({ data, onCreateAccount }) {
    if (data.status == 0) {
        return (
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                onPress={onCreateAccount}>
                <ImageBackground source={require('../../../Assets/images/creataccountbg.png')}
                    style={[Styles.width328, Styles.height144, Styles.borderRadius16, Styles.paddingHorizontal16]}
                    resizeMode='contain'>
                    <Text style={[Styles.manropeSemiBold, Styles.fontSize24, Styles.lineHeight32, Styles.colorWhite, Styles.paddingTop24]}>
                        Start your wealth creation today
                    </Text>
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8]}>
                        <Text style={[Styles.manropeBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorPrimary, Styles.marginRight10]}>
                            Create your account
                        </Text>
                        <Icon name={'arrow-left'}
                            size={CONSTANTS.Width14}
                            color={COLORS.PRIMARY_COLOR}
                            style={[Styles.transForm180]} />
                    </View>
                </ImageBackground>
            </TouchableOpacity>
        );
    } else if (data.status == 1) {
        return (<KYCResume />);
    } else if (data.status == 2) {
        return (<KycFailed data={data} errors={data.errors} />);
    } else if (data.status == 3) {
        return (<KycVerification data={data} />);
    } else if (data.status == 4) {
        return (<KYCSuccess data={data} />);
    }
    // status 5/6 render nothing here.
    return null;
});

const Home = () => {

    //reference declaration
    const bannerRef = useRef();

    // navigation declaration
    const navigation = useNavigation();

    // useSelector variables
    const USER_TOKEN = useSelector((state) => state.Reducer.USER_TOKEN);
    let SIGNUP_PROGRESS_DATA = Store.getState().Reducer?.SIGNUP_PROGRESS;
    const PROGRESS_DATA = Store.getState().Reducer.SIGNUP_PROGRESS;

    // useStates declaration
    const [screenLoading, setScreenLoading] = useState(true);
    const [homeData, setHomeData] = useState({});
    const [goalsList, setGoalsList] = useState([]);
    const [investmentData, setInvestmentData] = useState(null);
    const [mfData, setMfData] = useState([]);
    const [amcList, setAmcList] = useState([]);
    const [basketsList, setBasketsList] = useState([]);
    const [bannersData, setBannersData] = useState([]);
    const [bannerIndex, setBannerIndex] = useState(0);
    const [notificationCount, setNotificationCount] = useState(0);
    const [kyc, setKyc] = useState({});
    // const [homeHomeBanner, setHomeBanner] = useState({});

    useEffect(() => {
        SplashScreen.hide();
        const unsubscribe = NetInfo.addEventListener(state => {
            if (!state.isConnected) {
                navigation.push('noInternet');
            }
        });
        return unsubscribe;
    }, []);

    useEffect(() => {
        const unSubscribe = navigation.addListener('focus', () => {
            if (USER_TOKEN != null) {
                _getHomeData();
                // _homeBanner();
                _getProfile();
                _notificationCount();
                if (Platform.OS == 'android') {
                    _checkPermission();
                }
            }
        });
        return unSubscribe;
    }, [navigation, USER_TOKEN]);

    useEffect(() => {
        if (USER_TOKEN == null) {
            _getHomeData();
            // _homeBanner();
        }
    }, [USER_TOKEN]);

    // permission check
    const _checkPermission = async () => {
        let permission_check = await check(PERMISSIONS.ANDROID.POST_NOTIFICATIONS);
        if (permission_check == 'granted' || permission_check == 'unavailable') {
            _savePlayerId();
        } else if (permission_check == 'denied' || permission_check == 'blocked' || permission_check == 'limited') {
            return _requestPermission();
        }
    }

    // request permission
    const _requestPermission = async () => {
        let permission_request = await request(PERMISSIONS.ANDROID.POST_NOTIFICATIONS);
        if (permission_request == 'granted' || permission_request == 'unavailable') {
            _savePlayerId();
        }
    }

    // handling navigation
    const _handleGoalPress = async (id, screen) => {
        let user_status = await _getProfile();
        if (user_status.status == true) {
            navigation.navigate(screen, { goal_id: id });
        } else {
            navigation.navigate('signIn');
        }
    }

    // handling basket navigation
    const _handleBasketPress = async (id) => {
        let user_status = await _getProfile();
        if (user_status.status == true) {
            navigation.navigate('basket-detail', { id: id });
        } else {
            navigation.navigate('signIn');
        }
    }

    // handle  notification count
    const _notificationCount = async () => {
        await _getNotificationCount();
    };

    // handle navigation to view more
    const _handleViewMore = (screen) => {
        navigation.navigate(screen);
    }

    //handle navigation to view more baskets
    const _handleViewMoreBasket = () => {
        navigation.navigate('basket-list');
    }

    // navigate to explore stack
    const _navigateToExplore = (value, type) => {
        let filter_data = {
            category_code: type == 1 ? [value] : [null],
            amc_code: type == 2 ? [value] : [null]
        }

        Store.dispatch({ type: 'EXPLORE_FUNDS_FILTER', payload: filter_data });
        navigation.navigate('explore-stack', {
            screen: 'explore-fund'
        });
    }

    // handling banner redirection
    const _handleBannerPress = async (url) => {
        console.log('_handleBannerPress:', url);

        if (url != null && url.length != 0) {
            navigation.navigate('webview', {
                url: url,
                type: 2
            });
        } else {
            Toast.show({ type: 'failure', text1: 'unable to open' });
        }
    }

    // handling account creation navigation
    const _handleAccountNavigation = async () => {
        let user_status = await _getProfile();
        if (user_status.status == true) {
            // if (SIGNUP_PROGRESS_DATA?.status == 'NOMINEE_ADDED') {
            //     navigation.navigate('documents');
        // } else {
            //     navigation?.navigate('personalDetail');
        // }
            navigation.navigate('personalDetail');
        } else {
            navigation.navigate('signIn');
        }
    }

    // API - Api to get the goals list
    const _getHomeData = async () => {
        let api = 'home/get';
        let is_get = true;
        let params = null;

        try {
            setScreenLoading(true);
            var response = await Service(is_get, api, params);
            console.log(api, 'response |', JSON.stringify(response));
            if (response.status_code == 200) {
                setHomeData(response.data);
                setGoalsList(response.data.goal);
                // setInvestmentData(response.data.investment_data);
                // setAmcList(response.data.amc_list);
                // setMfData(response.data.mf_categories);
                setBasketsList(response.data?.basket || []);
                setBannersData(response.data.banner_data)
                setNotificationCount(response.data.notification_count);
                setKyc(response.data.kyc);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setScreenLoading(false);
        } catch (error) {
            // console.log(api + ' error |', error);
            setScreenLoading(false);
        }
    };

    //API - to get the banner data
    // const _homeBanner = async () => {
    //     let api = 'home/get-banners';
    //     let is_get = true;
    //     let params = null;

    //     try {
    //         var response = await Service(is_get, api, params);
    //         console.log('banner response -->', response);
    //         if (response.status_code == 200) {
    //             setHomeBanner(response.data);
    //         } else {
    //             Toast.show({ type: 'failure', text1: response.message });
    //         }
    //         setScreenLoading(false);
    //     } catch (error) {
    //         // console.log(api + ' error |', error);
    //         setScreenLoading(false);
    //     }
    // }

    // API - api to send the notification player id to backend
    const _savePlayerId = async () => {
        if (Platform.OS == 'ios') {     // not implementing in ios as the ios onesignal configuration is not completed
            return;
        }

        let device_id = await OneSignal.User.pushSubscription.getIdAsync();

        let is_get = false;
        let api = 'notification/save-id';
        let params = {
            player_id: device_id,
            platform: Platform.OS
        };

        try {
            let response = await Service(is_get, api, params);
            // console.log(api + ' response |', JSON.stringify(response));
        } catch (error) {
            // console.log(api + ' error |', error);
        }
    }

    // INLINE COMPONENT - mutual card
    const MutualFundCard = ({ item }) => {
        return (
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.flexOne, Styles.width160, Styles.backgroundColorGreyWhite, Styles.borderRadius16, Styles.marginBottom8, Styles.borderWidth1, Styles.borderColorGreyWhite]}
                onPress={() => _navigateToExplore(item.category_code, 1)}>
                <View style={[Styles.paddingHorizontal16, Styles.backgroundColorClhartGreen, Styles.paddingVertical14]}>
                    <View style={[Styles.Width32, Styles.height32, Styles.marginBottom4, Styles.borderRadius16]}>
                        <Image source={{ uri: item.icon }}
                            style={[Styles.fullWidth, Styles.fullHeight]}
                            resizeMode='contain' />
                    </View>

                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween]}>
                        <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.manropeBold, Styles.colorBlackTheme]}>
                            {item.name}
                        </Text>
                        <Icon name='chevron-right'
                            size={CONSTANTS.Width20}
                            color={COLORS.THEME_BLACK} />
                    </View>
                </View>
            </TouchableOpacity>
        )
    }

    // INLINE COMPONENT - top AMC's card
    const AMCCard = ({ item, index }) => {
        return (
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => _navigateToExplore(item.amc_code, 2)}
                style={[Styles.height84, Styles.Width72, Styles.backgroundColorWhite, Styles.borderRadius16, Styles.center, index == homeData.amc_list.length - 1 ? Styles.marginRight16 : Styles.marginRight8]}>

                <Image source={{ uri: item.image }}
                    style={[Styles.heightWidth32]}
                    resizeMode='contain' />
                {/* <View style={[Styles.heightWidth32]}>
                    <Image source={{ uri: item.image }}
                        style={[Styles.fullHeight, Styles.fullWidth]}
                        resizeMode='contain' />
                </View> */}

                {/* name */}
                <View style={[Styles.marginTop8, Styles.alignItemsCenter]}>
                    <Text style={[Styles.manropeRegular, Styles.textAlignCenter, Styles.fontSize10, Styles.lineHeight17, Styles.colorBlackTheme]}>
                        {item.name}
                    </Text>
                </View>
            </TouchableOpacity>
        )
    };

    // INLINE COMPONENT - component to switch the kyc card
    // KycCards is hoisted to module scope (above) so it isn't redefined on
    // every Home render — see the comment on the hoisted definition.

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            edges= {CONSTANTS.edges}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'}
                backgroundColor={COLORS.WHITE} />

            {/* tab header */}
            <TabHeader title={''}
                type={2}
                notificationCount={notificationCount} />

            {
                screenLoading == true ? (
                    <View style={[Styles.flexOne, Styles.center]}>
                        <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                    </View>
                ) : (
                    <ScrollView style={[Styles.flexGrowOne]}
                        showsVerticalScrollIndicator={false}
                        scrollEnabled={true}
                        contentContainerStyle={[Styles.flexGrowOne]}
                        bounces={false}
                        overScrollMode={'never'}>

                        {/* <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity} */}
                        {/* <View style={[Styles.flexOne, Styles.alignItemsCenter]}>
                            <Image source={require("../../../Assets/images/finozone-banner.png")}
                                // source={{ uri: item.image_url }}
                                style={[Styles.width328, Styles.height178, Styles.borderRadius16]} />
                        </View> */}
                        {/* </TouchableOpacity> */}

                        {/* Account-opening CTA for fresh users (status=0):
                            render at the very top so a user who hasn't even
                            started signup sees "Create your account" before
                            anything else. Mid-flow / fully-onboarded users
                            see the normal banner carousel here instead. */}
                        {kyc.status == 0 && (
                            <View style={[Styles.marginTop16, Styles.paddingHorizontal16]}>
                                <KycCards data={kyc} onCreateAccount={_handleAccountNavigation} />
                            </View>
                        )}

                        {/* banner */}
                        {
                            bannersData.length != 0 &&
                            <View style={[Styles.marginTop16]}>
                                <Carousel loop={bannersData.length > 1}
                                    autoPlayInterval={2000}
                                    width={CONSTANTS.Width}
                                    height={CONSTANTS.Width178}
                                    autoPlay={bannersData.length > 1}
                                    data={bannersData}
                                    scrollAnimationDuration={500}
                                    onSnapToItem={(index) => setBannerIndex(index)}
                                    ref={bannerRef}
                                    renderItem={({ item, index }) => (
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            disabled={(item.redirection_url == null)}       //? disable banner if "url === null" instead of showing toast
                                            onPress={() => _handleBannerPress(item.redirection_url)}
                                            style={[Styles.flexOne, Styles.alignItemsCenter]}>
                                            <Image source={{ uri: item.image_url }}
                                                style={[Styles.width328, Styles.height178, Styles.borderRadius16]} />
                                        </TouchableOpacity>
                                    )} />
                                {
                                    bannersData.length > 1 &&
                                    <View style={[Styles.rowCenter, Styles.justifyCenter, Styles.marginTopMinus20]}>
                                        {
                                            bannersData.map((_, index) => {
                                                return (
                                                    <View key={index}
                                                        style={[Styles.borderRadius8, Styles.marginRight4, index == bannerIndex ? [Styles.heightWidth8, Styles.backgroundColorWhite] : [Styles.heightWidth5, Styles.backgroundColorGreyWhite]]} />
                                                )
                                            })
                                        }
                                    </View>
                                }
                            </View>
                        }

                        {/* Continue-KYC CTA right below the banner for any
                            in-progress KYC status (1=resume, 2=failed,
                            3=verifying, 4=success-pending-investor-creation).
                            status 0 is rendered above the banner; status 5/6
                            render nothing inside KycCards. */}
                        {(kyc.status == 1 || kyc.status == 2 || kyc.status == 3 || kyc.status == 4) && (
                            <View style={[Styles.marginTop24, Styles.paddingHorizontal16]}>
                                <KycCards data={kyc} onCreateAccount={_handleAccountNavigation} />
                            </View>
                        )}

                        {/* goal list */}
                        <View style={[Styles.flexGrowOne, Styles.paddingHorizontal16, Styles.paddingTop24]}>
                            {/* <View style={[Styles.row, Styles.spaceBetween]}>
                                <Text style={[Styles.manropeSemiBold, Styles.fontSize18, Styles.colorBlackTheme]}>
                                    Invest in life goals
                                </Text>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => _handleViewMore('life-goals-stack')}>
                                    <Text style={[Styles.manropeBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorPrimary]}>
                                        View more
                                    </Text>
                                </TouchableOpacity>
                            </View>

                            <FlatList data={homeData.goal}
                                bounces={false}
                                overScrollMode={'never'}
                                showsVerticalScrollIndicator={false}
                                keyExtractor={(item, i) => `key-${i}`}
                                numColumns={2}
                                contentContainerStyle={[Styles.marginBottom24]}
                                renderItem={({ item, index }) => {
                                    return (
                                        <View style={[Styles.flexOne, index % 2 == 0 ? Styles.marginRight8 : null]}>
                                            <GoalCard goal={item}
                                                onPress={_handleGoalPress} />
                                        </View>
                                    )
                                }} /> */}

                            {/* Investments */}
                            {
                                // (USER_TOKEN != null) &&
                                <View>
                                    {
                                        (homeData.investment_data != null) && (kyc.status >= 5) &&  // E3: invested = status 5 on this backend (was ==6, which this backend never emits); show the My-investments card for invested users
                                        <View style={[Styles.marginBottom8]}>
                                            <View style={[Styles.row, Styles.spaceBetween]}>
                                                <Text style={[Styles.manropeSemiBold, Styles.fontSize18, Styles.lineHeight26, Styles.colorBlackTheme]}>
                                                    My investments
                                                </Text>
                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    onPress={() => _handleViewMore('portfolio-stack')}>
                                                    <Text style={[Styles.manropeBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorPrimary]}>View details</Text>
                                                </TouchableOpacity>
                                            </View>

                                            <InvestmentSummaryCard data={{ 'summary': homeData.investment_data }} />
                                        </View>

                                    }
                                </View>

                            }

                            {/* mutual fund */}
                            <View style={[Styles.marginBottom24]}>
                                <Text style={[Styles.manropeSemiBold, Styles.fontSize18, Styles.lineHeight26, Styles.colorBlackTheme]}>
                                    Explore mutual funds
                                </Text>

                                <FlatList data={(homeData.mf_categories || []).filter(c => !['hybrid', 'other'].includes(String(c?.name || '').trim().toLowerCase()))}
                                    style={[Styles.paddingTop24]}
                                    bounces={false}
                                    overScrollMode={'never'}
                                    showsVerticalScrollIndicator={false}
                                    keyExtractor={(item, i) => `key-${i}`}
                                    numColumns={2}
                                    renderItem={({ item, index }) => {
                                        return (
                                            <View style={[Styles.flexOne, index % 2 == 0 ? Styles.marginRight8 : null]}>
                                                <MutualFundCard item={item} />
                                            </View>
                                        )
                                    }} />
                            </View>

                            <View style={[Styles.row, Styles.spaceBetween]}>
                                <Text style={[Styles.manropeSemiBold, Styles.fontSize18, Styles.colorBlackTheme]}>
                                    Explore baskets
                                </Text>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => _handleViewMore('life-goals-stack')}>
                                    <Text style={[Styles.manropeBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorPrimary]}>
                                        View more
                                    </Text>
                                </TouchableOpacity>
                            </View>
                            <FlatList data={basketsList.slice(0, 2)}
                                bounces={false}
                                overScrollMode={'never'}
                                showsVerticalScrollIndicator={false}
                                keyExtractor={(item, i) => `key-${i}`}
                                numColumns={2}
                                contentContainerStyle={[Styles.marginBottom24]}
                                renderItem={({ item, index }) => {
                                    return (
                                        <View style={[Styles.flexOne, index % 2 != 0 ? Styles.marginLeft8 : null]}>
                                            <BasketCard goal={item}
                                                onPress={_handleBasketPress} />
                                        </View>
                                    )
                                }} />

                            {/* KYC CTA moved up: status=0 → above banner;
                                status 1-4 → right below banner. Nothing to
                                render here anymore for any status. */}

                        </View>

                        {/* Explore funds of top AMC's */}
                        <View style={[Styles.paddingBottom80]}>
                            <View style={[Styles.marginBottom8, Styles.paddingHorizontal16]}>
                                <Text style={[Styles.manropeSemiBold, Styles.fontSize18, Styles.lineHeight26, Styles.colorBlackTheme]}>
                                    Explore funds of top AMC's
                                </Text>
                            </View>
                            <FlatList data={homeData.amc_list}
                                bounces={false}
                                overScrollMode={'never'}
                                showsHorizontalScrollIndicator={false}
                                keyExtractor={(item, i) => `key-${i}`}
                                horizontal={true}
                                contentContainerStyle={[Styles.paddingLeft16]}
                                renderItem={AMCCard} />
                        </View>
                    </ScrollView>
                )
            }
        </SafeAreaView>
    )
}

export default Home;