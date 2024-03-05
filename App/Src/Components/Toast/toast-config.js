/*
 *   File : toast-config.js
 *   Author URI : https://evoqins.com
 *   Description : toast message component
 *   Integrations : NA
 *   Version : v1.1
 */

import React from 'react';
import { View } from 'react-native';
import Toast, { BaseToast } from "react-native-toast-message";

import { COLORS, CONSTANTS, Styles } from '../../../Theme';

export default function ToastView(props) {
    const toastConfig = {
        success: (props) => (
            <>
                {
                    props.text1 != undefined && // block to avoid unwanted toast while initiating RP SDK. https://github.com/calintamas/react-native-toast-message/issues/428
                    <View style={[Styles.row, Styles.backgroundColorSuccessGreen, Styles.borderRadius8, Styles.margin8, Styles.height48]}>
                        <BaseToast {...props}
                            style={[Styles.fullWidth, Styles.fullHeight, Styles.row, Styles.borderLeftColorSuccessGreen]}
                            contentContainerStyle={[Styles.paddingHorizontal16, Styles.backgroundColorSuccessGreen]}
                            text1Style={[Styles.fontSize12, Styles.catamaranRegular, Styles.lineHeight22, Styles.colorWhite]}
                            text1NumberOfLines={10}
                            renderTrailingIcon={() =>
                                <View style={[Styles.justifyCenter, Styles.paddingRight16, Styles.backgroundColorSuccessGreen, Styles.borderTopRightRadius8, Styles.borderBottomRightRadius8]}>
                                    <Icon name={'close'}
                                        size={CONSTANTS.Width24}
                                        color={COLORS.WHITE} />
                                </View>
                            } />
                    </View>
                }
            </>
        ),

        failure: (props) => (
            <View style={[Styles.row, Styles.backgroundColorErrRed, Styles.borderRadius8, Styles.margin8, Styles.height48]}>
                <BaseToast {...props}
                    style={[Styles.fullWidth, Styles.fullHeight, Styles.row, Styles.borderLeftColorErrRed]}
                    contentContainerStyle={[Styles.paddingHorizontal16, Styles.backgroundColorErrRed]}
                    text1Style={[Styles.fontSize12, Styles.catamaranRegular, Styles.lineHeight22, Styles.colorWhite]}
                    text1NumberOfLines={10}
                    renderTrailingIcon={() =>
                        <View style={[Styles.justifyCenter, Styles.paddingRight16, Styles.backgroundColorErrRed, Styles.borderTopRightRadius8, Styles.borderBottomRightRadius8]}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width24}
                                color={COLORS.WHITE} />
                        </View>
                    } />
            </View>
        )
    };

    return (
        <Toast position='bottom'
            bottomOffset={20}
            config={toastConfig}
            autoHide={true}
            // onPress={() => Toast.hide()} 
            onPress={() =>{ 
                Toast.hide();
                // alert('close from toast')
            } }
            />
    )
};
