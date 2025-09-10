/*
 *   File : redeem.js
 *   Author URI : https://evoqins.com
 *   Description : modal component for redeem status
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Modal, TouchableWithoutFeedback, Image } from 'react-native';

//manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RedeemStatusModal(props) {

    //useState variables
    const [visible, setVisible] = useState(props.show);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState('');

    useEffect(() => {
        switch (props.type) {
            case 1:
                setTitle('Success');
                setDescription(`Your order has been redeemed successfully`);
                setImage(require('../../../Assets/images/investment-success.png'));
                break;
            case 2:
                setTitle('Failed');
                setDescription(`Your redemption order has been failed`);
                setImage(require('../../../Assets/images/investment-failed.png'));
                break;
            default:
                setTitle('Success');
                setDescription(`Your order has been redeemed successfully`);
                setImage(require('../../../Assets/images/investment-success.png'));
                break;
        }
    }, [props.type])

    useEffect(() => {
        setVisible(props.show);
    }, [props.show]);

    // handling go back
    const _handleCancelButton = () => {
        props.onCancel();
    }

    // handling submit button
    const _handleSubmitButton = () => {
        props.onSubmit();
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}
            onRequestClose={() => null}>

            <TouchableWithoutFeedback>
                <View style={[Styles.flexGrowOne, Styles.backgroundColorModal]} />
            </TouchableWithoutFeedback>

            <SafeAreaView style={[Styles.flexOne, Styles.justifyFlexEnd, Styles.backgroundColorModal]}>
                <View style={[Styles.backgroundColorWhite,Styles.paddingVertical24, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>
                    <View style={[Styles.alignItemsCenter, Styles.paddingHorizontal20]}>

                        {/* success or failure image */}
                        <Image source={image}   
                            style={[Styles.width104, Styles.height126]}
                            resizeMode='contain' />

                        <View style={[Styles.marginVertical8]}>
                            <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize18, Styles.lineHeight24, Styles.textAlignCenter]}>
                                {title}
                            </Text>
                        </View>

                        <View style={[Styles.marginBottom24, Styles.paddingHorizontal64]}>
                            <Text style={[Styles.manropeRegular, Styles.colorGunSmokeGrey, Styles.fontSize16, Styles.lineHeight24, Styles.textAlignCenter]}
                                numberOfLines={2}>
                                {description}
                            </Text>
                        </View>

                        {/* primary button */}
                        <View style={[Styles.row, Styles.spaceBetween]}>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.flexTwo, Styles.paddingVertical16, Styles.borderRadius16, Styles.borderWidth1, Styles.borderColorPrimary, Styles.marginRight24]}
                                onPress={() => _handleCancelButton()}>
                                <Text style={[Styles.fontSize16, Styles.manropeBold, Styles.textAlignCenter, Styles.colorPrimary]}>
                                    {props.type == 1 ? 'Go back' : 'Go back'}
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.flexTwo, Styles.paddingVertical16, Styles.borderRadius16, Styles.backgroundColorPrimary]}
                                onPress={() => _handleSubmitButton()}>
                                <Text style={[Styles.fontSize16, Styles.manropeBold, Styles.textAlignCenter, Styles.colorWhite]}>
                                    {props.type == 1 ? 'View Orders ' : 'Retry'}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </SafeAreaView>
        </Modal>
    )
} 