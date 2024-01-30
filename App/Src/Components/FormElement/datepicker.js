/*
 *   File : datepicker.js
 *   Author URI : https://evoqins.com
 *   Description : custom datepicker component
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, TextInput } from "react-native";

// manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CalendarInput } from "../../Components/FormElement";

export default function CustomDatePicker(props) {

    // useState variables
    const [calendarVisible, setCalendarVisible] = useState(false);
    const [maxDate, setMaxDate] = useState(props.maxDate);
    const [minDate, setMinDate] = useState(props.minDate)
    const [date, setDate] = useState(props.value);

    useEffect(() => {
        // let today = new Date();
        // let year = today.getFullYear();
        // let month = today.getMonth();
        // let day = today.getDate() - 1;
        // let max_date = new Date(year, month, day);
        // setMaxDate(max_date);
    }, []);

    useEffect(() => {
        setDate(props.value);
    }, [props.value]);

    useEffect(() => {
        setMaxDate(props.maxDate);
    }, [props.maxDate]);

    useEffect(() => {
        setMinDate(props.minDate);
    }, [props.minDate]);

    const _openCalendar = () => {
        setCalendarVisible(true);
    }

    const _closeCalendar = () => {
        setCalendarVisible(false);
    }

    // confirm and send selected date back to parent screen
    const _confirmDate = (data) => {
        props.onConfirm(props.type, data);
        setCalendarVisible(false);
    }

    return (
        <View>
            {
                props.label &&
                <View style={[Styles.marginBottom8]}>
                    <Text style={[Styles.manropeSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorSecondaryGrey]}>
                        {props.label}
                        {(props.isMandatory == true) &&
                            <Text style={[Styles.colorRed]}>*</Text>
                        }
                    </Text>
                </View>
            }
            {/* <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => _openCalendar(true)}>
                <View style={[Styles.fullWidth, Styles.row, Styles.height52, Styles.backgroundColorWhite, Styles.colorBlackTheme, Styles.manropeRegular, Styles.borderRadius8, Styles.borderWidth1, Styles.borderColorLiteDarkGreyish, Styles.spaceBetween, Styles.paddingLeft8]}>
                    <Text style={[Styles.fontSize14, Styles.manropeRegular, Styles.paddingTop16, Styles.lineHeight20, date == '' ? Styles.colorLightSilver : Styles.colorBlackTheme]}>
                        {date == '' ? 'DD-MM-YYYY' : date}
                    </Text>

                    <Icon name='calendar'
                        size={CONSTANTS.Width24}
                        color={COLORS.GUN_SMOKE_GREY}
                        style={[Styles.paddingTop14, Styles.paddingRight6]} />
                </View>
            </TouchableOpacity> */}
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => _openCalendar(true)}>
                <TextInput value={date}
                    placeholder={'DD-MM-YYYY'}
                    placeholderTextColor={COLORS.LIGHT_SILVER}
                    editable={false}
                    style={[Styles.fullWidth, Styles.height52, Styles.backgroundColorWhite, Styles.colorBlackTheme, Styles.manropeRegular, Styles.fontSize14, Styles.borderRadius8, Styles.borderWidth1, Styles.borderColorLiteLightGreyish, Styles.paddingHorizontal16]}
                    pointerEvents='none' />

                <View style={[Styles.position, Styles.alignSelfFlexEnd, Styles.center, Styles.paddingHorizontal16]}>
                    <Icon name='calendar'
                        size={CONSTANTS.Width24}
                        color={COLORS.GUN_SMOKE_GREY}
                        style={[Styles.paddingTop14]} />
                </View>
            </TouchableOpacity>

            <View style={[Styles.height24]}>
                {
                    props.error.length != 0 &&
                    <Text style={[Styles.manropeRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorRed]}
                        numberOfLines={1}>
                        {'* '}{props.error}
                    </Text>
                }
            </View>

            {
                calendarVisible == true &&
                <CalendarInput show={calendarVisible}
                    dateSelected={date}
                    selectedType={props.type}
                    initialDate={maxDate}  // to show 18 years ago
                    minDate={minDate}
                    maxDate={maxDate}   // to avoid selecting under 18 years
                    onClose={_closeCalendar}
                    onConfirm={_confirmDate} />
            }

        </View>
    )
}

CustomDatePicker.defaultProps = {
    maxDate: '',
    minDate: '',
    initialDate: ''
}
