/*
 *   File : calendar-input.js
 *   Author URI : https://evoqins.com
 *   Description : Component for picking the date
 *   Integrations : Nil
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef, memo } from "react";
import { View, Text, Modal, TouchableOpacity } from 'react-native'
import moment from "moment";
import CalendarPicker from './CalendarPicker';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";

export default memo(CalendarInput);
function CalendarInput(props) {

    // reference declarations
    const calendarRef = useRef();
    const firstRun = useRef(true);

    //useState variables
    const [dateSelected, setDateSelected] = useState('');
    const [maxDate, setMaxDate] = useState(props.maxDate);
    const [minDate, setMinDate] = useState(props.minDate);

    useEffect(() => {
        setMaxDate(props.maxDate);
    }, [props.maxDate]);

    useEffect(() => {
        setMinDate(props.minDate);
    }, [props.minDate]);

    // programmatically selecting the date if the selected date is available
    // useEffect(() => {
    //     var date = props?.dateSelected;
    //     if (date?.length != 0) {
    //         var parts = date?.split('-');
    //         var hours = new Date().getHours();
    //         var min = new Date().getMinutes();
    //         var sec = new Date().getSeconds();
    //         var calendarDate = new Date(parts[2], parts[1] - 1, parts[0],  hours - 6, min - 30, sec);
         
    //         setDateSelected(calendarDate);
    //         calendarRef.current.handleOnPressDay(calendarDate);
    //     } else {
    //         firstRun.current = false;
    //     }
    // }, [props.dateSelected]);
  
    useEffect(() => {
    const date = props.dateSelected;

    if (date && typeof date === 'string' && date.length > 0) {
        const parts = date.split('-');

        if (parts.length === 3) {
            const day = Number(parts[0]);
            const month = Number(parts[1]);
            const year = Number(parts[2]);

            if (!isNaN(day) && !isNaN(month) && !isNaN(year)) {
                const now = new Date();
                const calendarDate = new Date(
                    year,
                    month - 1,
                    day,
                    now.getHours() - 6,
                    now.getMinutes() - 30,
                    now.getSeconds()
                );

                setDateSelected(calendarDate);
                calendarRef.current?.handleOnPressDay(calendarDate);
                return;
            }
        }

        console.warn("Invalid date format. Expected 'DD-MM-YYYY', got:", date);
    } else {
        firstRun.current = false;
    }
}, [props.dateSelected]);

    // handling close
    const _onClose = () => {
        props.onClose();
    }

    // handling confirming the date
    const _onConfirm = () => {
        let data = {
            date: dateSelected,
            string: _getJsDate(dateSelected)
        }
        props.onConfirm(data);
    }

    // Function to convert date return in (y/m/d) format
    function _getJsDate(dt) {
        let formatDate = new Date(dt);
        let responseDate = moment(formatDate).format("DD-MM-YYYY");
        return responseDate;
    }
    
    // handling nav buttons for calendar
    const _handleNavButtons = (type) => {
        if (type == 1) {
            calendarRef.current.handleOnPressPrevious();
        } else {
            calendarRef.current.handleOnPressNext();
        }
    }

    // INLINE COMPONENT - previous and next button components
    const NavButtons = ({ type }) => {
        return (
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => _handleNavButtons(type)}>
                <Icon name={'chevron-right'}
                    size={CONSTANTS.Width20}
                    color={COLORS.PRIMARY_COLOR}
                    style={[type == 1 && Styles.transForm180]} />
            </TouchableOpacity>
        )
    }

    // custom style for calendar dates
    const customDatesStyles = (date) => {
        return {
            textStyle: {
                fontFamily: 'Manrope-Medium',
                color: COLORS.THEME_BLACK,
                fontSize: CONSTANTS.Width12
            }
        }
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={true}
            onRequestClose={() => _onClose()}>

            <View style={[Styles.flexOne, Styles.justifyCenter, Styles.paddingHorizontal10, Styles.backgroundColorModal]}>
                <View style={[Styles.borderRadius16, Styles.padding20, Styles.backgroundColorWhite]}>

                    <CalendarPicker selectedStartDate={dateSelected}
                        maxDate={maxDate}
                        initialDate={(dateSelected.length == 0) ? (props.initialDate.length != 0 ? props.initialDate : new Date()) : dateSelected}
                        minDate = {minDate}
                        ref={calendarRef}
                        todayBackgroundColor='transparent'
                        restrictMonthNavigation={false}
                        previousComponent={<NavButtons type={1} />}   // type 1 for previous button
                        nextComponent={<NavButtons type={2} />}       // type 2 for next button
                        width={CONSTANTS.Width328}
                        dayLabelsWrapper={{ borderColor: 'transparent' }}
                        textStyle={[Styles.manropeBold, Styles.fontSize14, Styles.colorBlackTheme]}
                        todayTextStyle={[Styles.manropeBold, Styles.fontSize22, Styles.colorRed ]}
                        customDatesStyles={customDatesStyles}
                        dayShape={'square'}
                        headerWrapperStyle={[ Styles.paddingHorizontal6]}
                        selectedDayStyle={[Styles.backgroundColorPrimary, Styles.borderRadius8]}
                        selectedDayTextStyle={[Styles.manropeMedium, Styles.colorWhite, Styles.fontSize12]}
                        onDateChange={(day) => {
                            if (firstRun.current == false) {
                                setDateSelected(new Date(day));
                            } else {
                                firstRun.current = false;
                            }
                        }}/>

                    <View style={[Styles.alignItemsFlexEnd, Styles.marginTop16]}>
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
            </View>
        </Modal>
    )
}