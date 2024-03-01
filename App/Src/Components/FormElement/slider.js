/*
 *   File : slider.js
 *   Author URI : https://evoqins.com
 *   Description : slider component
 *   Integrations : @ptomasroos/react-native-multi-slider
 *   Version : v1.1
 */

import React, { memo } from "react";
import { View, Text, Image } from 'react-native'
import MultiSlider from "@ptomasroos/react-native-multi-slider";

// manual imports
import { Styles } from "../../../Theme";
import { _amountInWords } from "../../../Helper/converter";



export default memo(Slider);
function Slider(props) {

    // handling slider
    const _handleSlider = (data) => {
        props.onValuesChange(data[0]);
    }
    
    // custom marker of slider
    const CustomMarker = () => {
        return (
            <View style={[Styles.heightWidth44, Styles.marginLeft10, (props.max == props.values) && Styles.marginRight24]}>
                <Image source={require('../../../Assets/images/knob.png')}
                    // defaultSource={require('../../../Assets/images/knob.png')}
                    style={[{ height: '100%', width: '100%' }]}
                    resizeMode='contain' />
            </View>
        )
    }

    return (
        <View style={[Styles.marginBottom16]}>
            <MultiSlider min={props.min}
                max={props.max}
                values={props.values}
                sliderLength={props.sliderLength}
                allowOverlap={true}
                isMarkersSeparated={false}
                trackStyle={[Styles.borderRadius2, Styles.height4]}
                selectedStyle={[Styles.backgroundColorPrimary]}
                unselectedStyle={[Styles.backgroundColorSoftPeachGrey]}
                step={props.step}
                markerOffsetY={8.5}
                containerStyle={[Styles.height34]}
                markerContainerStyle={[Styles.heightWidth44]}
                customMarker={CustomMarker}
                onValuesChange={_handleSlider} />

            <View style={[Styles.rowSpaceCenter]}>
                <Text style={[Styles.manropeMedium, Styles.colorSecondaryGrey, Styles.fontSize14, Styles.lineHeight20]}>
                    {props.type == 1 && '₹'}{_amountInWords(props.min)}{props.type == 2 && (props.min > 1 ? ' years' : ' year')}{props.type == 3 && '%'}
                </Text>
                <Text style={[Styles.manropeMedium, Styles.colorSecondaryGrey, Styles.fontSize14, Styles.lineHeight20]}>
                    {props.type == 1 && '₹'}{_amountInWords(props.max)}{props.type == 2 && (props.max > 1 ? ' years' : ' year')}{props.type == 3 && '%'}
                </Text>
            </View>
            {
                props.error &&
                <Text style={[Styles.manropeRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorRed]}
                    numberOfLines={1}>
                    {'* '}{props.error}
                </Text>
            }
        </View>
    )
}