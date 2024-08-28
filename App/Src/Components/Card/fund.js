/*
 *   File : fund.js
 *   Author URI : https://evoqins.com
 *   Description : fund card component
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef, memo } from 'react';
import { View, Text, TouchableOpacity, Image, Dimensions } from 'react-native';
import { useNavigation } from "@react-navigation/native";

//manual imports 
import { Styles, CONSTANTS } from '../../../Theme';
import { Chip } from '../Chip';

function LazyImage({ source, style }) {
    const [isVisible, setIsVisible] = useState(false);
    const imageRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (imageRef.current) {
                const imagePosition = getImagePosition();
                const viewportHeight = Dimensions.get('window').height;
                const imageIsVisible =
                    imagePosition.top < viewportHeight && imagePosition.bottom > 0;
                setIsVisible(imageIsVisible);
            }
        };

        const getImagePosition = () => {
            if (imageRef.current) {
                imageRef.current.measureInWindow((x, y, width, height) => {
                    return { top: y, bottom: y + height };
                });
            }
        };

        // handleScroll(); // Check initial visibility

        // // Attach scroll event listener
        //   const scrollListener = ScrollView.addEventListener('scroll', handleScroll);

        //   return () => {
        //     // Clean up scroll event listener
        //     scrollListener.remove();
        //   };
    }, []);


    if (!isVisible) {
        const { width, height } = Dimensions.get('window');
        return <View style={[style, { width, height }]} />;
    }

    return <Image ref={imageRef} source={source} style={style} />;
};

export default memo(FundCard);
function FundCard(props) {

    // useStates variables
    const [data, setData] = useState(props.fund);

    // navigation declarations
    const navigation = useNavigation();

    useEffect(() => {
        setData(props.fund);
    }, [props.fund]);

    //navigation to fundDetails screen
    const _handleFund = () => {
        navigation.navigate('fundDetail', { can_invest: true, mf_id: data.mf_id });
    }


    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            style={[Styles.fullWidth, Styles.backgroundColorWhite, Styles.borderRadius13, Styles.padding16, Styles.row, Styles.alignItemsCenter, Styles.marginBottom8, Styles.borderWidth1, Styles.borderColorGreyishWhite, Styles.boxShadow]}
            onPress={() => _handleFund()}>

            <View style={[Styles.heightWidth69, Styles.center, Styles.padding7]}>
                <Image source={{ uri: data.image }}
                    // defaultSource={{ uri: data.image }}
                    style={[Styles.heightWidth40, Styles.borderRadius8]}
                    resizeMode='contain' />
            </View>
            <View style={[Styles.marginLeft8, Styles.flexOne]}>
                <View style={[Styles.row, Styles.marginBottom4]}>
                    <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}
                        numberOfLines={2}>
                        {data.scheme_name}
                    </Text>
                </View>
                <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                        <Text style={[Styles.manropeSemiBold, Styles.fontSize12, Styles.lineHeight20, Number(data.returns.returns_percentage) >= 0 ? Styles.colorSuccessGreen : Styles.colorRed]}>
                            {data.returns.returns_percentage_text}
                        </Text>
                        <View style={[Styles.row, Styles.marginLeft8]}>
                            <Text style={[Styles.manropeRegular, Styles.colorBlackTheme, Styles.fontSize12, Styles.lineHeight20]}>
                                {data.returns.tenure_text}
                            </Text>
                        </View>
                    </View>

                    <View style={[Styles.marginLeft4]}>
                        <Chip name={data.scheme_category}
                            type={1}
                            disabled={true} />
                    </View>
                </View>
            </View>
        </TouchableOpacity >
    );
};