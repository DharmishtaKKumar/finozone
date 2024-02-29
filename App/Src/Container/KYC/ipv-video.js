/*
 *   File : ipv-video.js
 *   Author URI : https://evoqins.com
 *   Description : in person verification screen
 *   Integrations : react-native-video, react-native-toast-message, react-native-vision-camera
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef } from "react";
import { View, Text, KeyboardAvoidingView, ScrollView, Platform, StatusBar, TouchableOpacity, ActivityIndicator, Linking } from 'react-native'
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";
import { Camera, useCameraDevices } from 'react-native-vision-camera';
import Video from 'react-native-video';
import Toast from 'react-native-toast-message';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { PrimaryButton } from "../../Components/Button";
import { CustomNavBar } from "../../Components/Header";
import { KYCStepsCard } from "../../Components/Card";
import { Store } from "../../../Store";
import { AwsService, Service } from "../../../Service";
import { KYCStatusModal } from "../../Components/Modal";
import { _getSignupProgress } from "../../../Helper";
import { ToastView } from "../../Components/Toast";

export default function IpvVideo(props) {

    // navigation declaration
    const navigation = useNavigation();
    
    // reference declarations
    const cameraRef = useRef();
    const videoRef = useRef();
    const devices = useCameraDevices();

    // useStates declarations
    const [isKycCompleted, setIsKycCompleted] = useState(null);
    const [apiLoading, setApiLoading] = useState(false);
    const [kycModalVisible, setKycModalVisible] = useState(false);
    const [otpCode, setOtpCode] = useState(props.route.params.otp);
    const [videoFile, setVideoFile] = useState('');
    const [isCameraPermitted, setIsCameraPermitted] = useState(false);
    const [loading, setLoading] = useState(true);
    const [timer, setTimer] = useState(0);
    const [videoPaused, setVideoPaused] = useState(true);

    // checking the permission after 2 seconds
    useEffect(() => {
        let waiting_time = setTimeout(() => {
            _checkPermission();
        }, 2000)
        return () => clearTimeout(waiting_time);
    }, []);

    // handling video timer
    useEffect(() => {
        if (timer == 0) {
            return;
        }
        setTimeout(() => {
            setTimer(timer - 1);
        }, 1000)
    }, [timer]);


    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            let data = Store.getState().Reducer.SIGNUP_PROGRESS;
            setIsKycCompleted(data.is_kyc_compliant && data.is_kyc_compliant);
        });
        return subscribe;
    }, [navigation]);

    // check permission status
    async function _checkPermission() {
        const camera_permission = await Camera.getCameraPermissionStatus();
        // console.log('camera_permission |', camera_permission);

        if (camera_permission != 'authorized') {
            _requestPermission();
        } else {
            setIsCameraPermitted(true);
            setLoading(false);
        }
    }

    // request permission
    async function _requestPermission() {
        const Camera_permission_request = await Camera.requestCameraPermission();
        console.log('Camera_permission_request |', Camera_permission_request);

        if (Camera_permission_request == 'authorized') {
            setIsCameraPermitted(true);
        } else {
            // console.log('permission denied');
        }
        setLoading(false);
    }
    
    // opening settings for permission
    const _openSettings = () => {
        if (Platform.OS == 'android') {
            _requestPermission();
        } else {
            Linking.openURL('app-settings:');
        }
    }

    // handling primary button
    const _handlePrimaryButton = () => {
        if (videoFile == '') {
            _handleRecording();
        } else {
            _uploadFile();
        }
    }

    // handling recording video
    const _handleRecording = () => {
        if (isCameraPermitted == true) {
            _startRecording();
        } else {
            _checkPermission();
        }
    }

    const _startRecording = async () => {
        setTimer(10);
        await cameraRef.current.startRecording({
            onRecordingFinished: (video) => {
                setVideoFile(video);
                // console.log('recording finished |');
            },
            onRecordingError: (error) => {
                // console.log('error while recording |', error);
                _stopRecording();
            }
        });

        // stopping the recording after 10 seconds
        setTimeout(() => {
            _stopRecording();
        }, 10000);
    }

    // handling stop video
    const _stopRecording = async () => {
        if (cameraRef.current == null) {
            return;
        }
        await cameraRef.current.stopRecording();
    }

    // handling re recording the video
    const _handleReRecording = () => {
        setVideoFile('');
        setVideoPaused(true);
    }

    // handling kyc modal
    const _handleSubmit = () => {
        setKycModalVisible(false);
        navigation.popToTop();
    }

    // API - api to upload the file to the server
    const _uploadFile = async () => {
        let api = 'file/upload';
        let isGet = false;
        let params = {
            type: 'video/mp4',
            file: 'video.mp4',
            is_public: false
        }

        try {
            setApiLoading(true);
            let response = await Service(isGet, api, params);
            // console.log(api + ' response |', JSON.stringify(response), params);
            if (response.status_code == 200) {
                let aws_fields = response.data.upload_info.fields;
                let aws_url = response.data.upload_info.url;
                let tempFile = { uri: videoFile.path, type: 'video/mp4', name: 'video.mp4' }
                try {
                    let awsResponse = await await AwsService(aws_fields, tempFile, aws_url);
                    if (awsResponse.status == 'ok') {
                        _handleProceed(response.data.view_info);
                    } else {
                        Toast.show({ type: 'failure', text1: awsResponse.message });
                        setApiLoading(false);
                    }
                } catch (error) {
                    setApiLoading(false);
                }
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setApiLoading(false);
            }
        } catch (error) {
            // console.log(api + ' error |', error);
            setApiLoading(false);
        }
    }

    // API - api to save the video recorded in the database
    const _handleProceed = async (video_url) => {
        let api = 'kyc/save-ipv-video';
        let isGet = false;
        let params = {
            video_url: video_url
        }

        try {
            setApiLoading(true);
            let response = await Service(isGet, api, params);
            if (response.status_code == 200) {
                _getSignupProgress();
                setKycModalVisible(true);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            // console.log(api + ' error |', error);
            setApiLoading(false);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'} 
                backgroundColor={COLORS.WHITE} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexGrowOne]}>

                {/* navigation bar */}
                <View style={[Styles.paddingHorizontal16]}>
                    <CustomNavBar navigationEnabled={true}
                        title={'Account setup'}
                        rightIcon={null} />
                </View>

                <ScrollView style={[Styles.flexOne]}
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[Styles.paddingHorizontal16]}
                    overScrollMode={'never'}>

                    <View style={[Styles.marginBottom24]}>

                        {/* progress indicator */}
                        <KYCStepsCard step={5}
                            isKycCompleted={isKycCompleted} />

                        <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize16, Styles.lineHeight24]}>
                            In person verification
                        </Text>

                        <View style={[Styles.marginTop8, Styles.marginBottom24]}>
                            <Text style={[Styles.manropeRegular, Styles.colorGunSmokeGrey, Styles.fontSize14, Styles.lineHeight24]}>
                                Copy the code below clearly on a white paper and hold it up while recording the video
                            </Text>
                        </View>

                        {/* otp code */}
                        <View style={[Styles.paddingHorizontal24, Styles.paddingVertical10, Styles.alignSelfFlexStart, Styles.borderColorBlackTheme, Styles.borderWidth1, Styles.borderRadius5, Styles.borderDash]}>
                            <Text style={[Styles.manropeBold, Styles.colorBlackTheme, Styles.fontSize16, Styles.lineHeight24]}>
                                {otpCode}
                            </Text>
                        </View>

                        {/* video section */}
                        <View style={[Styles.marginVertical16]}>
                            {
                                loading == false ?
                                    isCameraPermitted == true ?
                                        <View>
                                            {
                                                videoFile == '' ?
                                                    <Camera style={[Styles.fullWidth, Styles.height336]}
                                                        device={devices?.front}
                                                        isActive={true}
                                                        video={true}
                                                        audio={false}
                                                        ref={cameraRef}
                                                        fps={60}
                                                        videoStabilizationMode={'off'}
                                                        orientation={'portrait'}
                                                        onError={(err) => console.log('camera error |', err)} />
                                                    :
                                                    <View>
                                                        <Video source={{ uri: videoFile.path }}
                                                            ref={videoRef}
                                                            poster={videoFile.path}
                                                            paused={videoPaused}
                                                            repeat={false}
                                                            style={[Styles.fullWidth, Styles.height336]}
                                                            resizeMode={"cover"}
                                                            posterResizeMode={'cover'}
                                                            onEnd={() => setVideoPaused(true)} />

                                                        {/* preview button */}
                                                        {
                                                            videoPaused == true &&
                                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                style={[Styles.rowCenter, Styles.justifyCenter, Styles.alignSelfCenter, Styles.position, { top: CONSTANTS.Width147 }, Styles.padding8, Styles.backgroundColorWhite, Styles.borderRadius8]}
                                                                onPress={() => setVideoPaused(false)}>
                                                                <Icon name={'play'}
                                                                    size={CONSTANTS.Width24}
                                                                    color={COLORS.PRIMARY_COLOR}
                                                                    style={[Styles.marginRight8]} />

                                                                <Text style={[Styles.manropeBold, Styles.colorPrimary, Styles.fontSize16, Styles.lineHeight22]}>
                                                                    Preview
                                                                </Text>
                                                            </TouchableOpacity>
                                                        }
                                                    </View>
                                            }
                                        </View>
                                        :
                                        //primary button
                                        <PrimaryButton label={Platform.OS == 'android' ? 'Request permission' : 'Go to settings'}
                                            loading={false}
                                            onPress={_openSettings} />
                                    :
                                    <View style={[Styles.fullWidth, Styles.height336, Styles.center]}>
                                        <ActivityIndicator color={COLORS.PRIMARY_COLOR}
                                            size={'small'} />
                                    </View>

                            }
                        </View>

                        {/* note re-record section */}
                        {
                            videoFile == '' ?
                                <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                                    <Text style={[Styles.colorPrimary]}>Note</Text>: Video recording should be minimum 10 sec. It should be clear too. Otherwise, chances of getting rejection is high.
                                </Text>
                                :
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.rowCenter, Styles.justifyCenter]}
                                    onPress={() => _handleReRecording()}>
                                    <Icon name={'replay'}
                                        size={CONSTANTS.Width24}
                                        color={COLORS.PRIMARY_COLOR}
                                        style={[Styles.marginRight8]} />
                                    <Text style={[Styles.manropeBold, Styles.colorPrimary, Styles.fontSize14, Styles.lineHeight19]}>
                                        Re-record
                                    </Text>
                                </TouchableOpacity>
                        }
                    </View>
                </ScrollView>

                {/* primary button */}
                <View style={[Styles.marginBottom8, Styles.paddingHorizontal16]}>
                    <PrimaryButton label={videoFile == '' ? timer > 0 ? 'Recording...' : 'Record video' : 'Proceed'}
                        disabled={isCameraPermitted == false || timer > 0}
                        loading={apiLoading}
                        type={2}
                        onPress={_handlePrimaryButton} />
                </View>
            </KeyboardAvoidingView>

            {/* toast */}
            <ToastView />

            {/* modal for kyc status */}
            {
                kycModalVisible == true &&
                <KYCStatusModal show={kycModalVisible}
                    type={1}
                    onClose={_handleSubmit}
                    onSubmit={_handleSubmit} />
            }
        </SafeAreaView>
    )
}