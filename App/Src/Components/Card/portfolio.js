/*
 *   File : portfolio.js
 *   Author URI : https://evoqins.com
 *   Description : portfolio card component
 *   Integrations : null
 *   Version : v1.1
 */

import React, { memo, useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// manual imports
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Chip } from '../Chip';
import { _formatToRupees, _amountFormat } from "../../../Helper/converter";


export default memo(PortfolioCard);
function PortfolioCard(props) {

    // navigation declaration
    const navigation = useNavigation();

    // useState variables
    const [data, setData] = useState(props.data);

    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    // handling investment 
    const _handleInvest = () => {
        if (data.type == 'Goal') {
            navigation.navigate('invest-more-goal', { id: data.goal_id });
        } else {
            let mf_data = {
                id: data.type == 'Basket' ? data.basket_id : data.mf_id,
                flow: data.type == 'Basket' ? 'BASKET' : 'FUND',
                type: 'REINVEST',
                available_investments: {
                    sip_invest: true,
                    lumpsum_invest: true,
                }
            };
            navigation.navigate('direct-investment', { data: mf_data });
        }
    };

    // handling redeem 
    const _handleRedeem = () => {
        navigation.navigate('redeem', {
            id: data.type == 'Fund' ? data.mf_id : data.goal_id,
            type: data.type == 'Fund' ? 'Fund' : 'Goal'
        });
    };

    // handling detail screen navigation
    const _handleDetail = () => {
        if ((data.type == 'Goal' && data.current_amount != 0) || (data.type == 'Basket' && data.current_amount != 0)) {
            navigation.navigate('goalDetail', { id: data.goal_id });
        } else if (data.type == 'Fund' && data.current_amount != 0) {
            navigation.navigate('fundInvestmentDetail', { id: data.mf_id });
        }
    }

    return (
        <View style={[Styles.backgroundColorWhite, Styles.borderRadius16, Styles.padding16, Styles.marginBottom16, Styles.borderWidth1, Styles.borderColorGreyishWhite, Styles.boxShadow]}>
            <TouchableOpacity style={[Styles.marginBottom16]}
                activeOpacity={CONSTANTS.activeOpacity}
                // disabled={data.type == 'Fund'}
                onPress={() => _handleDetail()}>
                <View style={[Styles.row, Styles.width296]}>
                    <Image source={{ uri: data.icon }}
                        style={[Styles.heightWidth44, Styles.marginRight8]}
                        resizeMode='contain' />
                    <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize16, Styles.lineHeight24, Styles.flexOne]}>
                        {data.name}
                    </Text>
                    {
                        data.current_amount != 0 &&
                        <Icon name={'chevron-right'}
                            size={CONSTANTS.Width24}
                            color={COLORS.THEME_BLACK} />
                    }
                </View>
            </TouchableOpacity>

            {/* type */}
            <View style={[Styles.row, Styles.marginBottom16]}>
                <Chip name={data.type}
                    type={2}
                    disabled={true} />
            </View>

            {/* amount details */}
            <View style={[Styles.rowCenter, Styles.marginBottom16]}>
                <View style={[Styles.flexTwo]}>
                    <Text style={[Styles.manropeRegular, Styles.colorSecondaryGrey, Styles.fontSize14, Styles.lineHeight20]}>
                        Curr. amount
                    </Text>
                    <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                        {`₹${_amountFormat(data.current_amount)}`}
                    </Text>
                </View>

                <View style={[Styles.flexTwo]}>
                    <Text style={[Styles.manropeRegular, Styles.colorSecondaryGrey, Styles.fontSize14, Styles.lineHeight20]}>
                        Invt. amount
                    </Text>
                    <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                        {`₹${_amountFormat(data.invested_amount)}`}
                    </Text>
                </View>
            </View>

            {
                // data.type == 'Fund'
                true ?
                    // <View>
                    //     <Text style={[Styles.fontSize14, Styles.manropeRegular, Styles.lineHeight20, Styles.colorSecondaryGrey]}>
                    //         P&L
                    //     </Text>
                    //     <View style={[Styles.row, Styles.paddingBottom16]}>
                    //         <View style={[Styles.paddingRight4]}>
                    //             <Text style={[Styles.manropeBold, Styles.fontSize14, Styles.lineHeight20, [(data.returns_amount >= 0) ? Styles.colorSuccessGreen : Styles.colorRed]]}>
                    //                 {data.returns_amount_text}
                    //             </Text>
                    //         </View>
                    //         <Text style={[Styles.manropeBold, Styles.fontSize12, Styles.lineHeight20, [(data.returns_percentage >= 0) ? Styles.colorSuccessGreen : Styles.colorRed]]}>
                    //             ({data.returns_percentage_text})
                    //         </Text>
                    //     </View>
                    // </View>
                    <View style={[Styles.rowCenter, Styles.marginBottom16]}>
                        <View style={[Styles.flexTwo]}>
                            <Text style={[Styles.fontSize14, Styles.manropeRegular, Styles.lineHeight20, Styles.colorSecondaryGrey]}>
                                P&L
                            </Text>
                            <Text style={[Styles.manropeBold, Styles.fontSize14, Styles.lineHeight20, [(data.returns_amount == 0) ? Styles.colorBlackTheme : (data.returns_amount >= 0) ? Styles.colorSuccessGreen : Styles.colorRed]]}>
                                {data.returns_amount_text}
                            </Text>
                        </View>

                        <View style={[Styles.flexTwo]}>
                            <Text style={[Styles.manropeRegular, Styles.colorSecondaryGrey, Styles.fontSize14, Styles.lineHeight20]}>
                                P&L %
                            </Text>
                            <Text style={[Styles.manropeBold, Styles.fontSize12, Styles.lineHeight20, [(data.returns_percentage == 0) ? Styles.colorBlackTheme : (data.returns_percentage >= 0) ? Styles.colorSuccessGreen : Styles.colorRed]]}>
                                {data.returns_percentage_text}
                            </Text>
                        </View>
                    </View>
                    :
                    null
            }

            {/* buttons */}
            <View style={[Styles.rowCenter]}>
                <TouchableOpacity style={[Styles.flexTwo, Styles.borderColorButton, Styles.borderWidth1, Styles.borderRadius10, Styles.marginRight16, Styles.paddingVertical8, data.current_amount <= 0 && Styles.opacity50]}
                    activeOpacity={CONSTANTS.activeOpacity}
                    // disabled= {true}
                    onPress={() => _handleRedeem()}
                // disabled={data.current_amount <= 0}
                >
                    <Text style={[Styles.manropeBold, Styles.colorButton, Styles.fontSize16, Styles.lineHeight24, Styles.textAlignCenter]}>
                        Redeem
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity style={[Styles.flexTwo, Styles.borderRadius10, Styles.paddingVertical8, Styles.backgroundColorPrimary]}
                    activeOpacity={CONSTANTS.activeOpacity}
                    // disabled= {true}
                    onPress={() => _handleInvest()}>
                    <Text style={[Styles.manropeBold, Styles.colorWhite, Styles.fontSize16, Styles.lineHeight24, Styles.textAlignCenter]}>
                        Invest more
                    </Text>
                </TouchableOpacity>
            </View>
        </View >
    )
}