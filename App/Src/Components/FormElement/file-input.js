/*
 *   File : file-input.js
 *   Author URI : https://evoqins.com
 *   Description : file input component
 *   Integrations : react-native-document-picker, react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState, memo, Fragment } from "react";
import { View, Text, TouchableOpacity, Image, ActivityIndicator, Keyboard,Platform,PermissionsAndroid } from 'react-native'
import { _formatToRupees } from "../../../Helper/converter";
import DocumentPicker from 'react-native-document-picker';
import { launchCamera, launchImageLibrary } from "react-native-image-picker";
import Toast from 'react-native-toast-message';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { AwsService, Service } from "../../../Service";
import FileInputOptions from "../../Components/Modal/file-input-options";

export default memo(FileInput);
function FileInput(props) {

    // useState variables
    const [fileUrl, setFileUrl] = useState(props.defaultValue == null ? '' : props.defaultValue);
    const [fileName, setFileName] = useState('');
    const [fileType, setFileType] = useState('');
    const [fileLoading, setFileLoading] = useState(false);
    const [selectorModalVisible, setSelectorModalVisible] = useState(false);

    // const DOC_TYPE = (props.type) == 'image' ? DocumentPicker.types.images : (props.type) == 'doc' ? DocumentPicker.types.pdf : [DocumentPicker.types.pdf, DocumentPicker.types.images];
    const DOC_TYPE = (props.type) == 'jpeg-png-pdf' ? [DocumentPicker.types.pdf, DocumentPicker.types.images] : [];

    useEffect(() => {
        setFileUrl(props.defaultValue == null ? '' : props.defaultValue);
        if (props.defaultValue != null && props.defaultValue.length > 0) {
            // Extract filename from URL (handles S3 signed URLs)
            let extractedName = props.defaultValue.substring(props.defaultValue.lastIndexOf('/') + 1).split('?')[0].split('%3F')[0].trim();
            extractedName = decodeURIComponent(extractedName);
            setFileName(extractedName);

            // Detect file type from extension
            let ext = extractedName.split('.').pop().toLowerCase();
            if (ext === 'pdf') {
                setFileType('doc');
            } else {
                setFileType(ext);
            }
        }
    }, [props.defaultValue]);

    //Function to open the image selection modal
    const _handleImageSelector = () => {
        Keyboard.dismiss();
        setSelectorModalVisible(true);
    }

    //Function to close the image option modal
    const _handleImageModalClose = () => {
        setSelectorModalVisible(false);
    }
    //handling the image selection
    const _handleImageSelect = (selectedSource) => {
        if (selectedSource == 1) {
            console.log('camera option');
            setSelectorModalVisible(false);
            setTimeout(()=> {
                _handleCamera();
            }, 200)
        } else if (selectedSource == 2) {
            _handleUploadDoc();
        }
    }

    //handling the camera image
    async function _handleCamera() {

    if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.CAMERA,
            {
                title: 'Camera Permission',
                message: 'App needs access to your camera to take photos.',
                buttonNeutral: 'Ask Me Later',
                buttonNegative: 'Cancel',
                buttonPositive: 'OK',
            },
        );

        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
            Toast.show({ type: 'failure', text1: 'Camera permission denied' });
            return;
        }
    }

        setSelectorModalVisible(false);
        const options = {
            mediaType: 'photo',
            includeBase64: false,
            saveToPhotos: true,
            quality: 0.9,
        };
       
        // if (props.fileType == 'image') {
            launchCamera(options, (response) => {
                console.log('launchCamera:::', response);

                if (response.assets && response.assets.length > 0) {
                    const asset = response.assets[0];

                    const file = {
                        uri: asset.uri,
                        name: asset.fileName || 'photo.jpg',
                        type: asset.type,
                    };

                    if (asset.fileSize > 5000000) {
                        Toast.show({ type: 'failure', text1: 'Image should not be greater than 5MB' });
                    } else {
                        _uploadFile(file);
                    }
                }
            });
        // }

    }


    // handling doc selection
    const _handleUploadDoc = async () => {
        console.log('_handleUploadDoc');
        setSelectorModalVisible(false);
        if (fileUrl.length != 0) {
            return false;
        }
        try {
            DocumentPicker.pick({
                type: DOC_TYPE
            }).then((document) => {
                let file = {
                    name: document[0].name,
                    uri: document[0].uri,
                    type: document[0].type
                }
                _uploadFile(file);
            })
                .catch((err) => {
                    if (DocumentPicker.isCancel(err)) {
                        console.log('picker cancelled');
                    } else {
                        props.onPress(false, 'Something went wrong');
                    }
                })
        } catch (error) {
            console.log('failed', error);
        }
    }

    // handling document removing
    const _removeDoc = () => {
        setFileName('');
        setFileUrl('');
        setFileType('');
        props.onRemoveDoc();
    }

    // API - api to upload the file to server
    const _uploadFile = async (file) => {
        let api = 'file/upload';
        let isGet = false;
        let params = {
            type: file.type,
            file: file.name,
            is_public: false
        }

        try {
            setFileLoading(true);
            let response = await Service(isGet, api, params);
            console.log(api + ' response--- |', JSON.stringify(response), params);
            if (response.status_code == 200) {
                let aws_fields = response.data.upload_info.fields;
                let aws_url = response.data.upload_info.url;
                try {
                    let awsResponse = await await AwsService(aws_fields, file, aws_url);
                    console.log('awsResponse |', awsResponse);
                    if (awsResponse.status == 'ok') {
                        setFileName(file.name);
                        setFileUrl(response.data.view_info);
                        setFileType(file.type);
                        setFileLoading(false);
                        props.onPress(true, response.data.view_info);
                    } else {
                        Toast.show({ type: 'failure', text1: awsResponse.message });
                        setFileLoading(false);
                    }
                } catch (error) {
                    setFileLoading(false);
                }
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setFileLoading(false);
            }
        } catch (error) {
            console.log(api + ' error |', error);
            setFileLoading(false);
        }
    }

    return (
        <Fragment>
            {
                props.label != undefined && props.label != null &&
                <View style={[Styles.marginBottom8]}>
                    <Text style={[Styles.manropeSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorSecondary]}>
                        {props.label}{props.isMandatory == true && <Text style={[Styles.colorRed]}>*</Text>}
                    </Text>
                </View>
            }
            <View style={[(fileUrl.length != 0 && props.type == 'image') && [Styles.backgroundColorWhite, Styles.borderRadius8, Styles.borderWidth1, Styles.borderColorLiteDarkGreyish]]}>

                {
                    (fileUrl.length != 0) ?
                        (
                            // (fileType == 'jpeg' || fileType == 'png' || fileType == 'jpg' || fileType == 'image/jpeg' || fileType == 'image/png' || fileType == 'image/jpg') ?
                            (fileType == 'jpeg-png-pdf') ?

                                <View style={[Styles.paddingTop8, Styles.overFlow]}>
                                    <Image source={{ uri: fileUrl }}
                                        resizeMode={'cover'}
                                        style={[Styles.width312, Styles.height126, Styles.alignSelfCenter, Styles.borderRadius8]} />

                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={() => _removeDoc()}
                                        style={[Styles.position, Styles.backgroundColorWhite, Styles.borderRadius25, Styles.top16, Styles.right16]}>
                                        <Icon name={'close'}
                                            size={CONSTANTS.Width24}
                                            color={COLORS.THEME_BLACK} />
                                    </TouchableOpacity>

                                    <View style={[Styles.rowCenter, Styles.justifyCenter, Styles.paddingVertical16]}>
                                        <Text style={[Styles.manropeBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorPrimary]}>
                                            {props.title}
                                        </Text>

                                        <Icon name={'upload'}
                                            size={CONSTANTS.Width24}
                                            color={COLORS.PRIMARY_COLOR}
                                            style={[Styles.marginLeft8]} />
                                    </View>
                                </View>
                                :
                                <View style={[Styles.padding16, Styles.backgroundColorWhite, Styles.rowSpaceCenter, Styles.borderRadius8, Styles.borderWidth1, Styles.borderColorSoftPeachGrey]}>
                                    <View style={[Styles.rowCenter, Styles.flexOne]}>
                                        <Image source={require('../../../Assets/images/document.png')}
                                            style={[Styles.heightWidth24, Styles.marginRight8]} />
                                        <Text style={[Styles.manropeMedium, Styles.flexOne, Styles.fontSize14, Styles.lineHeight18, Styles.colorRaisinBlack]}
                                            numberOfLines={1}
                                            ellipsizeMode='middle'>
                                            {fileName}
                                        </Text>
                                    </View>

                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={() => _removeDoc()}>
                                        <Icon name={'close'}
                                            size={CONSTANTS.Width24}
                                            color={COLORS.THEME_BLACK} />
                                    </TouchableOpacity>
                                </View>
                        )
                        :
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            disabled={fileLoading}
                            // onPress={() => _handleUploadDoc()}
                            onPress={() => _handleImageSelector()}
                            style={[Styles.paddingVertical16, Styles.borderRadius8, (props.type == 'image') ? (fileUrl.length == 0 && [Styles.borderWidth1, Styles.borderColorPrimary]) : [Styles.borderWidth1, Styles.borderColorPrimary]]}>
                            {
                                fileLoading == true ? (
                                    <View style={[Styles.center]}>
                                        <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                                    </View>
                                ) : (
                                    <View style={[Styles.rowCenter, Styles.justifyCenter]}>
                                        <Text style={[Styles.manropeBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorPrimary]}>
                                            {props.title}
                                        </Text>

                                        <Icon name={'upload'}
                                            size={CONSTANTS.Width24}
                                            color={COLORS.PRIMARY_COLOR}
                                            style={[Styles.marginLeft8]} />
                                    </View>
                                )
                            }
                        </TouchableOpacity>
                }
                {/* {
                    (fileUrl.length != 0) && (
                        (fileType == 'jpeg' || fileType == 'png' || fileType == 'jpg' || fileType == 'image/jpeg' || fileType == 'image/png' || fileType == 'image/jpg') ?

                            <View style={[Styles.paddingTop8, Styles.overFlow]}>
                                <Image source={{ uri: fileUrl }}
                                    resizeMode={'cover'}
                                    style={[Styles.width312, Styles.height126, Styles.alignSelfCenter, Styles.borderRadius8]} />

                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => _removeDoc()}
                                    style={[Styles.position, Styles.backgroundColorWhite, Styles.borderRadius25, Styles.top16, Styles.right16]}>
                                    <Icon name={'close'}
                                        size={CONSTANTS.Width24}
                                        color={COLORS.THEME_BLACK} />
                                </TouchableOpacity>

                                <View style={[Styles.rowCenter, Styles.justifyCenter, Styles.paddingVertical16]}>
                                    <Text style={[Styles.manropeBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorPrimary]}>
                                        {props.title}
                                    </Text>

                                    <Icon name={'upload'}
                                        size={CONSTANTS.Width24}
                                        color={COLORS.PRIMARY_COLOR}
                                        style={[Styles.marginLeft8]} />
                                </View>
                            </View>
                            :
                            <View style={[Styles.padding16, Styles.backgroundColorWhite, Styles.rowSpaceCenter, Styles.borderRadius8, Styles.borderWidth1, Styles.borderColorSoftPeachGrey]}>
                                <View style={[Styles.rowCenter]}>
                                    <Image source={require('../../../Assets/images/document.png')}
                                        style={[Styles.heightWidth24, Styles.marginRight8]} />
                                    <Text style={[Styles.manropeMedium, Styles.fontSize14, Styles.lineHeight18, Styles.colorRaisinBlack]}
                                        numberOfLines={1}>
                                        {fileName}
                                    </Text>
                                </View>

                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => _removeDoc()}>
                                    <Icon name={'close'}
                                        size={CONSTANTS.Width24}
                                        color={COLORS.THEME_BLACK} />
                                </TouchableOpacity>
                            </View>
                    )
                }
                {
                    fileUrl.length == 0 &&
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        disabled={fileLoading}
                        onPress={() => _handleUploadDoc()}
                        style={[Styles.paddingVertical16, Styles.borderRadius8, (props.type == 'image') ? (fileUrl.length == 0 && [Styles.borderWidth1, Styles.borderColorPrimary]) : [Styles.borderWidth1, Styles.borderColorPrimary]]}>
                        {
                            fileLoading == true ? (
                                <View style={[Styles.center]}>
                                    <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                                </View>
                            ) : (
                                <View style={[Styles.rowCenter, Styles.justifyCenter]}>
                                    <Text style={[Styles.manropeBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorPrimary]}>
                                        {props.title}
                                    </Text>

                                    <Icon name={'upload'}
                                        size={CONSTANTS.Width24}
                                        color={COLORS.PRIMARY_COLOR}
                                        style={[Styles.marginLeft8]} />
                                </View>
                            )
                        }
                    </TouchableOpacity>
                } */}
            </View>

            <View style={[Styles.height24]}>
                {
                    props.error.length != 0 &&
                    <Text style={[Styles.manropeRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorRed]}
                        numberOfLines={1}>
                        {'* '}{props.error}
                    </Text>
                }
            </View>

            {
                (selectorModalVisible) &&
                <FileInputOptions
                    show={selectorModalVisible}
                    onClose={_handleImageModalClose}
                    onSelect={_handleImageSelect} />
            }
        </Fragment>
    )
}