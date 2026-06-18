/*
 *   File : order.js
 *   Author URI : https://evoqins.com
 *   Description : order card component
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useEffect, useState, memo } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from "@react-navigation/native";

// manual imports
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Chip } from '../Chip';
import { _formatToRupees } from '../../../Helper/converter'

export default memo(OrderCard);
function OrderCard(props) {

    // navigation declaration
    const navigation = useNavigation();

    // useState variables
    const [investmentData, setInvestmentData] = useState(props.data);
    const [paymentIcon, setPaymentIcon] = useState('schedule');
    const [paymentColor, setPaymentColor] = useState(COLORS.ALERT_ORANGE);
    const [paymentStatus, setPaymentStatus] = useState('Processing');
    const [orderIcon, setOrderIcon] = useState('schedule');
    const [orderColor, setOrderColor] = useState(COLORS.ALERT_ORANGE);
    const [orderStatus, setOrderStatus] = useState('Processing');
    const [failedReason, setFailedReason] = useState(null);

    //handling of investments cases
    useEffect(() => {
        setInvestmentData(props.data);
        switch (props.data.payment_status) {
            case 'Processing':
                setPaymentColor(COLORS.ALERT_ORANGE);
                setPaymentIcon('schedule');
                setPaymentStatus('Processing');
                break;
            case 'Success':
                setPaymentColor(COLORS.SUCCESS_GREEN);
                setPaymentIcon('done');
                setPaymentStatus('Success');
                break;
            case 'Failed':
                setPaymentColor(COLORS.ERR_RED);
                setPaymentIcon('close');
                setPaymentStatus('Failed');
                setFailedReason(props.data.failure_reason);
                break;
            default:
                setPaymentColor(COLORS.ALERT_ORANGE);
                setPaymentIcon('schedule');
                setPaymentStatus('Processing');
                break;
        }

        switch (props.data.order_status) {
            case 'Processing':
                setOrderColor(COLORS.ALERT_ORANGE);
                setOrderIcon('schedule');
                setOrderStatus('Processing');
                break;
            case 'Success':
                setOrderColor(COLORS.SUCCESS_GREEN);
                setOrderIcon('done');
                setOrderStatus('Success');
                break;
            case 'Partially Success':
                setOrderColor(COLORS.RICH_ELECTRIC_BLUE);
                setOrderIcon('info');
                setOrderStatus('Partially success');
                break;
            case 'Failed':
                setOrderColor(COLORS.ERR_RED);
                setOrderIcon('close');
                setOrderStatus('Failed');
                setFailedReason(props.data.failure_reason);
                break;
            default:
                setOrderColor(COLORS.ALERT_ORANGE);
                setOrderIcon('schedule');
                setOrderStatus('Processing');
                break;
        }
    }, [props.data])

    // handling navigation
    const _navigateToDetails = () => {
        navigation.navigate('orderDetail', { order_id: investmentData.order_id });
    }

    // INLINE COMPONENT - card item
    const CardItem = (itemProps) => {
        return (
            <View style={[Styles.rowCenter]}>

                {/* label */}
                <Text style={[Styles.manropeRegular, Styles.colorSecondaryGrey, Styles.fontSize14, Styles.lineHeight20]}>
                    {itemProps.label}:{' '}
                </Text>

                {/* value */}
                <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                    {itemProps.value}
                </Text>
            </View>
        )
    }

    // INLINE COMPONENT - status card
    const StatusCard = (statusProps) => {
        return (
            <View style={[Styles.flexTwo]}>

                {/* label */}
                <Text style={[Styles.manropeRegular, Styles.colorGunSmokeGrey, Styles.fontSize14, Styles.lineHeight20]}>
                    {statusProps.label}:
                </Text>

                {/* status */}
                <View style={[Styles.marginTop8, Styles.rowCenter]}>
                    <Icon name={statusProps.icon}
                        size={CONSTANTS.Width18}
                        color={statusProps.color} />

                    <View style={[Styles.marginLeft4]}>
                        <Text style={[Styles.manropeSemiBold, Styles.fontSize14, Styles.lineHeight20, { color: statusProps.color }]}>
                            {statusProps.status}
                        </Text>
                    </View>
                </View>
            </View>
        )
    }

    return (
        <TouchableOpacity style={[Styles.backgroundColorWhite, Styles.borderRadius10, Styles.padding16, Styles.marginBottom16, Styles.borderWidth1, Styles.borderColorGreyishWhite, Styles.boxShadow]}
            activeOpacity={CONSTANTS.activeOpacity}
            disabled={props.type == 2 || props.isDetails == true}
            onPress={() => _navigateToDetails()}>

            <View style={[Styles.rowSpaceCenter, Styles.marginBottom16]}>
                <View style={[Styles.row]}>

                    {/* goal image */}
                    {
                        props.type == 1 &&
                        <Image source={{ uri: investmentData.icon }}
                            style={[Styles.heightWidth44, Styles.marginRight8]}
                            resizeMode='contain' />
                    }

                    {/* goal or fund name */}
                    <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize16, Styles.lineHeight22, props.type == 1 && Styles.fullWidth70]}
                        numberOfLines={2}>
                        {/* {props.type == 1 && 'Invest for your '} */}
                        {investmentData.name}
                    </Text>
                </View>
                {
                    props.type == 1 && props.isDetails == false &&
                    <Icon name={'chevron-right'}
                        size={CONSTANTS.Width24}
                        color={COLORS.THEME_BLACK} />
                }
            </View>

            <View style={[Styles.marginBottom16, Styles.rowSpaceCenter]}>
                <View style={[Styles.marginRight16]}>
                    <Chip name={investmentData.order_no}
                        type={3}
                        disabled={true} />
                </View>

                {/* date */}
                <View style={[Styles.rowCenter]}>
                    <View style={[Styles.marginRight4]}>
                        <Text style={[Styles.manropeRegular, Styles.colorSecondaryGrey, Styles.fontSize14, Styles.lineHeight20]}>
                            Date:
                        </Text>
                    </View>
                    <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight18]}>
                        {investmentData.order_date}
                    </Text>
                </View>

            </View>

            <View style={[Styles.rowCenter, Styles.marginBottom16, Styles.spaceBetween]}>

                {/* type */}
                <View >
                    <CardItem label={'Type'}
                        value={investmentData.type} />
                </View>

                {/* amount */}
                <View>
                    <CardItem label={'Amount'}
                        value={investmentData.amount_text} />
                </View>
            </View>

            {
                (props.type == 2) && (
                    <View style={[Styles.rowCenter, Styles.marginBottom16, Styles.spaceBetween]}>
                        <View>
                            <CardItem label={'Folio No'}
                                value={investmentData.folio_number != null ? investmentData.folio_number : '-'} />
                        </View>
                    </View>
                )
            }

            {
                props.type == 2 && (
                    <View>
                        <View style={[Styles.rowCenter, Styles.marginBottom16]}>

                            {/* allocation date */}
                            <View style={[investmentData.units_allocated_on == null && Styles.marginRight24]}>
                                <CardItem label={'Allocated on'}
                                    value={investmentData.units_allocated_on != null ? investmentData.units_allocated_on : '-'} />
                            </View>

                            {/* nav value */}
                            <View style={[Styles.paddingLeft16]}>
                                <CardItem label={'NAV'}
                                    value={investmentData.nav != null ? investmentData.nav : '-'} />
                            </View>
                        </View>

                        {/* <View style={[Styles.marginBottom16]}>
                            <CardItem label={'Folio No'}
                                value={investmentData.folio_number != null ? investmentData.folio_number : '-'} />
                        </View> */}
                    </View>
                )
            }

            {
                investmentData.order_status != null && (
                    <View style={[Styles.rowCenter, Styles.backgroundColorGreyWhite, Styles.borderRadius8, Styles.paddingVertical8, Styles.paddingHorizontal16]}>

                        {/* payment status — hidden for withdrawal/redemption orders (no payment leg) */}
                        {
                            investmentData.payment_status != null &&
                            investmentData.type !== 'Withdrawal' && investmentData.type !== 'Redemption' && (
                                <StatusCard label={'Payment Status'}
                                    icon={paymentIcon}
                                    color={paymentColor}
                                    status={paymentStatus} />
                            )
                        }

                        {/* order status */}
                        <StatusCard label={'Order Status'}
                            icon={orderIcon}
                            color={orderColor}
                            status={orderStatus} />
                    </View>
                )
            }

            {/* failed reason if failed */}
            {
                (orderStatus == 'Failed' || paymentStatus == 'Failed') &&
                <View style={[Styles.rowCenter, Styles.backgroundColorVeryLightPink, Styles.padding8, Styles.borderRadius8, Styles.marginTop8]}>
                    <Icon name={'info'}
                        size={CONSTANTS.Width24}
                        color={COLORS.ERR_RED}
                        style={[Styles.marginRight8]} />

                    <Text style={[Styles.manropeSemiBold, Styles.colorErrorRed, Styles.fontSize14, Styles.lineHeight20, Styles.fullWidth90]}>
                        {failedReason}
                    </Text>
                </View>
            }
        </TouchableOpacity>
    )
}