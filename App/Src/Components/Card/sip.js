/*
 *   File : sip.js
 *   Author URI : https://evoqins.com
 *   Description :  sip card
 *   Integrations : null
 *   Version : v1.1
 */
import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { memo } from "react";
import { useNavigation } from "@react-navigation/native";

// manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { SIPCancelModal } from "../../Components/Modal";
import { _formatToRupees } from "../../../Helper";
import { PrimaryButton } from "../Button";

export default memo(SIPCard);
function SIPCard(props) {

    // useStates variables
    const [data, setData] = useState(props.data);
    const [modalVisible, setModalVisible] = useState(false);

    // navigation declarations
    const navigation = useNavigation();

    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    const _cancelSip = () => {
        // setModalVisible(true);

        console.log("data :: ", data)
        let sip_dates = data?.sip_date?.split(',');
        let sip_dates_format = sip_dates?.map((item) => Number(item));

        navigation.navigate('cancel-sip', {
            data: {
                id: data.sip_id,
                name: data.name,
                amount: data.amount,
                sip_date: data.date,
                sip_dates: sip_dates_format
            }
        });
    }

    //handling sip modal
    const _closeModal = () => {
        setModalVisible(false);
    }

    //handling edit button of sip
    const _handleEditSIP = async () => {
        setModalVisible(false);
        let sip_dates = data?.sip_date?.split(',');
        let sip_dates_format = sip_dates?.map((item) => Number(item));

        navigation.navigate('edit-sip', {
            data: {
                id: data.sip_id,
                name: data.name,
                amount: data.amount,
                sip_date: data.date,
                sip_dates: sip_dates_format
            }
        });
    }

    const _handleRestartSIP = () => {
        setModalVisible(false);
        let sip_dates = data?.sip_date?.split(',');
        let sip_dates_format = sip_dates?.map((item) => Number(item));

        navigation.navigate('edit-sip', {
            data: {
                id: data.sip_id,
                name: data.name,
                amount: data.amount,
                sip_date: data.date,
                sip_dates: sip_dates_format,
                isRestart: true
            }
        });
    }

    // API - api to calcel the sip
    const _handleCancelSIP = async () => {
        setModalVisible(false);
        props.onCancelSIP(data.sip_id);
    }

    //INLINE COMPONENT - sip date for current and amount,date and status for executed
    function Definition(props) {
        return (
            <View style={[Styles.spaceBetween, Styles.row]}>
                <View style={[Styles.column, (props.type == 2) && [Styles.Width84]]}>
                    <Text style={[Styles.fontSize14, Styles.manropeRegular, Styles.colorSecondaryGrey, Styles.lineHeight22]}>
                        {props.label}
                    </Text>
                    <Text style={[Styles.fontSize14, Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.lineHeight22]}>
                        {props.value}
                    </Text>
                </View>
            </View>
        );
    }

    console.log("DATA A  A  A A ", data)

    return (
        <View style={[Styles.backgroundColorWhite, Styles.borderRadius16, Styles.padding16, Styles.marginBottom16, Styles.borderWidth1,Styles.borderColorGreyishWhite, Styles.boxShadow]}>

            {/* card title for both tabs*/}
            <Text style={[Styles.fontSize16, Styles.alignItemsCenter, Styles.manropeSemiBold, Styles.lineHeight24, Styles.colorBlackTheme, Styles.paddingBottom8]}>
                {data.name}
            </Text>

            <View style={[Styles.backgroundColorGreyWhite, Styles.paddingTop16, Styles.paddingHorizontal16, Styles.borderRadius8]}>
                {/* current datas */}
                {
                    (props.type == 1 || props.type == 3) &&
                    <View>
                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.paddingBottom8]}>
                            <Definition label={props.type == 3 ? 'Start date' : 'SIP date'}
                                value={props.type == 3 ? data.created : data.date} />

                            <View style={[Styles.paddingTop13]}>
                                <Icon name={'arrow-left'}
                                    size={CONSTANTS.Width18}
                                    color={COLORS.PRIMARY_COLOR}
                                    style={[Styles.transForm180]} />
                            </View>

                            <Definition label={props.type == 3 ? 'Cancelled on' :'Next SIP date'}
                                value={props.type == 3 ? data.cancelled_at: data.next_sip_date} />
                        </View>

                        <View style={[Styles.backgroundColorSoftPeachGrey, { height: StyleSheet.hairlineWidth }]} />

                        <View style={[Styles.row, Styles.paddingTop8, Styles.spaceBetween, Styles.paddingBottom18]}>
                            <Text style={[Styles.fontSize14, Styles.manropeRegular, Styles.colorSecondaryGrey, Styles.lineHeight22]}>
                                Amount
                            </Text>
                            <Text style={[Styles.fontSize18, Styles.lineHeight22, Styles.manropeBold, Styles.colorBlackTheme]}>
                                {`₹${_formatToRupees(data.amount)}`}
                            </Text>
                        </View>
                    </View>
                }


                {
                    //    executed datass
                    props.type == 2 &&
                    <View style={[Styles.row, Styles.spaceBetween, Styles.paddingBottom16]}>
                        <Definition label='Amount' value={`₹${_formatToRupees(data.amount)}`} />
                        <Definition label='Date' value={data.executed_date} />

                        <View style={[Styles.column, Styles.Width84]}>
                            <Text style={[Styles.fontSize14, Styles.manropeRegular, Styles.colorSecondaryGrey, Styles.lineHeight22]}>
                                Status
                            </Text>
                            <Text style={[Styles.fontSize14, Styles.manropeSemiBold, Styles.lineHeight22, (data.status == 'Failed') ? [Styles.colorRed]: [Styles.colorSuccessGreen]]}>
                                {data.status}
                            </Text>
                        </View>
                    </View>
                }
            </View>

            {/* cancel and edit button of current tab */}
            {
                props.type == 1 &&
                <View style={[Styles.paddingTop16, Styles.backgroundColorWhite, Styles.row, Styles.justifyFlexEnd]}>

          
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        // disabled= {}
                        onPress={() => _cancelSip()}>
                        <Text style={[Styles.fontSize14, Styles.paddingTop8, Styles.lineHeight24, Styles.manropeBold, Styles.colorDarkerGrey]}>
                            Cancel SIP
                        </Text>
                    </TouchableOpacity>

                    {
                        <PrimaryButton type={3}
                            label={'Edit SIP'}
                            btnStyle={[Styles.marginLeft16]}
                            onPress={_handleEditSIP} />
                    }
                </View>
            }

            {/* for cancelled  */}
            {
                props.type == 3 &&
                <View style={[Styles.paddingTop16, Styles.backgroundColorWhite, Styles.row, Styles.justifyFlexEnd]}>
                        <PrimaryButton type={3}
                            label={'Restart SIP'}
                            btnStyle={[Styles.marginLeft16]}
                            onPress={_handleRestartSIP} />
                </View>
            }

            {
                modalVisible == true &&
                <SIPCancelModal show={modalVisible}
                    name={data.name}
                    onClose={_closeModal}
                    onCancel={_handleCancelSIP} />
            }

        </View>

    );
}