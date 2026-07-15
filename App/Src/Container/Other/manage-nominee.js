/*
 *   File : manage-nominee.js
 *   Author URI : https://evoqins.com
 *   Description :  nominee detail screen
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  KeyboardAvoidingView,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import {useNavigation} from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import {useIsFocused} from '@react-navigation/native';

// manual imports
import {COLORS, CONSTANTS, Styles} from '../../../Theme';
import {LineButton, PrimaryButton} from '../../Components/Button';
import {ListEmptyComponent} from '../../Components/ListEmptyComponent';
import {_getAge} from '../../../Helper/converter';
import NomineeDetail from '../../Components/Card/nominee';
import {_getProfile, _sendAuthenticationOtp} from '../../../Helper';
import {Service} from '../../../Service';
import {VerifyOtpModal} from '../../Components/Modal';
import {Store} from '../../../Store';
import RadioGroup from '../../Components/FormElement/radio-group';

// Same Yes/No options the onboarding nominee step uses.
const YES_NO_DATA = [
  {id: 1, display_name: 'Yes'},
  {id: 2, display_name: 'No'},
];

const EMPTY_NOMINEE = {
  allocation: null,
  dob: null,
  guardian_name: null,
  guardian_relationship_id: null,
  guardian_document_id: null,
  guardian_document_name: null,
  guardian_phone: null,
  guardian_email_id: null,
  guardian_country_id: null,
  guardian_addressline1: null,
  guardian_state_id: null,
  guardian_state_name: null,
  guardian_city_id: null,
  guardian_city_name: null,
  guardian_pincode: null,
  name: null,
  nominee_id: null,
  relation_id: null,
  document_id: null,
  document_name: null,
  phone_number: null,
  email_id: null,
  country_id: null,
  address_line1: null,
  state_id: null,
  state_name: null,
  city_id: null,
  city_name: null,
  nominee_pincode: null,
  is_minor: false,
  is_valid: null,
};

export default function ManageNominee(props) {
  // reference declaration
  const scrollRef = useRef(null);
  const nomineeRef = useRef([]);
  // Set true only when a nominee is added, so the next content-size change
  // scrolls to the new card — without yanking scroll on every layout change.
  const shouldScrollToEnd = useRef(false);

  // navigation declaration
  const navigation = useNavigation();

  const SIGNUP_PROGRESS_DATA = Store.getState().Reducer.SIGNUP_PROGRESS;

  // useState variables
  const [apiLoading, setApiLoading] = useState(false);
  const [nomineeData, setNomineeData] = useState([]);
  const [allocationsMismatching, setAllocationsMismatching] = useState(false);
  const [nomineeErrors, setNomineeErrors] = useState([]);
  const [nomineeActiveSections, setNomineeActiveSections] = useState([0]);
  const [otpModalVisible, setOtpModalVisible] = useState(false);
  const [timer, setTimer] = useState(30);
  const [modalLoader, setModalLoader] = useState(false);
  const [updateNominee, setUpdateNominee] = useState([]);
  const [generalData, setGeneralData] = useState(
    Store.getState().Reducer.GENERAL_DATA,
  );
  const [countryData, setCountryData] = useState([]);
  const [stateData, setStateData] = useState([]);
  const [statementSelectedId, setStatementSelectedId] = useState(
    Store.getState().Reducer.GENERAL_DATA.nominee_visibility_status[0].id,
  );
  const [statementSelectedError, setStatementSelectedError] = useState('');

  // Opt-in toggle — same control as the onboarding nominee step. Default "Yes"
  // when the user already has nominees, "No" otherwise.
  const _initialNominees = props?.route?.params?.data || [];
  const [optInId, setOptInId] = useState(
    Array.isArray(_initialNominees) && _initialNominees.length > 0 ? 1 : 2,
  );

  useEffect(() => {
    let data = props.route.params.data.map(item => {
      return {
        ...item,
        is_minor: item.guardian_name == null ? false : true,
      };
    });
    setNomineeData(data);
  }, [props.route.params.data]);

  useEffect(() => {
    _getCountries();
  }, []);

  //handling the statusbar
  function FocusAwareStatusBar(props) {
    const isFocused = useIsFocused();

    return isFocused ? <StatusBar {...props} /> : null;
  }

  // handling nominees
  function _addNewNominee() {
    let nominee_length = nomineeRef.current.length;
    setNomineeActiveSections([nominee_length]); // opening the new nominee and closing the remaining
    shouldScrollToEnd.current = true; // scroll to reveal the new card

    let temp_array = [...nomineeRef.current];
    temp_array.push(EMPTY_NOMINEE);
    setNomineeData([...temp_array]);
    nomineeRef.current = [...temp_array];
  }

  // handling nominee accordian sections
  const _handleNomineeActiveSections = index => {
    let temp_array = [...nomineeActiveSections];
    let active_index = temp_array.findIndex(item => item == index);
    if (active_index == -1) {
      setNomineeActiveSections([index]);
    } else {
      setNomineeActiveSections([]);
    }
  };

  // handle nominee list on save data
  const _onHandleDataCallback = (data, index) => {
    let update_nominee = data;
    setUpdateNominee([update_nominee]);
    let temp_data = nomineeRef.current;
    temp_data[index] = data;
    nomineeRef.current = [...temp_data];
  };

  // handle delete nominee
  function _handleDeleteNominee(slected_nominee_index) {
    let temp_array = [...nomineeData];
    let index = temp_array.findIndex(
      (item, index) => index == slected_nominee_index,
    );
    if (index != -1) {
      temp_array.splice(index, 1);
      setNomineeData([...temp_array]);
      nomineeRef.current = [...temp_array];
    }
  }

  //handling save button
  async function _handleSaveButton() {
    let local_nominees = [...nomineeRef.current];
    console.log('local_nominees:---->', local_nominees);

    // Opted in but no nominee added — the validation loop below would no-op and
    // the submit gate (allocation === 100) would never pass, leaving Save dead
    // with no feedback. Guard with an explicit toast instead.
    if (optInId === 1 && local_nominees.length === 0) {
      Toast.show({
        type: 'failure',
        text1: "Please add at least one nominee or select 'No' to opt out.",
      });
      return;
    }

    setNomineeErrors([]);
    let nominee_validation = [];
    let nominee_errors = {};

    for (let i = 0; i < local_nominees.length; i++) {
      let phone_regex = /^[6-9]\d{9}$/gi;
      const email_regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/;
      const pincode_regex = /^[1-9][0-9]{5}$/;
      nominee_errors = {};
      if (local_nominees[i]['name'].length == 0) {
        nominee_errors = {name: 'Name is required'};
      } else if (
        /^(?! )[A-Za-z\s]+$/.test(local_nominees[i]['name']) == false
      ) {
        nominee_errors = {name: 'Enter a valid name'};
      } else if (
        local_nominees[i]['relationId'] == null ||
        local_nominees[i]['relationId'] == undefined
      ) {
        nominee_errors = {relationId: 'Relation is required'};
      } else if (local_nominees[i]['allocation'].length == 0) {
        nominee_errors = {allocation: 'Allocation is required'};
      } else if (/[^0-9]/g.test(local_nominees[i]['allocation'])) {
        nominee_errors = {allocation: 'Allocation must be number'};
      } else if (
        local_nominees[i]['dateofbirth'] == null ||
        local_nominees[i]['dateofbirth'].length == 0
      ) {
        console.log('dateofbirth ==== local ');

        nominee_errors = {dateofbirth: 'Date of birth is required'};
      } else if (local_nominees[i]['isMinor'] == true) {
        if (local_nominees[i]['guardianname'].length == 0) {
          nominee_errors = {guardianname: 'Guardian name is required'};
        } else if (
          /^(?! )[A-Za-z\s]+$/.test(local_nominees[i]['guardianname']) == false
        ) {
          nominee_errors = {guardianname: 'Enter a valid guardian name'};
        } else if (local_nominees[i]['guardianrelationid'] == null) {
          nominee_errors = {guardianrelationid: 'Relation is required'};
        } else if (
          local_nominees[i]['guardiandocumentid'] == null ||
          local_nominees[i]['guardiandocumentid'].length == 0
        ) {
          nominee_errors = {guardiandocumentid: 'Document id required'};
        } else if (
          local_nominees[i].guardiandocumentid != null &&
          local_nominees[i]['guardiandocumentname'].length == 0
        ) {
          nominee_errors = {
            guardiandocumentname: 'Please enter a document number',
          };
        } else if (
          local_nominees[i].guardiandocumentid == 97 &&
          local_nominees[i]['guardiandocumentname'].length != 4
        ) {
          nominee_errors = {
            guardiandocumentname: 'Please enter last 4 digit number',
          };
        } else if (
          local_nominees[i]?.guardian_contact_detail.guardianphone.length == 0
        ) {
          nominee_errors = {guardianphone: 'Please enter your phone number'};
        } else if (
          local_nominees[i]?.guardian_contact_detail.guardianphone.length != 10
        ) {
          nominee_errors = {guardianphone: 'Please enter a valid phone number'};
        } else if (
          !phone_regex.test(
            local_nominees[i]?.guardian_contact_detail.guardianphone,
          )
        ) {
          nominee_errors = {guardianphone: 'Given phone number is invalid'};
        } else if (
          local_nominees[i].guardian_contact_detail.guardianemail == null ||
          local_nominees[i].guardian_contact_detail.guardianemail.length == 0
        ) {
          nominee_errors = {guardianemail: 'Please enter your Email Id'};
        } else if (
          !email_regex.test(
            local_nominees[i].guardian_contact_detail.guardianemail,
          )
        ) {
          nominee_errors = {guardianemail: 'Please enter a valid email id'};
        } else if (
          local_nominees[i]?.guardian_address.guardiancountryid == null ||
          local_nominees[i]?.guardian_address.guardiancountryid.length == 0
        ) {
          nominee_errors = {guardiancountryid: 'Country is required'};
        } else if (
          local_nominees[i]?.guardian_address?.guardianaddressline == null ||
          local_nominees[i]?.guardian_address?.guardianaddressline.length == 0
        ) {
          nominee_errors = {guardianaddressline: 'Please enter the address'};
        } else if (
          local_nominees[i]?.guardian_address.guardiancountryid == 12 &&
          (local_nominees[i]?.guardian_address.guardianstateid == null ||
            local_nominees[i]?.guardian_address.guardianstateid.length == 0)
        ) {
          nominee_errors = {guardianstateid: 'State is required'};
        } else if (
          local_nominees[i]?.guardian_address.guardiancountryid !== 12 &&
          (local_nominees[i]?.guardian_address.graudianstatename == null ||
            local_nominees[i]?.guardian_address.graudianstatename?.length == 0)
        ) {
          nominee_errors = {graudianstatename: 'State is required'};
        } else if (
          local_nominees[i]?.guardian_address.guardiancountryid == 12 &&
          (local_nominees[i]?.guardian_address.guardiancityid == null ||
            local_nominees[i]?.guardian_address.guardiancityid.length == 0)
        ) {
          nominee_errors = {guardiancityid: 'City is required'};
        } else if (
          local_nominees[i]?.guardian_address.guardiancityname.length == 0 ||
          local_nominees[i]?.guardian_address.guardiancityname == null
        ) {
          nominee_errors = {guardiancityname: 'City is required'};
        } else if (
          local_nominees[i]?.guardian_address?.guardianpincode.length == 0 
        ) {
          nominee_errors = {guardianpincode: 'Please enter your pincode'};
        } else if (
          !pincode_regex.test(
            local_nominees[i]?.guardian_address?.guardianpincode,
          ) && local_nominees[i]?.guardian_address.guardiancountryid == 12
        ) {
          nominee_errors = {guardianpincode: 'Please enter a valid pincode'};
        }
      } else {
        if (local_nominees[i]['documentid'] == null) {
          nominee_errors = {documentid: 'Document is required'};
          // Keyboard.dismiss();
        } else if (
          local_nominees[i].documentid != null &&
          local_nominees[i]['documentname'].length == 0
        ) {
          console.log('documentid::', local_nominees[i]['documentname']);

          nominee_errors = {documentname: 'Please enter a document number'};
        } else if (
          local_nominees[i].documentid == 97 &&
          local_nominees[i]['documentname'].length != 4
        ) {
          nominee_errors = {
            documentname: 'Please enter last 4 digit number',
          };
        } else if (local_nominees[i]?.contact_detail.phonenumber.length == 0) {
          nominee_errors = {phonenumber: 'Please enter your phone number'};
        } else if (local_nominees[i]?.contact_detail.phonenumber.length != 10) {
          nominee_errors = {phonenumber: 'Please enter a valid phone number'};
        } else if (
          !phone_regex.test(local_nominees[i]?.contact_detail.phonenumber)
        ) {
          nominee_errors = {phonenumber: 'Given phone number is invalid'};
        } else if (local_nominees[i]?.contact_detail.emailid.length == 0) {
          nominee_errors = {emailid: 'Please enter your Email Id'};
        } else if (
          !email_regex.test(local_nominees[i]?.contact_detail.emailid)
        ) {
          nominee_errors = {emailid: 'Please enter a valid email id'};
        } else if (local_nominees[i]?.nominee_address?.countryid == null) {
          console.log('sdnckdn country');

          nominee_errors = {countryid: 'Country is required'};
          // Keyboard.dismiss();
        } else if (
          local_nominees[i]?.nominee_address?.addressline == null ||
          local_nominees[i]?.nominee_address?.addressline.length == 0
        ) {
          console.log(
            'address:: ',
            local_nominees[i]?.nominee_address?.addressline,
          );

          nominee_errors = {addressline: 'Please enter the address'};
        } else if (
          (local_nominees[i]?.nominee_address?.stateid == null ||
            local_nominees[i]?.nominee_address?.stateid.length == 0) &&
          local_nominees[i]?.nominee_address?.countryid == 12
        ) {
          nominee_errors = {stateid: 'State is required'};
          // Keyboard.dismiss();
        } else if (
          local_nominees[i]?.nominee_address?.statename == '' ||
          local_nominees[i]?.nominee_address?.statename.length == 0
        ) {
          nominee_errors = {statename: 'State is required'};
          // Keyboard.dismiss();
        } else if (
          local_nominees[i]?.nominee_address?.countryid == 12 &&
          (local_nominees[i]?.nominee_address?.cityid == null ||
            local_nominees[i]?.nominee_address?.cityid.length == 0)
        ) {
          nominee_errors = {cityid: 'City is required'};
          // Keyboard.dismiss();
        } else if (
          local_nominees[i]?.nominee_address?.cityname == '' ||
          local_nominees[i]?.nominee_address?.cityname.length == 0
        ) {
          nominee_errors = {cityname: 'City is required'};
          // Keyboard.dismiss();
        } else if (
          local_nominees[i]?.nominee_address?.nomineepincode.length == 0
        ) {
          nominee_errors = {nomineepincode: 'Please enter your pincode'};
        } else if (
          !pincode_regex.test(
            local_nominees[i]?.nominee_address?.nomineepincode,
          ) && local_nominees[i]?.nominee_address?.countryid == 12
        ) {
          nominee_errors = {nomineepincode: 'Please enter a valid pincode'};
        }
      }

      nominee_validation.push(nominee_errors);
      setNomineeErrors(nominee_validation);
      if (Object.keys(nominee_errors).length > 0) {
        setNomineeActiveSections([i]); // opening the card which has error
        break;
      }
    }

    // checking for allocations mismatching, allocations must be 100% validation
    if (Object.keys(nominee_errors).length == 0) {
      let allocations = local_nominees.map(item => item.allocation);
      var allocation_percentage;
      if (allocations.length > 0) {
        allocation_percentage = allocations.reduce(
          (a, b) => Number(a) + Number(b),
        );
        if (Number(allocation_percentage) != 100) {
          setAllocationsMismatching(true);
        }
      }
    }

    let has_errors = nominee_validation.map(item => Object.keys(item).length);
    let non_zero_index = has_errors.findIndex(item => item != 0);

    if (non_zero_index === -1 && Number(allocation_percentage) === 100) {
      let actual_data = props.route.params.data;
      // const compareData = (actual_data, updateNominee) => {
      //     console.log('90909');

      //     for (let i = 0; i < actual_data.length; i++) {
      //         for (let key in actual_data[i]) {
      //             console.log('sdcnjksdnc');
      //             if (String(actual_data[i][key]) !== String(updateNominee[i][key])) {
      //                 console.log('false:::');

      //                 return false;
      //             }
      //         }
      //     }
      //     return true;
      // }
      // if (compareData(actual_data, updateNominee)) {
      //     console.log('actual_data', actual_data);
      //     console.log('updateNominee:', updateNominee);

      //     // navigation.goBack();
      // } else {
      //     console.log('89');

      //     setOtpModalVisible(true);
      //     // _getNomineeOtp();
      // }

      const compareData = (actual_data, updateNominee) => {
        console.log('🔍 Starting comparison...');
        console.log('📦 Actual data:', JSON.stringify(actual_data, null, 2));
        console.log('📝 Update data:', JSON.stringify(updateNominee, null, 2));
        // If actual is empty but update has nominees
        if (actual_data?.length === 0 && updateNominee?.length > 0) {
          console.log('❗ Actual data is empty, but updateNominee has entries');
          return true;
        }

        // If lengths differ
        if (actual_data?.length !== updateNominee?.length) {
          console.log('❗ Length mismatch');
          return true;
        }

        // Deep strict comparison
        for (let i = 0; i < actual_data.length; i++) {
          const original = actual_data[i];
          const updated = updateNominee[i];

          const allKeys = new Set([
            ...Object.keys(original),
            ...Object.keys(updated),
          ]);

          for (let key of allKeys) {
            const val1 = original[key];
            const val2 = updated[key];

            // Compare strictly as strings (including null vs '' differences)
            if (String(val1) !== String(val2)) {
              console.log(`❗ Mismatch found at nominee[${i}].${key}`);
              console.log(`  🔸 actual: '${val1}'`);
              console.log(`  🔸 updated: '${val2}'`);
              return true;
            }
          }
        }
        console.log('✅ No differences found.');
        return false; // No mismatch found
      };

      if (compareData(actual_data, updateNominee)) {
        console.log('✅ Changes found - triggering OTP modal');
        // _updateNominee();
        setOtpModalVisible(true);
        // _getNomineeOtp();
      } else {
        console.log('✅ No changes found - going back');
        navigation.goBack();
      }
    }
  }

  // handling cancel button
  function _handleCancelButton() {
    navigation.goBack();
  }

  //Function to handle the otp modal
  const _handleCloseOtpModal = status => {
    setOtpModalVisible(status);
  };

  //handle the radio button
  const _handleRadioButton = id => {
    setStatementSelectedId(id);
  };

  // API - api to get the countries list
  const _getCountries = async () => {
    let isGet = true;
    let api = 'general/countries';
    let params = null;

    try {
      var response = await Service(isGet, api, params);
      //   console.log(api + ' response |', JSON.stringify(response));
      if (response.status_code == 200) {
        let data = response.data.countries;
        setCountryData(data);
      } else {
        Toast.show({type: 'failure', text1: response.message});
      }
      _getStates();
    } catch (error) {
      console.log(api + ' error |', error);
    }
  };

  // API - api to get the states list
  const _getStates = async () => {
    let api = 'general/states';
    let isGet = true;
    let params = null;

    try {
      // setScreenLoader(true);
      var response = await Service(isGet, api, params);
      // console.log(api + ' response |', response);
      if (response.status_code == 200) {
        let data = response.data;
        let states_data = data.map(({name, ...rest}) => ({
          display_name: name,
          ...rest,
        }));
        setStateData(states_data);
      } else {
        Toast.show({type: 'failure', text1: response.message});
      }
      // setScreenLoader(false);
    } catch (error) {
      console.log(api + ' error |', error);
      // setScreenLoader(false);
    }
  };

  // API - update bank details
  async function _updateNominee(otp) {
    setModalLoader(true);
    let api = 'profile/v2/upsert-nominee';
    let get = false;
    // Opt-out (No) wins regardless of any nominees still in local state.
    const optedIn = optInId === 1 && nomineeData.length > 0;
    let params = {
      is_nominee_available: optedIn,
      nominee_visibility_status: optedIn ? statementSelectedId : null,
      otp: otp,
      nominee: [],
    };

    let nominees = nomineeRef.current.map(item => {
      console.log('nominees; item --->', item);
      console.log('guardian_relationship_id:', item.guardian_relationship_id);

      return {
        name: item.name,
        nominee_id: item.nominee_id,
        relation_id: item.relationId,
        dob: item.dateofbirth,
        allocation: Number(item.allocation),
        guardian_name: item?.guardianname || null,
        guardian_relationship_id: item?.guardianrelationid
          ? item.guardianrelationid
          : null,
        guardian_pan: item?.guardian_pan ? item.guardian_pan : null,
        identity_proof_type: item?.documentid ? item?.documentid : null,
        identity_proof_number: item.documentname ? item.documentname : null,
        contact_detail: item.contact_detail?.phonenumber?.trim()
          ? {
              phone_number: item.contact_detail.phonenumber,
              country_code: '+91',
              email: item.contact_detail.emailid,
            }
          : null,
        nominee_address: item.nominee_address?.countryid
          ? {
              country_id: item.nominee_address.countryid || null,
              address_line1: item.nominee_address.addressline || null,
              state_id: item.nominee_address.stateid || null,
              state_name: item.nominee_address.statename || null,
              city_id: item.nominee_address.cityid || null,
              city: item.nominee_address.cityname || null,
              pincode: item.nominee_address.nomineepincode || null,
            }
          : null,
        guardian_id_proof_type: item?.guardiandocumentid || null,
        guardian_id_proof_number: item?.guardiandocumentname || null,
        guardian_address: item.guardian_address?.guardiancountryid
          ? {
              country_id: item.guardian_address.guardiancountryid || null,
              address_line1: item.guardian_address.guardianaddressline || null,
              state_id: item.guardian_address.guardianstateid || null,
              state_name: item.guardian_address.graudianstatename || null,
              city_id: item.guardian_address.guardiancityid || null,
              city: item.guardian_address.guardiancityname || null,
              pincode: item.guardian_address.guardianpincode || null,
            }
          : null,
        guardian_contact_detail: item.guardian_contact_detail?.phone?.trim()
          ? {
              phone_number: item.guardian_contact_detail.guardianphone,
              country_code: '+91',
              email: item.guardian_contact_detail.guardianemail,
            }
          : null,
      };
    });
    params.nominee = nominees;

    try {
      setApiLoading(true);
      let response = await Service(get, api, JSON.stringify(params));
      console.log(
        api,
        'response updatenominee....',
        JSON.stringify(response),
        JSON.stringify(params),
      );
      if (response.status_code == 200) {
        console.log(
          ' response.data.confirmation_link,:',
          response.data.confirmation_link,
        );

        Toast.show({type: 'success', text1: response.message});
        if (response.data?.confirmation_link) {
          navigation.navigate('webview', {
            url: response.data.confirmation_link,
            title: 'Nominee',
            type: 7,
          });
        } else {
          // No confirmation link (e.g. opt-out, or no change needing e-sign) —
          // nothing to show in a webview. Refresh profile and go back instead
          // of pushing a WebView with an undefined uri (crashes RNCWebView).
          await _getProfile();
          navigation.goBack();
        }
        setModalLoader(false);
        setOtpModalVisible(false);
      } else {
        setOtpModalVisible(false);
        Toast.show({type: 'failure', text1: response.message});
        setModalLoader(false);
      }
      setApiLoading(false);
    } catch (err) {
      // console.log('err', err);
      setApiLoading(false);
      setModalLoader(false);
    }
  }

  return (
    <SafeAreaView
      style={[
        Styles.flexOne,
        Styles.justifyFlexEnd,
        {backgroundColor: 'transparent'},
      ]}
      edges= {['top']}>
      {/* status bar */}
      {/* <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.MODAL} /> */}
      <FocusAwareStatusBar
        barStyle={'dark-content'}
        backgroundColor={COLORS.MODAL}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 20 : 20}
        enabled={true}
        style={[Styles.flexGrowOne]}>
        <View
          style={[
            Styles.backgroundColorWhite,
            Styles.borderTopRightRadius16,
            Styles.flexGrowOne,
            Styles.paddingBottom16,
            Styles.borderTopLeftRadius16,
            Styles.paddingHorizontal16,
            Styles.marginTop62,
          ]}>
          {/* nav bar of the screen */}
          <View
            style={[
              Styles.row,
              Styles.spaceBetween,
              Styles.paddingTop16,
              Styles.marginBottom16,
            ]}>
            <Text
              style={[
                Styles.fontSize18,
                Styles.lineHeight23,
                Styles.manropeSemiBold,
                Styles.colorBlackTheme,
              ]}>
              Nominee details
            </Text>

            {
              // 'Add new' button — only when opted in and there's room for more
              optInId === 1 && nomineeData.length < 3 && (
                <TouchableOpacity
                  activeOpacity={CONSTANTS.activeOpacity}
                  disabled={apiLoading}
                  onPress={() => _addNewNominee()}>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.manropeBold,
                      Styles.colorPrimary,
                    ]}>
                    +Add new
                  </Text>
                </TouchableOpacity>
              )
            }
          </View>

          <ScrollView
            style={[Styles.flexOne]}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode={'never'}
            ref={scrollRef}
            onContentSizeChange={() => {
              // Only scroll after adding a nominee — not on every layout change.
              if (shouldScrollToEnd.current && nomineeErrors.length == 0) {
                scrollRef.current?.scrollToEnd();
                shouldScrollToEnd.current = false;
              }
            }}>
            {/* Opt-in toggle — mirrors the onboarding nominee step. Toggling to
                No clears the form locally and saves is_nominee_available=false. */}
            <RadioGroup
              data={YES_NO_DATA}
              isMandatory={true}
              label={'Do you want to opt-in nominee?'}
              selectedId={optInId}
              onChange={id => setOptInId(id)}
            />

            {optInId === 2 && (
              <View style={[Styles.paddingVertical16]}>
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.manropeRegular,
                    Styles.colorSecondaryGrey,
                    Styles.lineHeight20,
                  ]}>
                  You've chosen to skip nominees. Tap "Save" below to confirm. You
                  can opt back in any time by selecting "Yes" and adding nominee
                  details.
                </Text>
              </View>
            )}

            {/* nominee details — hidden when opted out */}
            <View
              style={[
                Styles.paddingBottom16,
                {display: optInId === 1 ? 'flex' : 'none'},
              ]}>
              {nomineeData.map((item, index) => {
                return (
                  <NomineeDetail
                    index={index}
                    key={index}
                    data={item}
                    error={nomineeErrors}
                    general_data={generalData}
                    country_data={countryData}
                    state_data={stateData}
                    user_address={Store.getState().Reducer.USER_DATA?.address?.permanent_address}
                    isAllocationMismatched={allocationsMismatching}
                    isActive={nomineeActiveSections.includes(index)}
                    handleNomineeActiveSections={_handleNomineeActiveSections}
                    dataCallback={_onHandleDataCallback}
                    onDeleteNominee={_handleDeleteNominee}
                    handleAllocationMismatch={() =>
                      setAllocationsMismatching(false)
                    }
                  />
                );
              })}
            </View>
            {/* Empty state + visibility — only relevant when opted in. When
                opted out, visibility is saved as null, so both are hidden to
                keep the opt-out screen clean and the layout deterministic. */}
            {optInId === 1 && nomineeData.length === 0 && (
              <View style={[Styles.alignItemsCenter, Styles.paddingTop32]}>
                <View style={[Styles.center]}>
                  <ListEmptyComponent
                    image={require('../../../Assets/images/empty.png')}
                    text="No nominee details"
                    disableFlexOne={true}
                  />
                </View>
              </View>
            )}
            <View style={[Styles.marginBottom18]} />
            <View>
              <RadioGroup
                data={
                  Store.getState().Reducer.GENERAL_DATA
                    .nominee_visibility_status
                }
                label={'Nominee visibility on account statement*'}
                selectedId={statementSelectedId}
                error={statementSelectedError}
                onChange={_handleRadioButton}
              />
            </View>
          </ScrollView>

          {/* cancel and save button */}
          <View
            style={[
              Styles.row,
              Styles.paddingTop16,
              Styles.backgroundColorWhite,
              Styles.spaceBetween,
              Styles.justifyFlexEnd,
            ]}>
            <View style={[Styles.flexTwo, Styles.marginRight16]}>
              <LineButton
                label={'Cancel'}
                color={COLORS.ERR_RED}
                onPress={_handleCancelButton}
              />
            </View>
            <View style={[Styles.flexTwo]}>
              <PrimaryButton
                type={2}
                label="Save"
                loading={apiLoading}
                onPress={_handleSaveButton}
              />
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
      {otpModalVisible == true && (
        <VerifyOtpModal
          show={otpModalVisible}
          apiLoader={modalLoader}
          type={'Nominee'}
          onClose={() => _handleCloseOtpModal(false)}
          // onResendOtp={() => _handleResendOTP()}
          onSubmit={_updateNominee}
        />
      )}

    </SafeAreaView>
  );
}
