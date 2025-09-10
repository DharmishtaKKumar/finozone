/*
 *   File : invest-success.js
 *   Author URI : https://evoqins.com
 *   Description :  cancel sip modal
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, TouchableOpacity, Image } from "react-native";

// manual imports
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { PrimaryButton } from "../Button";
import { SafeAreaView } from "react-native-safe-area-context";

export default function InvestSuccessModal(props) {

    // useStates variables
    const [visible, setVisible] = useState(props.show);

    useEffect(() => {
        setVisible(props.show);
    }, [props.show]);

    //handling go back
    const _onClose = () => {
        props.onClose();
    }

    //handling order button
    function _handleOrderButton() {
        props.onPrimaryButton();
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
                <View style={[Styles.backgroundColorWhite, Styles.borderTopRightRadius16, Styles.borderTopLeftRadius16]}>

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.alignSelfFlexEnd, Styles.padding16]}
                        onPress={() => _onClose()} >
                        <Icon name="close"
                            size={CONSTANTS.Width24}
                            color={COLORS.SECONDARY_COLOR} />
                    </TouchableOpacity>

                    <View style={[Styles.center, Styles.paddingHorizontal16]}>

                        <Image source={require("../../../Assets/images/success-image.png")}
                            style={[Styles.width104, Styles.height126, Styles.marginBottom14]} />
                        <Text style={[Styles.colorBlackTheme, Styles.fontSize18, Styles.manropeSemiBold, Styles.lineHeight24, Styles.textAlignCenter]}>
                            {props.title} {/* Investment successful */}
                        </Text>
                        <Text style={[Styles.fontSize14, Styles.manropeRegular, Styles.colorLiteGrey, Styles.lineHeight22, Styles.textAlignCenter, Styles.paddingTop4]}>
                            {props.description} {/* Your goal investment order payment has been successful. You can track the order in the orders listing. Wait for T+5 days to get the allocation updated in your account. */}
                        </Text>
                    </View>

                    <View style={[Styles.backgroundColorWhite, Styles.paddingHorizontal48, Styles.paddingTop24, Styles.paddingBottom32]}>
                        <PrimaryButton type={2}
                            label={props.label}
                            onPress={_handleOrderButton}
                        />
                    </View>
                </View>
            </SafeAreaView>

        </Modal>
    );
}