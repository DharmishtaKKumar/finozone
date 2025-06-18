/*
 *   File : kyc-failed.js
 *   Author URI : https://evoqins.com
 *   Description : kyc failed card component
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState, useEffect, memo } from 'react';
import { View, Text, TouchableOpacity, FlatList, Image } from 'react-native';
import { useNavigation } from "@react-navigation/native";
//manual imports 
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Store } from '../../../Store';

export default memo(KycFailed);
function KycFailed(props) {

    // navigation declaration
    const navigation = useNavigation()

    let SIGNUP_PROGRESS_DATA = Store.getState().Reducer.SIGNUP_PROGRESS;

    const [viewMore, setViewMore] = useState(false);
    const [errors, setErrors] = useState(props.errors);
    useEffect(() => {
        viewMore == false ? setErrors(errors) : setErrors(errors.slice(0, 2));
    }, [viewMore])
    // console.log('errors:', errors);

    // handling primary button
    const _kycFailed = () => {
        console.log('SIGNUP_PROGRESS_DATA:::', SIGNUP_PROGRESS_DATA);
        // if (SIGNUP_PROGRESS_DATA.status == 'NOMINEE_ADDED') {
        //     navigation.navigate('documents');
        // } else {
        //     navigation.navigate('personalDetail');
        // }
        navigation.navigate('personalDetail');
    }

    return (
        <View style={[Styles.backgroundColorWhite, Styles.borderRadius16]}>
            <Image source={require("../../../Assets/images/kyc-failed-bubble.png")}
                style={[Styles.Width84, Styles.height80, Styles.alignSelfFlexEnd, Styles.position, Styles.borderTopRightRadius16]} />
            <View style={[Styles.paddingTop16, Styles.row, Styles.paddingLeft16]}>
                <Image source={require("../../../Assets/images/kyc-failed.png")}
                    style={[Styles.Width35, Styles.height34, Styles.paddingTop4]}
                    resizeMode='contain' />
                <View style={[Styles.Width230, Styles.paddingLeft8]}>
                    <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.manropeSemiBold, Styles.colorRaisinBlack]}>
                        Your request for KYC verification was rejected
                    </Text>
                </View>

            </View>
            {
                (errors.length != 0) &&
                <View style={[Styles.paddingTop14, Styles.paddingHorizontal16, Styles.paddingBottom20]}>
                    <View style={[Styles.backgroundColorCream, Styles.borderRadius8,]}>
                        <View style={[Styles.row, Styles.padding8]}>
                            <Icon name='note'
                                size={CONSTANTS.Width24}
                                color={COLORS.ERR_RED}
                                style={[Styles.paddingRight8]}
                            />
                            <Text style={[Styles.fontSize14, Styles.lineHeight20, Styles.manropeSemiBold, Styles.colorErrorRed]}>
                                Reasons for rejection
                            </Text>
                        </View>


                        <View>
                            <FlatList data={errors}
                                keyExtractor={(item, i) => `key-${i}`}
                                renderItem={({ item, index }) => {
                                    return (
                                        <View>
                                            <View style={[Styles.column, Styles.paddingLeft10]}>
                                                <View style={[Styles.row]}>
                                                    <Text style={[Styles.fontSize12, Styles.manropeRegular, Styles.lineHeight20, Styles.colorRaisinBlack, Styles.paddingRight4]}>{index + 1}.</Text>
                                                    <Text style={[Styles.fontSize12, Styles.manropeRegular, Styles.lineHeight20, Styles.colorRaisinBlack]}>{item}</Text>
                                                </View>
                                            </View>
                                        </View>
                                    )
                                }}
                                ListFooterComponent={() => {
                                    return (
                                        <View>
                                            {
                                                errors.length > 1 ?
                                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                        style={[Styles.alignItemsCenter]}
                                                        onPress={() => setViewMore(!viewMore)}>
                                                        <View style={[Styles.paddingTop12, Styles.paddingBottom16]}>
                                                            <View style={[Styles.row]}>
                                                                <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.manropeSemiBold, Styles.colorRaisinBlack, Styles.textAlignCenter, Styles.paddingRight16]}>
                                                                    {viewMore ? 'View more' : 'View less'}
                                                                </Text>
                                                                <View activeOpacity={CONSTANTS.activeOpacity}

                                                                    style={[Styles.center]}>
                                                                    <Icon name='down'
                                                                        size={CONSTANTS.Width24}
                                                                        color={COLORS.RAISIN_BLACK}
                                                                        style={[Styles.alignItemsCenter, Styles.position, viewMore ? null : Styles.transForm180]} />
                                                                </View>
                                                            </View>
                                                        </View>
                                                    </TouchableOpacity>
                                                    :
                                                    <View style={[Styles.paddingBottom16]}>
                                                    </View>
                                            }
                                        </View>
                                    )
                                }}
                            />

                        </View>
                    </View>
                </View>
            }

            <TouchableOpacity style={[Styles.backgroundColorPrimary, Styles.paddingHorizontal32, Styles.paddingVertical16, Styles.marginTop16, Styles.alignSelfCenter, Styles.borderRadius16]}
                activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => _kycFailed()}>
                <Text style={[Styles.fontSize16, Styles.manropeBold, Styles.lineHeight24, Styles.colorWhite]}>
                    Finish set-up
                </Text>
            </TouchableOpacity>
        </View>
    );
};