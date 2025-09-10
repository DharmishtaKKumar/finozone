/*
 *   File : daterange-picker.js
 *   Author URI : https://evoqins.com
 *   Description :  date picker for start and end date
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// manual imports
import { CONSTANTS, Styles, COLORS } from "../../../Theme";
import { CalendarInput } from "../../Components/FormElement";

export default function DateRangePicker(props) {
    const [calendarVisible, setCalendarVisible] = useState(false);
    const [initialDate, setInitialDate] = useState('');
    const [maxDate, setMaxDate] = useState('');
    const [minDate, setMinDate] = useState('');
    const [startDate, setStartDate] = useState(props.startDate);
    const [endDate, setEndDate] = useState(props.endDate);
    const [isStartDate, setIsStartDate] = useState(true);

    useEffect(() => {
        let today = new Date();
        let year = today.getFullYear();
        let month = today.getMonth();
        let day = today.getDate();
        let max_date = new Date(year, month, day);
        let initial_date = startDate;
        setMaxDate(max_date);
        setInitialDate(initial_date);
    }, []);

    useEffect(() => {
        setStartDate(props.startDate);
        if (props.startDate != '') {
            let min_date = new Date(props.startDate.split("-").reverse().join("-"));
            let year = min_date.getFullYear();
            let month = min_date.getMonth();
            let day = min_date.getDate();
            let formatted_min_date = new Date(year, month, day);
            setMinDate(formatted_min_date);
        }
    }, [props.startDate]);

    useEffect(() => {
        setEndDate(props.endDate);
    }, [props.endDate]);

    const _openCalendar = (type) => {
        setCalendarVisible(true);
        setIsStartDate(type);
    }

    const _closeCalendar = () => {
        setCalendarVisible(false);
    }

    const _confirmDate = (data) => {
        setCalendarVisible(false);
        if (isStartDate == true) {
            setStartDate(data.string);
            props.onSetStartDate(data.string);
        } else {
            setEndDate(data.string);
            props.onSetEndDate(data.string);
        }
    }

    return (
        <SafeAreaView>
            <View style={[Styles.paddingTop8, Styles.paddingBottom24]}>
                <View style={[Styles.row]}>
                    {/* start date picker */}
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _openCalendar(true)}
                        style={[Styles.flexTwo, Styles.marginRight16]}>
                        {/* <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.paddingHorizontal16, Styles.paddingVertical16, Styles.borderRadius8, Styles.borderWidth1, Styles.borderColorLiteDarkGreyish]}>
                            <Text style={[Styles.fontSize14, Styles.manropeRegular, Styles.lineHeight20, startDate == '' ? Styles.colorLightSilver : Styles.colorBlackTheme]}>
                                {startDate == '' ? 'Start date' : startDate}
                            </Text>

                            <Icon name='calendar'
                                size={CONSTANTS.Width24}
                                color={COLORS.GUN_SMOKE_GREY} />
                        </View> */}
                        <TextInput value={startDate}
                            placeholder={'Start date'}
                            placeholderTextColor={COLORS.LIGHT_SILVER}
                            editable={false}
                            style={[Styles.height52, Styles.backgroundColorWhite, Styles.colorBlackTheme, Styles.manropeRegular, Styles.fontSize14, Styles.borderRadius8, Styles.borderWidth1, Styles.borderColorLiteLightGreyish, Styles.paddingHorizontal16]}
                            pointerEvents='none' />

                        <View style={[Styles.position, Styles.right16, Styles.top14]}>
                            <Icon name='calendar'
                                size={CONSTANTS.Width24}
                                color={COLORS.GUN_SMOKE_GREY} />
                        </View>
                    </TouchableOpacity>

                    {/* end date picker */}
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _openCalendar(false)}
                        disabled={startDate == ''}
                        style={[Styles.flexTwo]}>
                        {/* <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.paddingHorizontal16, Styles.paddingVertical16, Styles.borderRadius8, Styles.borderWidth1, Styles.borderColorLiteDarkGreyish]}>
                            <Text style={[Styles.fontSize14, Styles.manropeRegular, Styles.lineHeight20, endDate == '' ? Styles.colorLightSilver : Styles.colorBlackTheme]}>
                                {endDate == '' ? 'End date' : endDate} 
                            </Text>

                            <Icon name='calendar'
                                size={CONSTANTS.Width24}
                                color={COLORS.GUN_SMOKE_GREY}
                                style={[Styles.paddingLeft2]} />
                        </View> */}
                        <TextInput value={endDate}
                            placeholder={'End date'}
                            placeholderTextColor={COLORS.LIGHT_SILVER}
                            editable={false}
                            style={[Styles.height52, Styles.backgroundColorWhite, Styles.colorBlackTheme, Styles.manropeRegular, Styles.fontSize14, Styles.borderRadius8, Styles.borderWidth1, Styles.borderColorLiteLightGreyish, Styles.paddingHorizontal16]}
                            pointerEvents='none' />

                        <View style={[Styles.position, Styles.right16, Styles.top14]}>
                            <Icon name='calendar'
                                size={CONSTANTS.Width24}
                                color={COLORS.GUN_SMOKE_GREY} />
                        </View>
                    </TouchableOpacity>
                </View>
            </View>

            {
                calendarVisible == true &&
                <CalendarInput show={calendarVisible}
                    dateSelected={isStartDate ? startDate : endDate}
                    initialDate={maxDate}
                    maxDate={maxDate}
                    minDate={isStartDate ? '' : minDate}
                    onClose={_closeCalendar}
                    onConfirm={_confirmDate} />
            }

        </SafeAreaView>
    );
}