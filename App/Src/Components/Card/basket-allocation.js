/* 
    File: basket-allocation.js
    Description: basket allocation card
    Author URI : https://evoqins.com
    Integration: Nil
    Version: V1.1
*/

import React, { memo, useState, useEffect, Fragment } from 'react';
import { View, Text } from 'react-native';

// manual import
import { Styles } from '../../../Theme';


let DATA = [
    {
        id: 0,
        title: 'Equity',
        color: '#3377FE',
        allocation: '60%'
    },
    {
        id: 1,
        title: 'Debt',
        colour: '#5FF69C',
        allocation: '16%'
    },
    {
        id: 2,
        title: 'Other',
        colour: '#807FFF',
        allocation: '24%'
    }
];

export default memo(BasketAllocationCard);
function BasketAllocationCard(props) {

    //useState variable
    const [chartDetails, setChartDetails] = useState(DATA);

    return (
        <Fragment>
            <View style={[Styles.overFlow]}>
                <View style={[Styles.row, Styles.backgroundColorRed, Styles.height40, Styles.borderRadius12, Styles.overFlow, Styles.marginTop4]}>
                
                    {chartDetails.map((item) => {
                        const width = item.allocation;
                        const color = item.colour ?? item.color;

                        return (
                            <View
                                key={item.id} // ✅ unique key
                                style={{ width: width, backgroundColor: color, height: '100%' }}
                            />
                        );
                    })}

                </View>

                <View style={[Styles.flexOne, Styles.row, Styles.marginTop8]}>
                    {chartDetails.map((item, index) => {
                        return (
                            <View style={[Styles.row, Styles.alignItemsCenter]}>
                                <View style={[Styles.heightWidth12, Styles.borderRadius12, Styles.marginRight8, { backgroundColor: item.colour }]}>
                                </View>
                                <View style={[]}>
                                    <Text style={[Styles.manropeRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorSecondaryGrey, Styles.marginRight16]}>
                                        {item.title}{' '}<Text style={[Styles.manropeSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlackTheme, Styles.marginRight16]}>
                                            {item.allocation}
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