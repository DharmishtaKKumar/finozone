/*
 *   File : order.js
 *   Author URI : https://evoqins.com
 *   Description : modal component for order status
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Modal, TouchableWithoutFeedback, Image, ActivityIndicator } from 'react-native';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { SafeAreaView } from "react-native-safe-area-context";

export default function OrderStatusModal(props) {

    //useState variables
    const [visible, setVisible] = useState(props.show);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState(require('../../../Assets/images/inprogress.png'));

    useEffect(() => {
        console.log("props.type", props.type)
        switch (props.type) {
            case 1:
                setTitle('Investment success');
                setDescription(`Your ${props.amountType} amount has been successfully paid`);
                setImage(require('../../../Assets/images/investment-success.png'));
                break;
            case 2:
                setTitle('Investment failed');
                setDescription(`Your ${props.amountType} order payment has been failed`);
                setImage(require('../../../Assets/images/investment-failed.png'));
                break;
            case 3:
                setTitle('Payment is in progress');
                setDescription(`Your ${props.amountType} payment is being processed. We’ll notify you once it’s completed.`);
                setImage(require('../../../Assets/images/inprogress.png'));
                break;
            default:
                setTitle('Investment success');
                setDescription(`Your ${props.amountType} amount has been successfully paid`);
                setImage(require('../../../Assets/images/inprogress.png'));
                break;
        }
    }, [props.type]);

    useEffect(() => {
        setVisible(props.show);
    }, [props.show]);

    // handling go back
    const _handleCancelButton = () => {
        props.onCancel();
    }

    // handling primary button
    const _handlePrimaryButton = () => {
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
                <View style={[Styles.backgroundColorWhite, Styles.padding24, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>
                    <View style={[Styles.alignItemsCenter]}>

                        {/* success or failure image */}
                        <Image source={image}
                            defaultSource={image}
                            style={[Styles.width110, Styles.height130]}
                            resizeMode='contain' />
                        <View style={[Styles.marginVertical8]}>
                            <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize18, Styles.lineHeight24, Styles.textAlignCenter]}>
                                {title}
                            </Text>
                        </View>

                        <View style={[Styles.marginBottom24]}>
                            <Text style={[Styles.manropeRegular, Styles.colorGunSmokeGrey, Styles.fontSize16, Styles.lineHeight24, Styles.textAlignCenter]}
                                numberOfLines={3}>
                                {description}
                            </Text>
                        </View>

                        {/* buttons */}
                        {
                            (props.type === 3) ?
                                <View style={[Styles.row, Styles.spaceBetween]}>

                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        style={[Styles.flexTwo, Styles.paddingVertical16, Styles.borderRadius16, Styles.backgroundColorPrimary, Styles.height56, Styles.justifyCenter]}
                                        onPress={() => _handleCancelButton()}>
                                        <Text style={[Styles.fontSize16, Styles.manropeBold, Styles.textAlignCenter, Styles.colorWhite]}>
                                            Okay
                                        </Text>
                                    </TouchableOpacity>

                                </View>

                                :
                                <View style={[Styles.row, Styles.spaceBetween]}>

                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        style={[Styles.flexTwo, Styles.paddingVertical16, Styles.borderRadius16, Styles.borderWidth1, Styles.borderColorPrimary, Styles.marginRight24, Styles.height56, Styles.justifyCenter]}
                                        onPress={() => _handleCancelButton()}>
                                        <Text style={[Styles.fontSize16, Styles.manropeBold, Styles.textAlignCenter, Styles.colorPrimary]}>
                                            {props.type == 1 ? 'Go Home' : 'Go Back'}
                                        </Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        style={[Styles.flexTwo, Styles.paddingVertical16, Styles.borderRadius16, Styles.backgroundColorPrimary, Styles.height56, Styles.justifyCenter]}
                                        onPress={() => _handlePrimaryButton()}>
                                        {
                                            props.apiLoading == true ? (
                                                <ActivityIndicator color={COLORS.WHITE} size={'small'} />
                                            ) : (
                                                <Text style={[Styles.fontSize16, Styles.manropeBold, Styles.textAlignCenter, Styles.colorWhite]}>
                                                    {props.type == 1 ? 'View orders ' : 'Retry'}
                                                </Text>
                                            )
                                        }
                                    </TouchableOpacity>
                                </View>
                        }

                    </View>
                </View>
            </SafeAreaView>
        </Modal>
    )
} 