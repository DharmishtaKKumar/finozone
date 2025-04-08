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
    }, [props.goal]);

    //selection of goals 
    const _handlePress = (id) => {
        switch (id) {
            case 1:
                props.onPress(id, 'wealthGrow');
                break;
            case 2:
                props.onPress(id, 'balanced');
                break;
            case 3:
                props.onPress(id, 'highYield');
                break;
            case 4:
                props.onPress(id, 'wealthGrow');
                break;
            case 5:
                props.onPress(id, 'ba');
                break;
            case 6:
                props.onPress(id, 'customGoal');
                break;
            default:
                return null;
        }
    }
    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            style={[Styles.backgroundColorGreyWhite, Styles.borderRadius16, Styles.padding16, Styles.marginTop16, Styles.borderWidth1, Styles.borderColorGreyWhite]}
            onPress={() => _handlePress(basket.goal_id)}>

            <Image source={{ uri: basket.icon }}
                style={[Styles.heightWidth36, Styles.alignSelfCenter]} />

            <View style={[Styles.marginTop12, Styles.alignSelfCenter, Styles.marginBottom2]}>
                <Text style={[Styles.manropeBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight24, Styles.textAlignCenter]}>
                    {/* {basket.short_name} */}Wealth grow basket
                </Text>
            </View>
            <Text style={[Styles.manropeRegular, Styles.colorLightBlack, Styles.fontSize12, Styles.lineHeight20, Styles.alignSelfCenter]}
                numberOfLines={1}
                ellipsizeMode='tail'>
                {/* {basket.description} */}3Y returns
            </Text>
            <Text style={[Styles.manropeSemiBold, Styles.colorLightBlack, Styles.fontSize12, Styles.lineHeight20, Styles.alignSelfCenter]}
                numberOfLines={1}
                ellipsizeMode='tail'>
                +24.3%
            </Text>
        </TouchableOpacity>
    )
}

