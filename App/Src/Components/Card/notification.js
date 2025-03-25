/*
 *   File : notification.js
 *   Author URI : https://evoqins.com
 *   Description : Notification card
 *   Integrations : 
 *   Version : v1.1
 */
import React, { useEffect, useState } from "react";
import { View, Text,TouchableOpacity } from "react-native";
import SafeAreaView from 'react-native-safe-area-view';

// manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
// import { TouchableOpacity } from "react-native-gesture-handler";

export default function NotificationCard(props) {

    // useState variables
    const [data, setData] = useState(props.data);

    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    // navigate to
    function _handleNotification() {
        props.onPress(props.data);
    };

    return (
        <SafeAreaView style={[Styles.flexTwo]}>

            <View style={[Styles.paddingBottom16]}>

                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    disabled={(data.is_general == false && data.notification_type == 1) ? false : true}
                    onPress={() => _handleNotification()}>
                    <View style={[Styles.borderRadius16, Styles.paddingTop16, Styles.paddingBottom16, Styles.paddingHorizontal16,(props.data.is_read == true) ? Styles.backgroundColorGreyWhite:Styles.backgroundColorWhite, Styles.borderWidth1, Styles.boxShadow, Styles.borderColorGreyishWhite]}>

                        <View style={[Styles.row, Styles.spaceBetween]}>
                            <Text style={[Styles.fontSize14, Styles.manropeSemiBold, Styles.lineHeight24, Styles.width278, (data.is_general == false && data.notification_type == 1) ? Styles.colorBlackTheme : Styles.colorLiteGrey]}>
                                {data.message}
                            </Text>
                            <View>
                                {
                                    (data.is_general == false &&
                                        data.notification_type == 1) ?
                                        <Icon name='down'
                                            size={CONSTANTS.Width24}
                                            color={COLORS.PRIMARY_COLOR}
                                            style={[Styles.transForm270]}

                                        />
                                        :
                                        null
                                }
                            </View>
                        </View>

                        <View style={[Styles.paddingTop6,(props.data.is_read == true) ? Styles.backgroundColorGreyWhite:Styles.backgroundColorWhite]}>
                            <Text style={[Styles.colorBlack, Styles.manropeMedium, Styles.fontSize14, Styles.lineHeight22, Styles.colorGunSmokeGrey]}>
                                {data.created}
                            </Text>
                        </View>
                    </View>
                </TouchableOpacity>


            </View>

        </SafeAreaView>
    )

}