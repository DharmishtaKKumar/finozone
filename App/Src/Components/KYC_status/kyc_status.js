/*
 *   File : kyc-status.js
 *   Author URI : https://evoqins.com
 *   Description : kyc status component
 *   Integrations : Nil
 *   Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, Image, StatusBar, ScrollView } from 'react-native';
import SafeAreaView from 'react-native-safe-area-view';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { PrimaryButton } from '../Button';
import { useNavigation } from "@react-navigation/native";
import { Service } from "../../../Service";
import { Store } from "../../../Store";
import { _getSignupProgress, _getGeneralData } from "../../../Helper";

export default function KycPersonalDetailStatus(props) {

    // navigation declarations
    const navigation = useNavigation();

    //useState variable 
    const [apiLoading, setApiLoading] = useState(false);
    const [status, setStatus] = useState(props.route.params.kycStatus);
    const [data, setData] = useState(props.route.params.data);
    const [statusHeading, setStatusHeading] = useState('');
    const [statusImage, setStatusImage] = useState(null);
    const [statusText, setStatusText] = useState('');
    const [buttonName, setButtonName] = useState('');

    useEffect(() => {
        setData(props.route.params.data);
        console.log('props.route.params.data', props.route.params.data)
    }, [props.route.params.data]);

    useEffect(() => {
        setStatus(props.route.params.kycStatus);
        switch (props.route.params.kycStatus) {
            case 'success':
                setStatusImage(require('../../../Assets/images/investment-success.png'));
                setStatusHeading('Success');
                setStatusText('Your KYC has been successfully submitted to NSE');
                setButtonName('Invest now')
                break;
            case 'failed':
                setStatusImage(require('../../../Assets/images/kyc-failed.png'));
                setStatusHeading('Failed');
                setStatusText('Your KYC has been rejected by by NSE');
                setButtonName('Re-do KYC')
                break;
            case 'processing':
                setStatusImage(require('../../../Assets/images/processing-status.png'));
                setStatusHeading('Pending');
                // setStatusText('Your KYC has been submitted to NSE and needs to approve');
                setStatusText("NSE account activation is pending")
                setButtonName('Continue')
                break;
        }
    });

    //function to handle the button
    const _handlePrimaryButton = async () => {
        console.log('button pressed')
        navigation.navigate('addressDetail');
        // //  if (is_valid == true) {
        //     let api = 'kyc/save-personal-data';
        //     let isGet = false;
        //     let params = {
        //         // name: da,
        //         pan: data.panNumber,
        //         phone: data.phone,
        //         // dob: dateOfBirth,
        //         email: data.email,
        //         // gender_id: genderId
        //     }
        //     try {
        //         // Keyboard.dismiss();
        //         setApiLoading(true);
        //         var response = await Service(isGet, api, params);
        //         console.log(api + ' response |', response, params);
        //         if (response.status_code == 200) {
        //             await _getSignupProgress();
        //             let progress = Store.getState().Reducer.SIGNUP_PROGRESS;
        //             navigation.navigate('addressDetail');
        //         } else {
        //             Toast.show({ type: 'failure', text1: response.message });
        //         }
        //         setApiLoading(false);
        //     } catch (error) {
        //         setApiLoading(false);
        //         // console.log(api + 'error |', error);
        //     }
        // // }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.WHITE} />

            <View style={[Styles.flexOne]}>
                <ScrollView style={[Styles.flexOne]}
                    contentContainerStyle={[Styles.justifyCenter, Styles.flexOne, Styles.paddingHorizontal64]}
                    showsVerticalScrollIndicator={false}
                    scrollEnabled={true}
                    bounces={false}
                    overScrollMode={'never'}>
                    <View style={[Styles.center, Styles.alignItemsCenter, Styles.justifyCenter, Styles.alignCotentCenter]}>
                        <Image source={statusImage}
                            style={[Styles.height164, Styles.Width134, Styles.marginBottom20]} />
                        <Text style={[Styles.fontSize18, Styles.lineHeight24, Styles.manropeSemiBold, Styles.colorBlackTheme]}>
                            {statusHeading}
                        </Text>
                        <View style={[Styles.marginTop8]}>
                            <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.manropeMedium, Styles.colorLightishBlack, Styles.textAlignCenter]}>
                                {statusText}
                            </Text>
                        </View>
                    </View>
                </ScrollView>

                <View style={[Styles.paddingHorizontal16, Styles.padding24]}>
                    <PrimaryButton label={buttonName}
                        loading={apiLoading}
                        type={2}
                        onPress={_handlePrimaryButton} />
                </View>

            </View>
        </SafeAreaView>
    )
}