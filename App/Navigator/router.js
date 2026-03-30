/*  File : router.js
 *   Author URI : https://evoqins.com
 *  Description : initial screen for the app
 *  Integrations : @react-navigation, react-native-vector-icons, react-native-onesignal, react-native-config, react-native-code-push
 *  Version : v1.1
 */

import React, { useEffect, useReducer, useMemo } from 'react';
import { LogBox, Platform, View, StatusBar, Text, TextInput } from 'react-native';
import { NavigationContainer, useIsFocused } from '@react-navigation/native';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createIconSetFromIcoMoon } from 'react-native-vector-icons';
import EncryptedStorage from 'react-native-encrypted-storage';
import OneSignal from 'react-native-onesignal';
import Config from 'react-native-config';
// import CodePush from 'react-native-code-push';
import { Provider as ReduxProvider } from 'react-redux';
import Toast, { BaseToast } from 'react-native-toast-message';

import { CONSTANTS, COLORS, Styles } from '../Theme';
import { Home, NotificationList } from '../Src/Container/Home';
import { FundInvestmentDetail, GoalDetail, Portfolio } from '../Src/Container/Portfolio';
import icoMoonConfig from '../Assets/icomoon/selection.json'
import TabElement from './Tabs/tab-element';
import { VerifyOtp, SignIn, SignUp, ConfigurePin, Unlock, ForgotPin, Introduction } from '../Src/Container/Auth';
import { DirectInvestment, Fund, FundDetail } from '../Src/Container/Explore';
import { Invest, LifeGoals, Retirement, House, DreamCar, Education, EmergencyFund, Custom, InvestMoreGoal } from '../Src/Container/Goal';
import DrawerContent from './Drawer/drawer-content';
import { OrderDetail, Orders } from '../Src/Container/Order';
import { KycPersonalDetailStatus } from '../Src/Components/KYC_status';
import { AddressDetail, BankDetail, Documents, IpvVideo, NomineeDetailKyc, PersonalDetail, DigiLocker, ESign } from '../Src/Container/KYC';
import { Profile, UpdateBank } from '../Src/Container/Profile';
import { CancelSip, EditSip, Sip } from '../Src/Container/Sip';
import { ManageNominee, Reports, Settings, Redeem, NoInternet, AboutUs, Update } from '../Src/Container/Other';
import { Store } from '../Store';
import { Webview } from '../Src/Container/web';
import { retry } from 'redux-saga/effects';
import { BasketDetail, BasketList } from '../Src/Container/Basket';

//icomoon icon creation
Icon = createIconSetFromIcoMoon(icoMoonConfig);

// ignoring the logs
LogBox.ignoreAllLogs();
Text.defaultProps = Text.defaultProps || {};
Text.defaultProps.allowFontScaling = false;
TextInput.defaultProps = TextInput.defaultProps || {};
TextInput.defaultProps.allowFontScaling = false;

// authcontext declaration
export const AuthContext = React.createContext();

//stacks, tabs and drawers declaration
const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();


export const toastConfig = {
    success: (props) => (
        <View style={[Styles.row, Styles.backgroundColorPrimary, Styles.borderRadius8, Styles.margin8, Styles.height48]}>
            <BaseToast {...props}
                style={[Styles.fullWidth, Styles.fullHeight, Styles.row, Styles.borderLeftColorPrimary]}
                contentContainerStyle={[Styles.paddingHorizontal16, Styles.backgroundColorPrimary]}
                text1Style={[Styles.fontSize12, Styles.manropeRegular, Styles.lineHeight22, Styles.colorWhite]}
                text1NumberOfLines={10}
                renderTrailingIcon={() =>
                    <View style={[Styles.justifyCenter, Styles.paddingRight16, Styles.backgroundColorPrimary, Styles.borderTopRightRadius8, Styles.borderBottomRightRadius8]}>
                        <Icon name={'close'}
                            size={CONSTANTS.Width24}
                            color={COLORS.WHITE} />
                    </View>
                } />
        </View>
    ),
    failure: (props) => (
        <View style={[Styles.row, Styles.backgroundColorErrRed, Styles.borderRadius8, Styles.margin8, Styles.height48]}>
            <BaseToast {...props}
                style={[Styles.fullWidth, Styles.fullHeight, Styles.row, Styles.borderLeftColorErrRed]}
                contentContainerStyle={[Styles.paddingHorizontal16, Styles.backgroundColorErrRed]}
                text1Style={[Styles.fontSize12, Styles.manropeRegular, Styles.lineHeight22, Styles.colorWhite]}
                text1NumberOfLines={10}
                renderTrailingIcon={() =>
                    <View style={[Styles.justifyCenter, Styles.paddingRight16, Styles.backgroundColorErrRed, Styles.borderTopRightRadius8, Styles.borderBottomRightRadius8]}>
                        <Icon name={'close'}
                            size={CONSTANTS.Width24}
                            color={COLORS.WHITE} />
                    </View>
                } />
        </View>
    ),
    null: (props) => (
        <View style={[Styles.row, Styles.borderRadius8, Styles.margin8, Styles.height48, Styles.marginHorizontal16, Styles.backgroundColorErrRed]} />
    )
};

// drawer
function DrawerScreen({ navigation }) {
    return (
        <Drawer.Navigator drawerContent={(props, navigation) => <DrawerContent {...props} />}
            screenOptions={{
                drawerStyle: {
                    width: CONSTANTS.Width280,
                     overflow: 'hidden',
                },
                drawerType: 'front'
            }}>
            <Stack.Screen name='Tabs'
                component={Tabs}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
        </Drawer.Navigator>
    );
}

//tab navigator
function Tabs() {
    const insets = useSafeAreaInsets();
    return (
        <Tab.Navigator screenOptions={{
            headerShown: false,
            tabBarShowLabel: false,
            tabBarHideOnKeyboard: true,
            tabBarStyle: {
                height: CONSTANTS.Height60 + (Platform.OS === 'ios' ? 10 : 0),
                backgroundColor: '#fff',
                shadowoffset: {
                    width: 0,
                    height: 12,
                },
                shadowColor: '#EBEBEB',
                shadowopacity: 0.58,
                shadowradius: 6,
                elevation: 14,
                paddingBottom: - (1)
            },
        }}>
            <Tab.Screen name='home-screen'
                component={HomeStackScreen}
                options={({ route }) => ({
                    tabBarIcon: ({ tintColor, focused }) => (
                        <TabElement index={0} isFocused={focused} />
                    )
                })} />

            <Tab.Screen name='life-goals-stack'
                component={LifeGoalsStackScreen}
                options={({ route }) => ({
                    tabBarIcon: ({ tintColor, focused }) => (
                        <TabElement index={1} isFocused={focused} />
                    )
                })} />

            <Tab.Screen name='explore-stack'
                component={ExploreStackScreen}
                options={({ route }) => ({
                    tabBarIcon: ({ tintColor, focused }) => (
                        <TabElement index={2} isFocused={focused} />
                    )
                })} />

            <Tab.Screen name='portfolio-stack'
                component={PortfolioStackScreen}
                options={({ route }) => ({
                    tabBarIcon: ({ tintColor, focused }) => (
                        <TabElement index={3} isFocused={focused} />
                    )
                })} />
        </Tab.Navigator >
    )
}

// home stack
function HomeStackScreen({ navigation }) {
    return (
        <Stack.Navigator headerShown='none'>
            <Stack.Screen name='home'
                component={Home}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
        </Stack.Navigator>
    );
}

// explore stack
function ExploreStackScreen({ navigation }) {
    return (
        <Stack.Navigator headerShown='none'>
            <Stack.Screen name='explore-fund'
                component={Fund}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
        </Stack.Navigator>
    );
}

// AboutPage stack
function LifeGoalsStackScreen({ navigation }) {
    return (
        <Stack.Navigator headerShown='none'>
            <Stack.Screen name='life-goals'
                component={BasketList}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
        </Stack.Navigator>
    );
}

// AboutPage stack
function PortfolioStackScreen({ navigation }) {
    return (
        <Stack.Navigator headerShown='none'>
            <Stack.Screen name='my-portfolio'
                component={Portfolio}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
        </Stack.Navigator>
    );
}

//signed in stack
function SignedIn() {
    return (
        <Stack.Navigator>
            <Stack.Screen name='DrawerScreen'
                component={DrawerScreen}
                options={{
                    headerShown: false,
                    gestureEnabled: true,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='Tabs'
                component={Tabs}
                options={{
                    headerShown: false,
                    gestureEnabled: true,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='fundDetail'
                component={FundDetail}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='direct-investment'
                component={DirectInvestment}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='invest'
                component={Invest}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.ModalSlideFromBottomIOS
                }} />
            <Stack.Screen name='orders'
                component={Orders}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='kyc-status'
                component={KycPersonalDetailStatus}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='webview'
                component={Webview}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='sip'
                component={Sip}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='profile'
                component={Profile}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
                 <Stack.Screen name='basket-list'
                component={BasketList}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
                 <Stack.Screen name='basket-detail'
                component={BasketDetail}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            {/* <Stack.Group> */}
            <Stack.Screen name='updateBank'
                component={UpdateBank}
                options={{
                    cardStyle: {
                        backgroundColor: COLORS.MODAL
                    },
                    presentation: 'transparentModal',
                    headerShown: false,
                    cardOverlayEnabled: false,
                    ...TransitionPresets.ModalSlideFromBottomIOS
                }} />
            <Stack.Screen name='edit-sip'
                component={EditSip}
                options={{
                    cardStyle: {
                        backgroundColor: COLORS.MODAL
                    },
                    presentation: 'transparentModal',
                    headerShown: false,
                    cardOverlayEnabled: false,
                    ...TransitionPresets.ModalSlideFromBottomIOS
                }} />
            {/* </Stack.Group> */}
            <Stack.Screen name='orderDetail'
                component={OrderDetail}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='goalDetail'
                component={GoalDetail}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='fundInvestmentDetail'
                component={FundInvestmentDetail}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='retirementGoal'
                component={Retirement}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='houseGoal'
                component={House}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='dreamCarGoal'
                component={DreamCar}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='educationGoal'
                component={Education}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='emergencyFundGoal'
                component={EmergencyFund}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='customGoal'
                component={Custom}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='notificationList'
                component={NotificationList}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='personalDetail'
                component={PersonalDetail}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='digiLocker'
                component={DigiLocker}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='eSign'
                component={ESign}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='addressDetail'
                component={AddressDetail}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='bankDetail'
                component={BankDetail}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='nominee-details'
                component={NomineeDetailKyc}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='documents'
                component={Documents}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='ipv-video'
                component={IpvVideo}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='reports'
                component={Reports}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='settings'
                component={Settings}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='about-us'
                component={AboutUs}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            {/* <Stack.Group> */}
            <Stack.Screen name='managenominee'
                component={ManageNominee}
                options={{
                    cardStyle: {
                        backgroundColor: COLORS.MODAL
                    },
                    presentation: 'transparentModal',
                    headerShown: false,
                    cardOverlayEnabled: false,
                    ...TransitionPresets.ModalSlideFromBottomIOS
                }} />
            <Stack.Screen name='cancel-sip'
                component={CancelSip}
                options={{
                    headerShown: false,
                    presentation: 'transparentModal',
                    gestureEnabled: false,
                    ...TransitionPresets.ModalSlideFromBottomIOS
                }} />

            <Stack.Screen name='invest-more-goal'
                component={InvestMoreGoal}
                options={{
                    cardStyle: {
                        backgroundColor: COLORS.MODAL
                    },
                    presentation: 'transparentModal',
                    headerShown: false,
                    cardOverlayEnabled: false,
                    ...TransitionPresets.ModalSlideFromBottomIOS
                }} />
            {/* </Stack.Group> */}
            <Stack.Screen name='redeem'
                component={Redeem}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='noInternet'
                component={NoInternet}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='signIn'
                component={SignIn}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='verifyOtp'
                component={VerifyOtp}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='signUp'
                component={SignUp}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='configurePin'
                component={ConfigurePin}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='forgotPin'
                component={ForgotPin}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='unlock'
                component={Unlock}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='update'
                component={Update}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
        </Stack.Navigator>
    )
}

function IntroductionStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name='introduction'
                component={Introduction}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
        </Stack.Navigator>
    )
}

export default function App() {
    const [state, dispatch] = useReducer(
        (prevState, action) => {
            switch (action.type) {
                case 'RESTORE_TOKEN':
                    return {
                        ...prevState,
                        type: 'RESTORE_TOKEN',
                        completed: true,
                        appInstallationStatus: action.appInstallationStatus
                    };
                case 'OLD_USER':
                    return {
                        ...prevState,
                        type: 'OLD_USER',
                        completed: true,
                        appInstallationStatus: action.appInstallationStatus
                    };
            }
        },
        {
            type: 'APP_LOADING',
            completed: false,
            appInstallationStatus: false
        },
    );


    // initializing onesignal
    const _initializeOneSignal = () => {
        let onesignal_id = Config.ONESIGNAL_APPID;
        OneSignal.setAppId(onesignal_id);
        OneSignal.promptForPushNotificationsWithUserResponse(response => {
            console.log("Prompt response:", response);
          });
        // OneSignal.promptForPushNotificationsWithUserResponse();

        OneSignal.setNotificationWillShowInForegroundHandler(notificationReceivedEvent => {
            let notification = notificationReceivedEvent.getNotification();
            const data = notification.additionalData
            notificationReceivedEvent.complete(notification);
        });

        OneSignal.setNotificationOpenedHandler(notification => {
            console.log("OneSignal: notification opened:", notification);
        });
    }

    // code push update
    function _syncCodepush() {
        CodePush.sync({
            updateDialog: false,
            installMode: CodePush.InstallMode.ON_NEXT_RESUME,
            minimumBackgroundDuration: 60 * 1,
            rollbackRetryOptions: {
                delayInHours: 1,
                maxRetryAttempts: 3
            },
        }, _codePushStatusDidChange.bind());
    }

    // for development purpose function
    function _codePushStatusDidChange(syncStatus) {
        switch (syncStatus) {
            case CodePush.SyncStatus.CHECKING_FOR_UPDATE:
                console.log("Checking for update.")
                break;
            case CodePush.SyncStatus.DOWNLOADING_PACKAGE:
                console.log('Downloading package.')
                break;
            case CodePush.SyncStatus.AWAITING_USER_ACTION:
                console.log('Awaiting user action.')
                break;
            case CodePush.SyncStatus.INSTALLING_UPDATE:
                console.log('Installing update')
                break;
            case CodePush.SyncStatus.UP_TO_DATE:
                console.log('App up to date.')
                break;
            case CodePush.SyncStatus.UPDATE_IGNORED:
                console.log('Update cancelled by user')
                break;
            case CodePush.SyncStatus.UPDATE_INSTALLED:
                console.log('Update installed and will be applied on restart.')
                break;
            case CodePush.SyncStatus.UNKNOWN_ERROR:
                console.log('An unknown error occurred.')
                break;
        }
    }

    const authContext = React.useMemo(() => ({
        oldUer: async () => {
            dispatch({ type: 'OLD_USER', appInstallationStatus: false });
        }
    }), []);

    useEffect(() => {
        const _bootStrapAsync = async () => {
            let refresh_token = null;
            let app_installation_status = null;
            try {
                refresh_token = await EncryptedStorage.getItem('@USER_TOKEN');
                app_installation_status = await EncryptedStorage.getItem('@NEW_USER');

                if (app_installation_status == null) {
                    dispatch({ type: 'RESTORE_TOKEN', completed: true, appInstallationStatus: true });
                    return; // exit from the function since the user is already logged in
                }

                if (refresh_token != null) {
                    Store.dispatch({ type: 'UPDATE_REFRESH_TOKEN', payload: refresh_token });
                }

                dispatch({ type: 'RESTORE_TOKEN', appInstallationStatus: false });
            } catch (e) {
                console.log('_bootStrapAsync  || catch error', e);
            }
        }

        _initializeOneSignal();
        _bootStrapAsync();

        // if (Config.ENV == 'prod') {
        // _syncCodepush();
        // }
    }, []);

    return (
        <ReduxProvider store={Store}>
            <AuthContext.Provider value={authContext}>
                <SafeAreaProvider>
                    <SafeAreaView style= {[Styles.backgroundColorBlack, Styles.flexGrowOne]} edges= {Platform.OS ==='ios'? [] : ['bottom']}>
                        <NavigationContainer>
                            {
                                state.completed == true ? (
                                    state.appInstallationStatus == true ? (
                                        <IntroductionStack />
                                    ) : (
                                        <SignedIn />
                                    )
                                )
                                    :
                                    null
                            }
                        </NavigationContainer>
                    </SafeAreaView>

                    <Toast position='bottom'
                        bottomOffset={42}
                        config={toastConfig}
                        autoHide={true}
                        onPress={() => Toast.hide()} />
                </SafeAreaProvider>
            </AuthContext.Provider>
        </ReduxProvider>
    )
}