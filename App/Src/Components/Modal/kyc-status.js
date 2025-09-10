/*
    File: kyc-status.js
    Description:  modal component for kyc status
    Auther URL: https://evoqins.com
    Integration:NA
    Version:V1.1
*/

import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Modal, TouchableWithoutFeedback, Image } from 'react-native';

// manual imports
import { CONSTANTS, Styles } from '../../../Theme';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function KYCStatusModal(props) {

    // useState variables
    const [visible, setVisible] = useState(props.show);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [button, setButton] = useState('');

    useEffect(() => {
        setVisible(props.show);
    }, [props.show]);

    useEffect(() => {
        switch (props.type) {
            case 1:
                setTitle('KYC Created successfully');
                setDescription('KYC request created successfully. Complete request by doing ESign.');
                setButton('Home');
                break;
            case 2:
                setTitle('Account creation successful');
                setDescription('Congratulations. You can now invest in Goals and MF seamlessly.');
                setButton('Start investing now');
                break;
            case 3:
                setTitle('Your KYC request is submitted');
                setDescription('We will notify you once it is approved by the KRA.');
                setButton('Home');
                break;
                   case 4:
                setTitle('Your KYC request is submitted');
                setDescription('You have received an email from NSE containing the Account activation link. Please check your inbox, review the document complete the process.');
                setButton('Home');
                break;
            default:
                setTitle('KYC submitted successfully');
                setDescription('We will notify you once it is approved by the KRA.');
                setButton('Home');
                break;
        }
    }, [props.type]);

    const _handleSubmit = () => {
        props.onSubmit();
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}
            onRequestClose={() => props.onClose()}>

            <TouchableWithoutFeedback>
                <View style={[Styles.flexGrowOne, Styles.backgroundColorModal]} />
            </TouchableWithoutFeedback>

            <SafeAreaView style={[Styles.flexOne, Styles.justifyFlexEnd, Styles.backgroundColorModal]}>
                <View style={[Styles.backgroundColorWhite, Styles.paddingVertical24, { borderTopLeftRadius: CONSTANTS.Width8, borderTopRightRadius: CONSTANTS.Width8 }]}>
                    <Image source={require('../../../Assets/images/success-image.png')}
                        style={[Styles.Width132, Styles.height164, Styles.alignSelfCenter, Styles.marginBottom16]} />

                    <Text style={[Styles.manropeBold, Styles.fontSize18, Styles.lineHeight24, Styles.colorBlackTheme, Styles.textAlignCenter]}>
                        {title}
                    </Text>
                    <View style={[Styles.marginTop8, (props.type == 2) ? Styles.paddingHorizontal28 : Styles.paddingHorizontal58]}>
                        <Text style={[Styles.manropeRegular, Styles.fontSize16, Styles.lineHeight24, Styles.colorGunSmokeGrey, Styles.textAlignCenter]}>
                            {description}
                        </Text>
                    </View>

                    {/* proceed button */}
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _handleSubmit()}
                        style={[Styles.paddingVertical16, Styles.backgroundColorPrimary, Styles.borderRadius16, Styles.marginTop24, { marginHorizontal: CONSTANTS.Width60 }]}>
                        <Text style={[Styles.manropeBold, Styles.fontSize16, Styles.lineHeight24, Styles.colorWhite, Styles.textAlignCenter]}>
                            {button}
                        </Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </Modal>
    )
}