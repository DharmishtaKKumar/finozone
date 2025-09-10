/*
 *   File : sip-calender.js
 *   Author URI : https://evoqins.com
 *   Description : modal component for sip date picker
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Modal } from 'react-native';

import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { SafeAreaView } from "react-native-safe-area-context";

const SIP_DATES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28];

export default function SIPCalender(props) {

    // useState variables
    const [visible, setVisible] = useState(props.show);
    const [dateSelected, setDateSelected] = useState(props.defaultDate)
    const [datesAllowed, setDatesAllowed] = useState(props.datesAllowed);

    useEffect(() => {
        let day = props.defaultDate;

        if (day) {
            setDateSelected(day);
        }
    }, [props.defaultDate]);

    useEffect(() => {
        setDatesAllowed(props.datesAllowed);
    }, [props.datesAllowed]);

    function _onSelect(item) {
        setDateSelected(item);
    }

    // handling close
    const _onClose = () => {
        props.onClose();
    }
    
    // handling confirm
    const _onConfirm = () => {
        props.onSelectDate(dateSelected);
    }
    
    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}
            onRequestClose={() => _onClose()}>

            <SafeAreaView style={[Styles.flexOne, Styles.justifyCenter, Styles.paddingHorizontal10, Styles.backgroundColorModal]}>
                <View style={[Styles.width328, Styles.borderRadius16, Styles.backgroundColorWhite, Styles.overFlow, Styles.alignSelfCenter]}>

                    {/* header */}
                    <View style={[Styles.fullWidth, Styles.paddingHorizontal16, Styles.paddingTop16]}>
                        <View style={[Styles.rowSpaceCenter, Styles.marginBottom8]}>
                            <Text style={[Styles.manropeBold, Styles.fontSize20, Styles.lineHeight30, Styles.colorRaisinBlack]}>Choose an SIP date</Text>

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _onClose()}>
                                <Icon name={'close'}
                                    size={CONSTANTS.Width24}
                                    color={COLORS.RAISIN_BLACK} />
                            </TouchableOpacity>
                        </View>

                        {/* header subtitle */}
                        <Text style={[Styles.manropeMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlackOvile, Styles.fullWidth80]}>
                            SIP date will remain same for all months unless changed.
                        </Text>

                        {/* seperator line */}
                        <View style={[Styles.borderBottomWidth1, Styles.borderBottomColorGrey, Styles.marginTop12]} />
                    </View>

                    {/* content */}
                    <View style={[Styles.row, Styles.spaceBetween, Styles.flexWrap, Styles.marginVertical16, Styles.overFlow, Styles.paddingHorizontal4, Styles.fullWidth]}>
                        {
                            SIP_DATES.map((item, index) => {
                                return (
                                    <TouchableOpacity style={[Styles.center, Styles.heightWidth32, Styles.borderRadius4, (dateSelected == item) ? Styles.backgroundColorPrimary : Styles.backgroundColorVistaWhite, { margin: CONSTANTS.Width6 }]}
                                        activeOpacity={CONSTANTS.activeOpacity}
                                        disabled={!datesAllowed.includes(item)}
                                        onPress={() => _onSelect(item)}>
                                        <Text style={[Styles.manropeMedium, Styles.fontSize14, Styles.lineHeight20, Styles.textAlignCenter, (dateSelected == item) ? [Styles.colorWhite] : [Styles.colorRaisinBlack], datesAllowed.includes(item) == false && { opacity: 0.2 }]}>
                                            {item}
                                        </Text>
                                    </TouchableOpacity>

                                );
                            })
                        }
                    </View>

                    <View style={[Styles.alignItemsFlexEnd, Styles.marginBottom16, Styles.marginRight16]}>
                        <View style={[Styles.rowCenter]}>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _onClose()}
                                disabled={false}
                                style={[Styles.paddingVertical8, Styles.paddingHorizontal16, Styles.borderRadius8, Styles.borderColorPrimary, Styles.borderWidth1, Styles.marginRight16]}>
                                <Text style={[Styles.manropeBold, Styles.colorPrimary, Styles.fontSize14, Styles.lineHeight20]}>
                                    Cancel
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _onConfirm()}
                                disabled={dateSelected.length == 0}
                                style={[Styles.backgroundColorPrimary, Styles.paddingVertical8, Styles.paddingHorizontal16, Styles.borderRadius8]}>
                                <Text style={[Styles.manropeBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorWhite]}>
                                    Confirm
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </SafeAreaView>
        </Modal>
    )
}