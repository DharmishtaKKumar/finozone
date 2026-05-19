/* 
    File: file-input-option.js
    Description: file-input-option modal
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useState, memo } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, TouchableOpacity } from "react-native";

// manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { SafeAreaView } from "react-native-safe-area-context";

export default memo(FileInputOptions)
function FileInputOptions(props) {

//useState variables
    const [visible, setVisible] = useState(props.show);

    // handling go back
    const _goBack = () => {
        props.onClose();
    }

    //Function - to handle the select option
    const _handleOnPress = (option) => {
        props.onSelect(option)
    }

    return (
        <Modal statusBarTranslucent
            animationType={"fade"}
            transparent={true}
            visible={visible}
            onRequestClose={() => _goBack()}>

            <TouchableWithoutFeedback onPress={() => _goBack()}>
                <View style={[Styles.backgroundColorModal, Styles.flexOne]} />
            </TouchableWithoutFeedback>

            <SafeAreaView style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorModal, Styles.maxHeightFull70]}>
                <View style={[Styles.backgroundColorWhite, Styles.padding24, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>
                    <View style={[Styles.row, Styles.spaceBetween, Styles.paddingBottom32]}>
                        <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsMedium, Styles.colorBlackTheme, Styles.paddingTop4]}>
                            Select a source
                        </Text>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _goBack(true)}
                            style={[Styles.backgroundColorGreyWhite, Styles.alignSelfCenter, Styles.borderRadius20, Styles.padding2]}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                color={COLORS.SECONDARY_COLOR} />
                        </TouchableOpacity>
                    </View>

                    <View style={[Styles.row, Styles.paddingBottom24]}>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _handleOnPress(1)}>
                            <View style={[Styles.heightWidth48, Styles.backgroundColorGreyWhite, Styles.borderRadius25, Styles.center]}>
                                <Icon name={'camera'}
                                    size={CONSTANTS.Width20}
                                    color={COLORS.BLACK_DARK} />
                            </View >

                            <View style={[Styles.paddingTop12]}>
                                <Text style={[Styles.fontSize12, Styles.lineHeight14, Styles.poppinsRegular, Styles.colorBlack, Styles.textAlignCenter]}>
                                    Camera
                                </Text>
                            </View>

                        </TouchableOpacity>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.marginLeft30]}
                            onPress={() => _handleOnPress(2)}>
                            <View style={[Styles.heightWidth48, Styles.backgroundColorGreyWhite, Styles.borderRadius25, Styles.center]}>
                                <Icon name={'gallery'}
                                    size={CONSTANTS.Width20}
                                    color={COLORS.BLACK_DARK} />
                            </View>

                            <View style={[Styles.paddingTop12]}>
                                <Text style={[Styles.fontSize12, Styles.lineHeight14, Styles.poppinsRegular, Styles.colorBlack, Styles.textAlignCenter]}>
                                    Gallery
                                </Text>
                            </View>
                        </TouchableOpacity>


                    </View>
                </View>
            </SafeAreaView>
        </Modal >
    )
}
