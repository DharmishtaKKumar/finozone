/*
 *   File : basket.js
 *   Author URI : https://evoqins.com
 *   Description : basket card component
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';

// manual imports
import { Styles, CONSTANTS, } from '../../../Theme';

export default function BasketCard(props) {

    // Use state variables
    const [basket, setBasket] = useState(props.goal);

    useEffect(() => {
        setBasket(props.goal);
        console.log('basket::',basket);
        
    }, [props.goal]);

    //selection of goals 
    const _handlePress = (id) => {
        props.onPress(id);
    }
    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            style={[Styles.backgroundColorGreyWhite, Styles.borderRadius16, Styles.paddingVertical16, Styles.paddingHorizontal8, Styles.marginTop16, Styles.borderWidth1, Styles.borderColorGreyWhite]}
            onPress={() => _handlePress(basket.goal_id)}>

            <Image source={{ uri: basket.icon }}
                style={[Styles.heightWidth36, Styles.alignSelfCenter]} />

            <View style={[Styles.marginTop12, Styles.alignSelfCenter, Styles.marginBottom2]}>
                <Text style={[Styles.manropeBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight24, Styles.textAlignCenter]}>
                    {basket?.name}
                </Text>
            </View>
            <Text style={[Styles.manropeRegular, Styles.colorLightBlack, Styles.fontSize12, Styles.lineHeight20, Styles.textAlignCenter]}
                numberOfLines={1}
                ellipsizeMode='tail'>
                {/* {basket?.returns_label} */}
                {basket?.ideal_for}
            </Text>
            <Text style={[Styles.manropeSemiBold, Styles.colorLightBlack, Styles.fontSize12, Styles.lineHeight20, Styles.alignSelfCenter]}
                numberOfLines={1}
                ellipsizeMode='tail'>
                {basket?.returns}
            </Text>
        </TouchableOpacity>
    )
}

