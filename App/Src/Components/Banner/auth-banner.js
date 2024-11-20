/*
 *   File : auth-banner.js
 *   Author URI : https://evoqins.com
 *   Description : banner for auth screens
 *   Integrations : null
 *   Version : v1.1
 */

import React from "react";
import { View, Text, Image, TouchableOpacity } from 'react-native'
import { useNavigation } from "@react-navigation/native";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";

export default function Authbanner(props) {

    const navigation = useNavigation();

    //handing go back
    const _goBack = () => {
        if (props.navigationEnabled == true) {
            navigation.goBack();
        }
    }

    return (
        <View>
            
            {/* back button */}
            {
                props.navigationEnabled == true &&
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.padding16]}
                    hitSlop={Styles.hitSlop5}
                    onPress={() => _goBack()}>
                    <Icon name='arrow-left'
                        size={CONSTANTS.Width16}
                        color={COLORS.THEME_BLACK} />   
                </TouchableOpacity>
            }
            <Image source={props.image}
                style={[Styles.fullWidth, Styles.heightVertical250, Styles.marginBottom40]}
                resizeMode={props.imageResizMode} />

            <View style={[Styles.paddingHorizontal16]}>
                
                {/* title */}
                <View style={[Styles.row]}>
                    <Text style={[Styles.manropeBold, Styles.lineHeight25, Styles.fontSize22, Styles.colorBlackTheme]}>
                        {props.title}
                    </Text>
                </View>
                
                {/* description */}
                <View style={[Styles.row, Styles.marginTop4]}>
                    <Text style={[Styles.manropeRegular, Styles.fontSize16, Styles.lineHeight24, Styles.colorBlackTheme]}
                        numberOfLines={2}
                        ellipsizeMode='tail'>
                        {props.description}
                    </Text>
                </View>
            </View>
        </View>
    );
};