/* 
    File : digilocker-status.js
 *  Description : Status modal fro Digilocker
 *  Author URI : https://evoqins.com
 *  Integrations : NA
 *  Version : v1.1
*/

import React, { memo, useState } from "react";
import { View, Text, Modal, Image  } from "react-native";
import { useNavigation,StackActions } from "@react-navigation/native";

import { Styles } from "../../../Theme";
import { PrimaryButton } from "../Button";

export default memo(DigiLockerStatusModal);
function DigiLockerStatusModal(props) {

    const navigation = useNavigation();

    //useState variable
    const [visible, setVisible] = useState(props.visible);
    const [status, setStatus] = useState(props.status);
    const [message, setMessage] = useState(props.message);
   
    //handle close modal
    const _handlePrimaryButton = () => {
        if (status == true) {
            const popAction = StackActions.pop(1); 
            navigation.dispatch(popAction); // clear digilocker page
            props.onCancel(true); // close modal
            navigation.replace('addressDetail');
            
        } else {
            props.onCancel(false); // close modal and go back
        }
    };

    
    return (
        <Modal animationType="fade"
            transparent
            statusBarTranslucent
            visible= {visible}>

            <View style={[Styles.flexOne, Styles.center, Styles.backgroundColorModal]}>
                <View style={[Styles.borderRadius25, Styles.backgroundColorWhite, Styles.paddingVertical16,]}>
    
                    <View style={[Styles.paddingHorizontal16, Styles.paddingBottom16]}>

                        {/* status image */}
                        <View style={[Styles.center]}>

                        
                            <Image source= {(status == true)? 
                                require('../../../Assets/images/success-image.png') : require('../../../Assets/images/kyc-failed.png')}
                                style={[Styles.heightWidth116]}
                                resizeMode="contain" />
                        </View>

                        {/* title */}
                        <View style={[Styles.center, Styles.marginTop8]}>
                            <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.manropeSemiBold, Styles.colorBlackOvile]}>
                                {(status == true)? 'Aadhaar fetched successfully' : 'Unable to fetch Aadhaar'}
                            </Text>
                        </View>

                        {/* description */}
                        <View style={[Styles.center, Styles.marginTop8]}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight20, Styles.manropeMedium, Styles.colorOuterSpace, Styles.textAlignCenter]}>
                                {(status == true)? 'Congratulations! Your Aadhaar has been successfully fetched.': message}
                            </Text>
                        </View>
                    </View>
                    
                    {/* buttons */}
                    <View style={[]}>
                        <View style={[Styles.alignSelfCenter]}>
                            <PrimaryButton label={(status == true) ? "Continue" : "Go back"}
                                type={1}
                                onPress={_handlePrimaryButton} />
                        </View>

                    </View>

                </View>
            </View>
        </Modal>
    )
}