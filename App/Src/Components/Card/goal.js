/*
 *   File : goal.js
 *   Author URI : https://evoqins.com
 *   Description : goal card component
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';

// manual imports
import { Styles, CONSTANTS, } from '../../../Theme';

export default function GoalCard(props) {

    // Use state variables
    const [goal, setGoal] = useState(props.goal);

    useEffect(() => {
        setGoal(props.goal);
    }, [props.goal]);

    //selection of goals 
    const _handlePress = (id) => {
        switch (id) {
            case 1:
                props.onPress(id, 'houseGoal');
                break;
            case 2:
                props.onPress(id, 'retirementGoal');
                break;
            case 3:
                props.onPress(id, 'dreamCarGoal');
                break;
            case 4:
                props.onPress(id, 'educationGoal');
                break;
            case 5:
                props.onPress(id, 'emergencyFundGoal');
                break;
            case 15:
                props.onPress(id, 'customGoal');
                break;
            default:
               return null;
        }
    }
    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            style={[Styles.backgroundColorGreyWhite, Styles.borderRadius16, Styles.padding16, Styles.marginTop40, Styles.borderWidth1, Styles.borderColorGreyWhite]}
            onPress={() => _handlePress(goal.goal_id)}>

            <Image source={{ uri: goal.icon }}
                style={[Styles.heightWidth44, Styles.marginTopMinus40]} />

            <View style={[Styles.marginTop12, Styles.marginBottom2]}>
                <Text style={[Styles.manropeBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight24]}>
                    {goal.short_name}
                </Text>
            </View>
            <Text style={[Styles.manropeRegular, Styles.colorLightBlack, Styles.fontSize12, Styles.lineHeight20]}
                numberOfLines={1}
                ellipsizeMode='tail'>
                {goal.description}
            </Text>
        </TouchableOpacity>
    )
}

