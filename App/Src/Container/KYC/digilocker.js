/* File : digilocker.js
 * Description : Digi Locker Screen for KYC
 *  Author URI : https://evoqins.com
 * Integrations : 
 * Version : v1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Image, TouchableOpacity, StatusBar, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';
import { useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";

//manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomNavBar } from '../../Components/Header';
import { KYCStepsCard } from '../../Components/Card';
import { Service } from "../../../Service";
import { Store } from "../../../Store";
import { _getSignupProgress } from "../../../Helper";
import { toastConfig } from "../../../Navigator/router";

export default function DigiLocker() {

    // useSelector variable
    const SIGNUP_PROGRESS_DATA = Store.getState().Reducer.SIGNUP_PROGRESS;

    // useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [screenLoading, setScreenLoading] = useState(true);
    const [stepError, setStepError] = useState([]);

    //useNavigation
    const navigation = useNavigation();

    // useEffect(() => {
    //     if (SIGNUP_PROGRESS_DATA.kyc_data.status === "KYC_REJECTED") {
    //         let kyc_step_data = SIGNUP_PROGRESS_DATA.step_detail;
    //         let pan_step_index = kyc_step_data.findIndex(item => item.step === 4);
    //         let pan_step_error_status = kyc_step_data[pan_step_index].error;
    //         let pan_step_error = kyc_step_data[pan_step_index].errors;
    //         console.log("error ===> ", pan_step_error);
    //         if (pan_step_error == null) {
    //             setStepError([]);
    //         } else {
    //             setStepError(pan_step_error);
    //         }
    //     }
    // }, [SIGNUP_PROGRESS_DATA]);

    console.log('er_________::', JSON.stringify(SIGNUP_PROGRESS_DATA));
    
    const _handleProceed = () => {
        if (SIGNUP_PROGRESS_DATA?.status == "KYC_ESIGN_REQUIRED") {
            navigation.navigate('eSign');
        } else {
            setApiLoading(true);
            _getAadhaarDetail();
        }
    };

    // API Function - get aadhaar details
    async function _getAadhaarDetail() {
        let get = true;
        let api = "kyc/v2/get-aadhaar";
        let token = null;
        let params = null;
        try {
            let response = await Service(get, api, params);
            console.log(api, `response || get-aadhaar ::`, JSON.stringify(response), params, token);
            if (response.status_code == 200) {
                let url = response.data.redirect_url;

                let update_signup_progress = await _getSignupProgress();
                console.log("gg_ff ||", update_signup_progress);

                if (response.data.status == "SUCCESSFUL") {
                    navigation.navigate('addressDetail');
                } else if (url == null) {
                    Toast.show({ type: 'failure', text1: 'Something went wrong. Please try again.' });
                } else {
                    navigation.navigate('webview', {
                        type: 'DIGILOCKER',
                        url: url,
                        callBackUrl: 'https://finvesto-s-payment.netlify.app/'
                    });
                }

            } else {
                console.log('EROO |', response.message);
                
                // Toast.show({ type: 'failure', text1: response.message });
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    };

    // KYC Error-card
    const KYCErrorCard = ({data}) => {
        return (
            <View style={[Styles.padding8, Styles.backgroundColorVeryLightPink, Styles.borderRadius12, Styles.row,]}>
                <View style={[Styles.marginRight8, Styles.marginTop2]}>
                    <Icon name={"info"}
                        size={CONSTANTS.Width16}
                        color={COLORS.ERR_RED} />
                </View>
                <View style={[Styles.flexOne]}>
                    {
                        data?.map((item, index) => {
                            return (
                                <View style={[Styles.row]}>
                                    <Text style={[Styles.fontSize12, Styles.manropeMedium, Styles.lineHeight18, Styles.colorErrorRed]}>
                                        {index + 1}.{" "}
                                    </Text>
                                    <View>
                                        <Text style={[Styles.fontSize12, Styles.manropeMedium, Styles.lineHeight18, Styles.colorErrorRed]}>
                                            {item}
                                        </Text>
                                    </View>

                                </View>
                            )
                        })
                    }
                </View>
            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
        edges={CONSTANTS.edges}>
            {/* status bar */}
            <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.WHITE} />

             {/* navigation bar */}
            <View style={[Styles.paddingHorizontal16]}>
                <CustomNavBar
                navigationEnabled={true}
                title={'Aadhaar verification'}
                rightIcon={null}
                />
            </View>

            {screenLoading == false ?
                <View style={[Styles.flexOne, Styles.center]}>
                <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                </View>
            :
                <View style={[Styles.flexGrowOne,
                                Styles.paddingHorizontal16,]}>
                    {/* progress indicator */}
                    <KYCStepsCard
                    step={6}
                    isKycCompleted={false}
                    />

                    {(stepError.length != 0) &&
                        <View style={[Styles.marginHorizontal16, Styles.marginTop8]}>
                            <KYCErrorCard data={stepError} />
                        </View>
                    }

                    <View style={[Styles.flexOne, Styles.backgroundColorWhite]}>
                        {/* title and description */}
                        <View style={[Styles.marginTop16]}>
                            <Text style={[Styles.fontSize14, Styles.manropeSemiBold, Styles.lineHeight24, Styles.colorBlackTheme]}>
                                Fetch your identity using DigiLocker
                            </Text>
                            <View style={[Styles.marginTop8]}>
                                <Text style={[Styles.fontSize12, Styles.manropeMedium, Styles.lineHeight22, Styles.colorGunSmokeGrey]}>
                                    Securely link your address & other credentials from Aadhaar using Digilocker.
                                </Text>
                            </View>

                            {/* Prerequisites info — DigiLocker fetch fails silently if Aadhaar
                                isn't linked in DigiLocker. Show this upfront. */}
                            <View style={[Styles.marginTop12, Styles.padding12, Styles.borderRadius12, { backgroundColor: '#FFF7E6', borderWidth: 1, borderColor: '#FFD591' }]}>
                                <Text style={[Styles.fontSize12, Styles.manropeSemiBold, Styles.lineHeight18, { color: '#7A4B00' }]}>
                                    Before you continue
                                </Text>
                                <Text style={[Styles.fontSize12, Styles.manropeMedium, Styles.lineHeight18, Styles.marginTop4, { color: '#7A4B00' }]}>
                                    Make sure the DigiLocker app is installed and your Aadhaar is linked there (visible under Issued Documents). If Aadhaar isn't linked in DigiLocker yet, verification will fail.
                                </Text>
                            </View>
                        </View>

                        {/* image and gif */}
                        <View style={[Styles.center, Styles.marginTop40]}>

                            <View style={[Styles.marginBottom12]}>
                                <Image source={require('../../../Assets/images/digi_locker_image.png')}
                                    style={[Styles.Width132, Styles.height124]}
                                    resizeMode="contain">
                                </Image>
                            </View>

                            <Image source={require('../../../Assets/images/digi_locker-logo.png')}
                                style={[Styles.Width148, Styles.height30]}
                                resizeMode="contain" />
                        </View>
                    </View>
                    <View style={[Styles.positionAbsoluteBottom, Styles.right0, Styles.left0, Styles.padding16 ]}>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.height56, Styles.center, Styles.backgroundColorPrimary, Styles.borderRadius16, Styles.flexOne, Styles.paddingHorizontal12,]}
                            onPress={_handleProceed}>
                            {
                                (apiLoading == true) ?
                                    <View style={[Styles.center]}>
                                        <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                                    </View>
                                    :
                                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                                        <View style={[Styles.marginRight8]}>
                                            <Image source={require('../../../Assets/images/digi_locker_button.png')}
                                                style={[Styles.height32, Styles.Width32]}
                                                resizeMode="cover" />
                                        </View>
                                        <Text style={[Styles.manropeBold, Styles.fontSize16, Styles.lineHeight24, Styles.colorWhite]}>
                                            Proceed
                                        </Text>
                                    </View>
                            }
                        </TouchableOpacity>
                    </View>
                </View>
            }

            <Toast position='bottom'
                bottomOffset={20}
                config={toastConfig}
                autoHide={true}
                onPress={() => Toast.hide()} />
        </SafeAreaView>
    )
}