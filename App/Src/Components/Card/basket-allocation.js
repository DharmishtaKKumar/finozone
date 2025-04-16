/* 
    File: basket-allocation.js
    Description: basket allocation card
    Author URI : https://evoqins.com
    Integration: Nil
    Version: V1.1
*/

import React, { memo, useState, useEffect, Fragment } from 'react';
import { View, Text } from 'react-native';

// manual imports
import { Styles } from '../../../Theme';

export default memo(BasketAllocationCard);
function BasketAllocationCard(props) {

    // useState variable
    const [chartDetails, setChartDetails] = useState(props?.data || []);

    useEffect(() => {
        setChartDetails(props?.data);
    }, [props?.data]);

    return (
        <Fragment>
            <View style={[Styles.overFlow]}>
                <View style={[Styles.row, Styles.backgroundColorRed, Styles.height40, Styles.borderRadius12, Styles.overFlow, Styles.marginTop4]}>
                
                    {chartDetails.map((item, index) => {

                        return (
                            <View
                                key={index} // ✅ unique key
                                style={{ width: `${item?.percentage}%`, backgroundColor: item?.color, height: '100%' }}
                            />
                        );
                    })}

                </View>

                <View style={[Styles.flexOne, Styles.row, Styles.marginTop8]}>
                    {chartDetails.map((item, index) => {
                        return (
                            <View style={[Styles.row, Styles.alignItemsCenter]}
                                key={index}>
                                <View style={[Styles.heightWidth12, Styles.borderRadius12, Styles.marginRight8, { backgroundColor: item?.color }]}>
                                </View>
                                <View style={[]}>
                                    <Text style={[Styles.manropeRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorSecondaryGrey, Styles.marginRight16]}>
                                        {item?.asset_class}{' '}<Text style={[Styles.manropeSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlackTheme, Styles.marginRight16]}>
                                            {item?.percentage}%
                                        </Text>
                                    </Text>
                                </View>
                            </View>
                        )
                    })}

                </View>
            </View>
        </Fragment>

    )
}