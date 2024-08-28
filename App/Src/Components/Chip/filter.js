/*
 *   File : filter.js
 *   Author URI : https://evoqins.com
 *   Description : chip component of filter
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useEffect, useState } from "react";
import { Text, TouchableOpacity } from 'react-native';

import { CONSTANTS, Styles } from "../../../Theme";

// export default memo(FilterChip);
export default function FilterChip(props) {

    //useState variables
    const [chip, setChip] = useState(props.chip);
    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
        setChip(props.chip);
    }, [props.chip]);
  
    useEffect(() => {
        let is_active = props.selections.includes(props.type == 1 ? chip.category_code : props.type == 2 ? chip.amc_code : chip.id);
        setIsActive(is_active);
    }, [props.selections]);

    //handle selection of chip category
    const _selectChip = () => {
        props.onSelect(props.type == 1 ? chip.category_code : props.type == 2 ? chip.amc_code : chip.id, isActive);
    }

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            onPress={() => _selectChip()}
            style={[Styles.borderRadius16, Styles.paddingVertical2, Styles.paddingHorizontal10, Styles.marginRight8, isActive == true ? Styles.backgroundColorPrimary : Styles.backgroundColorGreyWhite]}>
            <Text style={[Styles.fontSize14, Styles.lineHeight24, isActive == true ? [Styles.colorWhite, Styles.manropeBold] : [Styles.colorLiteGrey, Styles.manropeRegular]]}>
                {chip.name}
            </Text>
        </TouchableOpacity>
    )
};