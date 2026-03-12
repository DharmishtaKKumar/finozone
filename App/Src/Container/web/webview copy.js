/*
 *   File : webview.js
 *   Author URI : https://evoqins.com
 *   Description : Common webview screen
 *   Integrations : react-native-webview
 *   Version : v1.1
*/

import React, { useEffect, useState } from "react";
import { BackHandler, View, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, StackActions } from "@react-navigation/native";
import WebView from "react-native-webview";

//manual import
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { DigiLockerStatusModal, ESignStatusModal } from "../../Components/Modal";
import { Statusbar } from "../../Components/Banner";
// import { _getKYCStatus } from "../../../Helper";
import { _getSignupProgress } from '../../../Helper';
import { OrderStatusModal } from "../../Components/Modal";
// import { OrderStatusModal, MandateStatus } from "../../Components/Modal";

export default function Webview(props) {

    //useNavigation
    const navigation = useNavigation();
    

    // useState variables
    const [webUrl, setWebUrl] = useState(props.route.params.url);
    const [type, setType] = useState(props.route.params.type);
    const [investmentType, setInvestmentType] = useState(props.route.params.investment_type);
    const [status, setStatus] = useState(null);
    const [message, setMessage] = useState(null);
    const [showDigiLockerModal, setDigiLockerStatus] = useState(false);
    const [showESignModal, setShowESignModal] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [showMandateStatus, setShowMandateStatus] = useState(false);

    useEffect(() => {
        setStatus(null);
        setMessage(null);
    }, []);

    useEffect(() => {
        if (type === 'ESIGN') {
            const subscription = BackHandler.addEventListener(
                "hardwareBackPress",
                handleBackButtonClick
            );

            return () => subscription.remove();
        }
    }, []);

    function handleBackButtonClick() {
        if (type === 'ESIGN') {
            navigation.dispatch(StackActions.popToTop());
            return true;
        }
    };

     // handle view TAT
     const _handleViewTAT = () => {
        setShowSuccessModal(false);
        navigation.dispatch(StackActions.popToTop());
        navigation.navigate("category-tat", { investment_type: 'MF' });
    };

    // common function to manage Webview URL change
    const _manageStatusModal = (status, message) => {
        setStatus(status);
        if (type === 'DIGILOCKER') {
            setStatus(status);
            setMessage(message);
            // show digilocker modal
            setTimeout(() => {
                _getSignupProgress();
                setDigiLockerStatus(true);
            }, 100);
        } else if (type === 'ESIGN') {
            setStatus(status);
            setMessage(message);
            // show Esign status modal
            setTimeout(() => {
                setShowESignModal(true);
            }, 100);
        } else if (type === 'MANDATE') {
            setMessage(message);
            setTimeout(() => {
                setShowMandateStatus(true);
            }, 100);
        } else if (type === 'PAYMENT') {
            setMessage(message);
            setTimeout(() => {
                setShowSuccessModal(true);
            }, 100);
        }
    }

    const _cancelModal = (status) => {
        setDigiLockerStatus(false);
        setShowESignModal(false);
        if (status == false) {
            navigation.goBack();
        }
    }

    // Function - handle dashboard 
    const _handleDashboard = () => {
        setShowSuccessModal(false);
        if (status == "SUCCESS") {
            navigation.dispatch(StackActions.popToTop());
            navigation.navigate('portfolio');
        } else {
            navigation.goBack();
        }
    };

    // Function - handle view order 
    const _handleViewOrder = () => {
        setShowSuccessModal(false);
        navigation.dispatch(StackActions.popToTop());
        navigation.navigate('order-listing', { investment_type: investmentType });
    };

    // Function - handle back button 
    const _handleBack = () => {
        setShowMandateStatus(false);
        navigation.goBack();
    };

    return (
        <SafeAreaView style={[Styles.flexOne]}
        edges={CONSTANTS.edges}>
          //  <Statusbar type={1} />
                <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.WHITE} />
            <WebView source={{ uri: webUrl }}
                renderLoading={true}
                ignoreSslError={true}
                javaScriptEnabled={true}
                domStorageEnabled={true}
                incognito={true}
                textZoom={100}
                style={[Styles.flexOne]}
                onNavigationStateChange={async (navState) => {
                    console.log("navState?.url", navState?.url)
                    try {
                         var url = navState?.url;
                        let additional_param_status = url?.search('&');
                        let url_status = null;
                        url = url?.split("?");
                        if (additional_param_status != -1) {
                            url = url?.length > 1 && url[1]?.split("&");
                            url_status = url[0] ?? '';
                            url_status = url_status?.split("=")[1];
                        }
                        else {
                            url = url?.length > 1 && url[1]?.split("=");
                            url_status = url?.length > 1 && url[1]?.split("=")[0];
                        };

                        if (url_status == 'FAILURE') {
                            let url_message = url?.length > 1 && url[1].split("=");
                            url_message = url_message.length > 1 ? decodeURI(url_message[1]) : '';
                            setTimeout(() => {
                                _manageStatusModal(url_status, url_message);
                            }, 100);
                        } else if (url_status == 'SUCCESS') {
                            setTimeout(() => {
                                _manageStatusModal(url_status, null);
                            }, 100);
                        } else if (url_status == "CANCELLED") {
                            let url_message = url.length > 1 && url[1].split("=");
                            url_message = url_message.length > 1 ? decodeURI(url_message[1]) : '';
                            // console.log('payment url_status ::=>', url_message);
                            setTimeout(() => {
                                _manageStatusModal(url_status, url_message);
                            }, 100);
                        }
                    } catch (e) {
                        console.log("e", e)
                    }
                   

                }} />

            {
                showDigiLockerModal == true &&
                <View style={[Styles.heightWidth64, Styles.backgroundColorAliceBlue]}/>
                // <DigiLockerStatusModal status={status === 'SUCCESS'}
                //     message={message}
                //     onCancel={_cancelModal} />
            }
            {
                (showESignModal == true) &&
                <View style={[Styles.heightWidth64, Styles.backgroundColorChartGreen]}/>
                // <ESignStatusModal status={status === 'SUCCESS'}
                //     message={message}
                //     onCancel={_cancelModal} />
            }

            {/* success modal */}
            {/* {
                (showSuccessModal) &&
                <OrderStatusModal visible={showSuccessModal}
                    status={(status == "SUCCESS") ? 1 : 3}
                    description={(status == "FAILURE") && message}
                    onPressViewTAT={_handleViewTAT}
                    onPress={_handleDashboard}
                    onClose={_handleViewOrder} />

                  // ref
                  <OrderStatusModal
                    show={showSuccessModal}
                    type={orderStatus}
                    amountType={props.route.params.amountType}
                    apiLoading={apiLoading}
                    onCancel={_handleStatusModalCancel}
                    onSubmit={_handleStatusModalSubmit}
                  />
            } */}

            {/* mandate status */}
            {
                // (showMandateStatus == true) &&
                // <MandateStatus visible={showMandateStatus}
                //     status={(status == "SUCCESS") ? 1 : 2}
                //     description={message}
                //     onPress={_handleBack} />
            }
        </SafeAreaView>
    )
};







// ---------------------------------- OLD-CODE ---------------------------------- //
/*
TYPES
-----

3: Payment



*/

// import React, {useState, createRef, useRef, useEffect} from 'react';
// import {View, StatusBar, Alert, Text, KeyboardAvoidingView} from 'react-native';
// import {SafeAreaView} from 'react-native-safe-area-context';
// import {useNavigation} from '@react-navigation/native';
// import {WebView} from 'react-native-webview';
// import Toast from 'react-native-toast-message';

// // manual imports
// import {Styles, CONSTANTS, COLORS} from '../../../Theme';
// import {ToastView} from '../../Components/Toast';
// import {CustomNavBar} from '../../Components/Header';
// import {
//   GoBackModal,
//   KYCStatusModal,
//   OrderStatusModal,
//   UpiPaymentLoaderModal,
// } from '../../Components/Modal';
// import {Service} from '../../../Service';
// import {PrimaryButton} from '../../Components/Button';
// import {TouchableOpacity} from 'react-native';
// import {log} from 'react-native-reanimated';

// export default function Webview(props) {
//   // navigation declaration
//   const navigation = useNavigation();
//   const TEN_MINUTES = 5 * 60 * 1000; // in milliseconds
//   // reference declarations
//   const webViewRef = createRef();
//   const statusUpdatedRef = useRef(false);
//   const intervalRef = useRef(null);
//   const tickCountRef = useRef(0);

//   // useState variables
//   const [apiLoading, setApiLoading] = useState(false);
//   const [type, setType] = useState(props.route.params.type);
//   const [webUrl, setWebUrl] = useState(props.route.params.url);
//   const [title, setTitle] = useState(props.route.params.title);
//   const [orderStatus, setOrderStatus] = useState(null);
//   const [orderStatusModalVisible, setOrderStatusModalVisible] = useState(false);
//   const [isGoBack, setIsGoBack] = useState(false);
//   const [showDigiLockerModal, setDigiLockerStatus] = useState(false);
//   const [eSignModalVisible, setESignModalVisible] = useState(false);
//   const [showPaymentLoader, setShowPaymentLoader] = useState(false);
//   const [orderId, setOrderId] = useState('');
//   const [timeLeft, setTimeLeft] = useState(TEN_MINUTES);
//   const [endTime, setEndTime] = useState(Date.now() + TEN_MINUTES);

//   // useEffect(()=> {
//   //     if (props.route.params.type == 6) {
//   //         setShowPaymentLoader(true);
//   //     }
//   // }, [props.route.params.type]);

//   useEffect(() => {
//     console.log('props.route.params.type:', props.route.params.type);
//     console.log('callBackUrl::', props.route.params.callBackUrl);
//     console.log('callBackUrl::', props.route.params.url);
//   }, [props.route.params.type]);

//   useEffect(() => {
//     if (props.route.params.type == 6 || (props.route.params.type == 3 && props.route.params.paymentId == 1)) {
//       intervalRef.current = setInterval(() => {
//         const remaining = Math.max(endTime - Date.now(), 0);
//         setTimeLeft(remaining);
//         tickCountRef.current += 1;

//         // Call API every 2 seconds (2 × 1-second ticks)
//         if (tickCountRef.current % 10 === 0) {
//           _checkPaymentStatus();
//         }
        
//       }, 1000);

//       return () => {
//         if (intervalRef.current) clearInterval(intervalRef.current);
//       };
//     }
//   }, [endTime]);

//   //  handle status from url                      => [ function to handle url_status ]
//   const _showToastMessage = (status, msg) => {
//     if (status == 'SUCCESS') {
//       Toast.show({
//         type: 'success',
//         text1: 'Your mandate got created successfully',
//       });
//     } else if (status == 'FAILURE') {
//       Toast.show({type: 'failure', text1: msg});
//     }
//   };

//   //nominee update go back handling
//   const _goBackNominee = () => {
//     if (props.route.params.type == 6) {
//       setIsGoBack(true);
//     } else {
//       navigation.popToTop();
//     }
//   };

//   //  handle create mandate success             =>  [ on complete create bank mandate ]
//   function _onFinishMandate() {
//     // if (statusUpdatedRef.current == true) {
//     //     return;
//     // }

//     navigation.goBack();
//     // statusUpdatedRef.current = true;
//   }

//   //Handle Webview go back
//   const _handleWebViewGoBack = () => {
//     if (props.route.params.type == 6) {
//       setIsGoBack(true);
//     } else {
//       navigation.goBack();
//     }
//   };

//   // handling e-sign success modal submit
//   const _handleEsignSubmit = () => {
//     setESignModalVisible(false);
//     navigation.popToTop();
//   };

//   // handle cancel modal
//   const _handleStatusModalCancel = () => {
//     setOrderStatusModalVisible(false);
//     if (orderStatus == 1) {
//       navigation.popToTop();
//       navigation.navigate('home-screen');
//     } else if (orderStatus == 2) {
//       // => if payment fails and on go back, going back to invest screen
//       navigation.goBack();
//     }
//   };

//   // handle submit modal
//   const _handleStatusModalSubmit = () => {
//     if (orderStatus == 1) {
//       setOrderStatusModalVisible(false);
//       navigation.popToTop();
//       navigation.navigate('orders', {
//         fund_tab:
//           props.route.params.from == 'goal' ||
//           props.route.params.from == 'basket'
//             ? false
//             : true,
//       });
//     } else if (orderStatus == 2) {
//       // => if payment fails and retries, calling invest api again
//       if (props.route.params.type == 6) {
//         navigation.goBack(); // for UPI goback
//       } else {
//         _retryInvestment(); //    replacing the url
//       }
//     }
//   };

//   const _handleGoback = () => {
//     console.log('props.route.params.type', props.route.params.type);
//     // if (props.route.params.type === 5) {
//     //     _getSipPayment();
//     // } else {
//     //    navigation.goBack();
//     // }
//   };

//   const _handlePaymentModalClose = () => {
//     setShowPaymentLoader(false);
//     setOrderStatus(2);
//     setTimeout(() => {
//       setOrderStatusModalVisible(true);
//     }, 500);
//   };

//   const _handlePaymentSuccess = () => {
//     // success
//     setShowPaymentLoader(false);
//     setOrderStatus(1);
//     setTimeout(() => {
//       setOrderStatusModalVisible(true);
//     }, 1000);
//   };

//   const _handlePaymentFailed = status => {
//     setShowPaymentLoader(false);
//     if (status == 'INITIATED') {
//       setOrderStatus(3);
//       setTimeout(() => {
//         setOrderStatusModalVisible(true);
//       }, 1000);
//     } else {
//       // failed
//       setOrderStatus(2);
//       setTimeout(() => {
//         setOrderStatusModalVisible(true);
//       }, 1000);
//     }
//   };

//   const _handleGoBackSubmit = () => {
//     setIsGoBack(false);
//     navigation.goBack();
//   };

//   const _handleGoBack = () => {
//     setIsGoBack(false);
//   };

//   // API - checking payment status
//   async function _checkPaymentStatus() {
//     let get = false;
//     let api = 'payment/v2/update-payment';
//     let token = null;
//     let params = {
//       order_id: props.route.params.orderId,
//     };

//     try {
//       let response = await Service(get, api, params, token);
//       console.log(api, 'response :::: ', response, params);
//       if (response.status_code == 200) {
//         if (response.data?.payment_status == 'SUCCESS') {
//           clearInterval(intervalRef.current);
//           console.log('12');

//           // props.onSuccess();
//           setOrderStatus(1);
//           setOrderStatusModalVisible(true);
//         } else if (
//           response.data?.payment_status == 'INITIATED' ||
//           response.data?.payment_status == 'FAILED'
//         ) {
//           clearInterval(intervalRef.current);
//           console.log('123');
//           setOrderStatus(2);
//           // props.onFailed(response.data?.payment_status);
//           setOrderStatusModalVisible(true);
//         }
//       }
//     } catch (error) {
//       console.log('error in', api, '=>', error);
//     }
//   }

//   // API - api to invest in case of failure
//   const _retryInvestment = async () => {
//     let api =
//       props.route.params.from == 'goal'
//         ? 'goal/invest'
//         : props.route.params.from == 'basket'
//         ? 'baskets/invest'
//         : 'mf/invest';
//     let is_get = false;
//     let params = props.route.params.paramsData;

//     try {
//       setApiLoading(true);
//       let response = await Service(is_get, api, params);
//       // console.log(api + ' response |', params, JSON.stringify(response));
//       if (response.status_code == 200) {
//         statusUpdatedRef.current = false; // on retry turn on the listening to the url changes

//         let payment_url = response.data.payment_url;
//         if (payment_url != null && payment_url.length != 0) {
//           setWebUrl(payment_url);
//         }
//         setApiLoading(false);
//       } else {
//         Toast.show({type: 'failure', text1: response.message});
//         setApiLoading(false);
//       }
//       setOrderStatusModalVisible(false);
//     } catch (error) {
//       setApiLoading(false);
//       console.log(api + ' error |', error);
//     }
//   };

//   // API - api to invest in case of failure
//   const _getMandateStaus = async () => {
//     let api = 'mandate/v2/update-status';
//     let is_get = false;
//     let params = {
//       mandate_id: props?.route?.params?.mandateId ?? '',
//     };

//     try {
//       setApiLoading(true);
//       let response = await Service(is_get, api, params);
//       console.log('response', response, params);
//       if (response.status_code == 200) {
//         if (response?.data?.mandate_status) {
//           Toast.show({
//             type: 'success',
//             text1: 'Your mandate got created successfully',
//           });
//         } else {
//           Toast.show({
//             type: 'failure',
//             text1: 'Mandate creation failed, please try again later',
//           });
//         }
//         setTimeout(() => {
//           navigation.goBack();
//         }, 1000);
//       } else {
//         Toast.show({type: 'failure', text1: response.message});
//       }
//     } catch (error) {}
//   };

//   // API - api to invest in case of failure
//   const _getSipPayment = async () => {
//     let api =
//       props.route.params.from == 'basket'
//         ? 'baskets/v2/sip-payment'
//         : 'mf/v2/sip-payment';
//     let is_get = false;
//     let params = {
//       sip_order_id: props.route.params.orderId,
//       payment_type: props.route.params?.paymentType,
//       upi_id: props.route.params?.upiId,
//     };

//     try {
//       setApiLoading(true);
//       let response = await Service(is_get, api, params);
//       console.log(
//         ' response ..... ',
//         response,
//         params,
//         response.data?.order_id,
//       );
//       if (response.status_code == 200) {
//         // if (props.route.params.paymentId == 1) {
//         //   setOrderId(response.data?.order_id ?? '');
//         //   setShowPaymentLoader(true);
//         // } else {

         

//           navigation.replace('webview', {
//             url: response.data.payment_url,
//             title: 'Payment',
//             type: 3,
//             from: props.route.params.from,
//             paramsData: props.route.params.paramsData,
//             amountType: props.route.params.amountType,
//             paymentId: props.route.params.paymentId
//           });
//         //}
//         setApiLoading(false);
//       } else {
//         setApiLoading(false);
//         Toast.show({type: 'failure', text1: response.message});
//       }
//     } catch (error) {
//       setApiLoading(true);
//     }
//   };

//   return (
//     <SafeAreaView
//       style={[Styles.flexOne, Styles.backgroundColorWhite]}
//       edges={CONSTANTS.edges}>
//       <KeyboardAvoidingView
//         style={[Styles.flexGrowOne]}
//         enabled={true}
//         behavior={Platform.OS == 'ios' ? null : 'padding'}>
//         {/* status bar */}
//         <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.WHITE} />

//         {/* navigation bar */}
//         {props.route.params.type == 7 ? (
//           <View
//             style={[
//               Styles.rowSpaceCenter,
//               Styles.paddingHorizontal16,
//               Styles.backgroundColorWhite,
//               Styles.paddingVertical16,
//             ]}>
//             <View style={[Styles.row, Styles.alignItemsCenter]}>
//               <TouchableOpacity
//                 activeOpacity={CONSTANTS.activeOpacity}
//                 style={[Styles.marginRight20]}
//                 hitSlop={Styles.hitSlop5}
//                 onPress={() => _goBackNominee()}>
//                 <Icon name="arrow-left" size={16} color={COLORS.THEME_BLACK} />
//               </TouchableOpacity>

//               {
//                 <Text
//                   style={[
//                     Styles.manropeSemiBold,
//                     Styles.colorBlackTheme,
//                     Styles.fontSize24,
//                     Styles.lineHeight30,
//                   ]}>
//                   Nominee Update
//                 </Text>
//               }
//             </View>
//             <View>
//               {
//                 <Icon
//                   name={props.rightIcon}
//                   size={16}
//                   color={COLORS.THEME_BLACK}
//                 />
//               }
//             </View>
//           </View>
//         ) : (
//           //   <View style={[Styles.paddingHorizontal16]}>
//           //     <CustomNavBar
//           //       navigationEnabled={true}
//           //       title={title}
//           //       // isPreventBack= {true}
//           //       // onPress= {_handleGoback}
//           //       rightIcon={null}
//           //     />
//           //   </View>
//           <View
//             style={[
//               Styles.rowSpaceCenter,
//               Styles.paddingHorizontal16,
//               Styles.backgroundColorWhite,
//               Styles.paddingVertical16,
//             ]}>
//             <View style={[Styles.row, Styles.alignItemsCenter]}>
//               <TouchableOpacity
//                 activeOpacity={CONSTANTS.activeOpacity}
//                 style={[Styles.marginRight20]}
//                 hitSlop={Styles.hitSlop5}
//                 onPress={() => _handleWebViewGoBack()}>
//                 <Icon name="arrow-left" size={16} color={COLORS.THEME_BLACK} />
//               </TouchableOpacity>

//               {
//                 <Text
//                   style={[
//                     Styles.manropeSemiBold,
//                     Styles.colorBlackTheme,
//                     Styles.fontSize24,
//                     Styles.lineHeight30,
//                   ]}>
//                   {title}
//                 </Text>
//               }
//             </View>
//           </View>
//         )}

//         {/* webview */}
//         <View style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}>
//           {webUrl != null && (
//             <WebView
//               ref={webViewRef}
//               renderLoading={true}
//               style={[Styles.backgroundColorWhite]}
//               ignoreSslError={true}
//               javaScriptEnabled={true}
//               domStorageEnabled={true}
//               incognito={true}
//               source={{uri: webUrl}}
//               onNavigationStateChange={async navState => {
//                 if (type == 2) {
//                   return;
//                 }
//                 var url = navState.url;
//                 let url_status = '';
//                 let additional_param_status = url.search('&');

//                 if (url === props?.route?.params?.callBackUrl) {
//                   _getMandateStaus();
//                   return;
//                 }

//                 url = url.split('?');

//                 if (additional_param_status != -1) {
//                   // => failure block
//                   url = url.length > 1 && url[1].split('&');
//                   url_status = url[0];
//                   url_status = url_status.split('=')[1];
//                 } else {
//                   // => success block
//                   url = url.length > 1 && url[1].split('=');
//                   url_status = url.length > 1 && url[1];
//                 }

//                 if (url.length > 1 && url_status == 'SUCCESS') {
//                   console.log('url_status |', url_status);
//                   setTimeout(() => {
//                     if (statusUpdatedRef.current == true) {
//                       return; // once the status in the url is updated, stop listening to the status
//                     }

//                     if (type == 1 && false) {
//                       _showToastMessage(url_status, null);
//                       _onFinishMandate();
//                     } else if (type == 3) {
//                       setOrderStatus(1);
//                       setOrderStatusModalVisible(true);
//                     } else if (type == 4) {
//                       setESignModalVisible(true);
//                     }
//                     statusUpdatedRef.current = true; // after completing the actions, stop actions after status
//                   }, 2000);
//                 } else if (url.length > 1 && url_status == 'FAILURE') {
//                   console.log('url_status |', url_status);
//                   setTimeout(() => {
//                     if (statusUpdatedRef.current == true) {
//                       return; // once the status in the url is updated, stop listening to the status
//                     }

//                     let url_message = url.length > 1 && url[1].split('=');
//                     url_message =
//                       url_message.length > 1
//                         ? decodeURI(url_message[1])
//                         : 'mandate creation failed, please try again later';

//                     if (type == 1 && false) {
//                       _showToastMessage(url_status, url_message);
//                       _onFinishMandate();
//                     } else if (type == 3) {
//                       setOrderStatus(2);
//                       setOrderStatusModalVisible(true);
//                     } else if (type == 4) {
//                       // if e-sign fails going back to home screen
//                       _handleEsignSubmit();
//                     }
//                     statusUpdatedRef.current = true; // after completing the actions, stop actions after status
//                   }, 2000);
//                 }
//               }}
//             />
//           )}
//           {props.route.params.type === 5 && (
//             <View style={[Styles.padding16]}>
//               <Text
//                 style={[
//                   Styles.manropeSemiBold,
//                   Styles.marginBottom10,
//                   Styles.colorEgyptianBlue,
//                   Styles.fontSize10,
//                   Styles.lineHeight20,
//                 ]}>
//                 Complete the SIP confirmation above and continue with the
//                 payment.
//               </Text>
//               <PrimaryButton
//                 label={'Continue Payment'}
//                 type={2}
//                 loading={apiLoading}
//                 onPress={() => _getSipPayment()}
//               />
//             </View>
//           )}
//         </View>

//         {/* Toast */}
//         <ToastView />

//         {
//           // order status modal
//           orderStatusModalVisible == true && (
//             <OrderStatusModal
//               show={orderStatusModalVisible}
//               type={orderStatus}
//               amountType={props.route.params.amountType}
//               apiLoading={apiLoading}
//               onCancel={_handleStatusModalCancel}
//               onSubmit={_handleStatusModalSubmit}
//             />
//           )
//         }

//         {
//           // e-sign success modal
//           eSignModalVisible == true && (
//             <KYCStatusModal
//               show={eSignModalVisible}
//               type={3}
//               onClose={_handleEsignSubmit}
//               onSubmit={_handleEsignSubmit}
//             />
//           )
//         }

//         {
//           // go back modal
//           isGoBack == true && (
//             <GoBackModal
//               show={isGoBack}
//               type={orderStatus}
//               onCancel={() => _handleGoBack()}
//               onPrimaryButton={() => _handleGoBackSubmit()}
//             />
//           )
//         }

//         {/*
//                     if UPI order id from past page else order id from sip-payment API
//                 */}
//         {showPaymentLoader && (
//           <UpiPaymentLoaderModal
//             visible={showPaymentLoader}
//             orderId={
//               props?.route?.params?.type == 6
//                 ? props?.route?.params?.orderId
//                 : orderId
//             }
//             onFailed={_handlePaymentFailed}
//             onSuccess={_handlePaymentSuccess}
//             onClose={_handlePaymentModalClose}
//           />
//         )}
//       </KeyboardAvoidingView>
//     </SafeAreaView>
//   );
// }
