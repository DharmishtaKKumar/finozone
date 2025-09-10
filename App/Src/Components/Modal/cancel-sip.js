/*
 *   File : cancel-sip.js
 *   Author URI : https://evoqins.com
 *   Description :  cancel sip modal
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, TouchableOpacity } from "react-native";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SIPCancelModal(props) {

    // useStates variables
    const [visible, setVisible] = useState(props.show);

    useEffect(() => {
        setVisible(props.show);
    }, [props.show]);

    //handling go back
    const _onClose = () => {
        props.onClose();
    }

    // handling cancel button
    const _onCancel = () => {
        props.onCancel();
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent={true}
            visible={visible}
            onRequestClose={() => _onClose()}>

            <TouchableWithoutFeedback>
                <View style={[Styles.flexOne, Styles.backgroundColorModal]} />
            </TouchableWithoutFeedback>

            <SafeAreaView style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorModal]}>
                <View style={[Styles.backgroundColorWhite, Styles.borderTopRightRadius16, Styles.borderTopLeftRadius16, Styles.paddingTop24]}>

                    <Text style={[Styles.colorBlackTheme, Styles.fontSize16, Styles.manropeSemiBold, Styles.lineHeight24, Styles.paddingHorizontal16, Styles.textAlignCenter]}>
                        {/* Are you sure to cancel the sip for {props.name}? */}
                        You will receive an email from NSE for confirming the SIP cancellation. Please approve this through the link provided in the email to complete the cancellation process
                    </Text>

                    {/* <View style={[Styles.row, Styles.spaceBetween, Styles.paddingHorizontal24, Styles.paddingVertical24]}>
                      
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.flexTwo, Styles.paddingVertical16, Styles.borderRadius16, Styles.borderWidth1, Styles.borderColorPrimary, Styles.marginRight24]}
                            onPress={() => _onClose()}>
                            <Text style={[Styles.fontSize16, Styles.manropeBold, Styles.textAlignCenter, Styles.colorPrimary]}>
                               Goback
                            </Text>
                        </TouchableOpacity>
                        
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.flexTwo, Styles.paddingVertical16, Styles.borderRadius16, Styles.backgroundColorPrimary]}
                            onPress={() => _onCancel()}>
                            <Text style={[Styles.fontSize16, Styles.manropeBold, Styles.textAlignCenter, Styles.colorWhite]}>
                                Yes, cancel it
                            </Text>
                        </TouchableOpacity>
                    </View> */}
                    <View style={[Styles.row, Styles.spaceBetween, Styles.paddingHorizontal24, Styles.paddingVertical24]}>
                      
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.flexTwo, Styles.paddingVertical16, Styles.borderRadius16, Styles.backgroundColorPrimary]}
                            onPress={() => _onCancel()}>
                            <Text style={[Styles.fontSize16, Styles.manropeBold, Styles.textAlignCenter, Styles.colorWhite]}>
                               Continue
                            </Text>
                        </TouchableOpacity>
                        </View>
                </View>
            </SafeAreaView>
        </Modal>
    );
}