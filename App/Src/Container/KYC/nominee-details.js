/*
 *   File : bank-detail.js
 *   Author URI : https://evoqins.com
 *   Description : bank and nominees details screen
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, {useEffect, useState, useRef} from 'react';
import { useSelector } from 'react-redux';
import { _generalData } from '../../../Helper/api';
import {
  View,
  Text,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  StatusBar,
  TouchableOpacity,
  TextInput,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import {useNavigation} from '@react-navigation/native';
import Toast from 'react-native-toast-message';

// manual imports
import {COLORS, CONSTANTS, Styles} from '../../../Theme';
import {PrimaryButton} from '../../Components/Button';
import {
  CustomTextInput,
  DropdownList,
  FileInput,
  RadioGroup,
} from '../../Components/FormElement';
import {CustomNavBar} from '../../Components/Header';
import {KYCStepsCard, NomineeDetailCard} from '../../Components/Card';
import {Store} from '../../../Store';
import {Service} from '../../../Service';
import {_getSignupProgress} from '../../../Helper';

import {KYCStatusModal} from '../../Components/Modal';

// const STEPS = [1, 2, 3, 4, 5];  // if user is non- KYC complaint then steps will be 5 or else 3

const YES_NO_DATA = [
  {
    id: 1,
    display_name: 'Yes',
  },
  {
    id: 2,
    display_name: 'No',
  },
];

const EMPTY_NOMINEE = [
  {
    allocation: null,
    dob: null,
    guardian_name: null,
    guardian_relationship_id: null,
    is_valid: null,
    guardian_document_id: null,
    guardian_document_name: null,

    name: null,
    nominee_id: null,
    relation_id: null,
    document_id: null,
    document_name: null,

    is_minor: false,
    is_valid: null,
    guardian_address: {
      guardian_country_id: null,
      guardian_addressline1: null,
      guardian_state_id: null,
      guardian_state_name: null,
      guardian_city_id: null,
      guardian_city_name: null,
      guardian_pincode: null,
    },
    nominee_address: {
      country_id: null,
      address_line1: null,
      state_id: null,
      state_name: null,
      city_id: null,
      city_name: null,
      nominee_pincode: null,
    },
    contact_detail: {
      phone_number: null,
      country_code: null,
      email_id: null,
    },
    guardian_contact_detail: {
      guardian_phone: null,
      country_code: null,
      guardian_email_id: null,
    },
  },
];

export default function NomineeDetailKyc() {
  // reference declaration
  const nomineeRef = useRef([]);

  // navigation declaration
  const navigation = useNavigation();

  // useStates declaration
  const [apiLoading, setApiLoading] = useState(false);
  const [isKycCompleted, setIsKycCompleted] = useState(false);
  const [kycModalVisible, setKycModalVisible] = useState(false);
  const [optInId, setOptInId] = useState(YES_NO_DATA[0].id);
  const [optInIdError, setOptInIdError] = useState('');
  const [nomineeData, setNomineeData] = useState(EMPTY_NOMINEE);
  const [allocationsMismatching, setAllocationsMismatching] = useState(false);

  const [statementSelectedId, setStatementSelectedId] = useState(YES_NO_DATA[0].id);
  const [statementSelectedError, setStatementSelectedError] = useState('');

  // Read GENERAL_DATA live from Redux instead of caching a snapshot
  // at mount. The old useState(Store.getState()...) pattern broke when
  // the cached data was missing entries (e.g. Mother relation absent
  // from kyc_relationship for users who never re-logged after the row
  // was added to DB). useSelector keeps the dropdowns in sync, and the
  // useEffect below refreshes the cache when entries look incomplete.
  const generalData = useSelector(s => s.Reducer.GENERAL_DATA) || {};
  useEffect(() => {
    const hasMother = (generalData.kyc_relationship || []).some(
      r => (r.name || '').toUpperCase() === 'MOTHER',
    );
    if (!Object.keys(generalData).length || !hasMother) {
      _generalData().catch(() => {});
    }
  }, []);
  const [countryData, setCountryData] = useState([]);
  const [stateData, setStateData] = useState([]);

  const [nomineeErrors, setNomineeErrors] = useState([]);
  console.log('generalData______::', JSON.stringify(generalData));
  

  useEffect(() => {
    const subscribe = navigation.addListener('focus', async () => {
      _updateDetails();
      await _getSignupProgress();
    });
    return subscribe;
  }, [navigation]);

  useEffect(() => {
    setOptInIdError('');
  }, [optInId]);

  useEffect(() => {
    _getCountries();
  }, []);

  // updating signup progress details
  const _updateDetails = () => {
    let data = Store.getState().Reducer.SIGNUP_PROGRESS;
    if (data['status'] != 'PERSONAL_DETAIL_ADDED') {
      if (data.nominee.length != 0) {
        setOptInId(1);
        let nominees = data.nominee.map(
          ({
            relation_id: relationId,
            dob: dateofbirth,
            guardian_name: guardianName,
            guardian_relationship_id: guardianRelationId,
            guardian_pan: panNumber,
            // is_minor: isMinor,

            ...rest
          }) => ({
            relationId,
            dateofbirth,
            guardianName,
            guardianRelationId,
            panNumber,
            // isMinor,
            ...rest,
          }),
        );
        console.log('nomineess:::===>', nominees);

        setNomineeData(nominees);
      } else {
        setOptInId(2);
      }
    }
    setIsKycCompleted(data?.is_kyc_compliant ?? false);
  };

  // handling account type dropdown data
  const _handleAccountType = (id, status) => {
    if (status == true) {
      setAccountTypeId(id);
      setAccountTypeError('');
    }
  };

  //handle the radio button
  const _handleRadioButton = id => {
    setStatementSelectedId(id);
  };

  // bank details validations
  const _nomineeValidation = () => {
    if (optInId.length == 0) {
      setOptInIdError('Please select the nominee option');
      return false;
    }
    if (optInId == 1) {
      if (nomineeData.length == 0) {
        setOptInIdError('Please add nominees');
        return false;
      }
    }
    return true;
  };

  // handling nominee option selection
  const _handleOptNomineeSelection = id => {
    setOptInId(id);
    if (id == 2) {
      let prev_data = [...nomineeData];
      setNomineeData(prev_data);
    }
  };

  // handling nominee adding
  const _addNominee = () => {
    let prev_data = [...nomineeData];
    prev_data.push(EMPTY_NOMINEE);
    setNomineeData(prev_data);
    setOptInIdError('');
  };

  // handling nominee removing
  const _handleNomineeDelete = id => {
    let prev_data = [...nomineeData];
    let delete_index = prev_data.findIndex((item, index) => index == id);
    if (delete_index != -1) {
      prev_data.splice(delete_index, 1);
      setNomineeData([...prev_data]);
      nomineeRef.current = [...prev_data];
    }
  };

  // handle nominee list on save data
  const _onHandleDataCallback = (data, index) => {
    let temp_data = nomineeRef.current;
    temp_data[index] = data;
    nomineeRef.current = [...temp_data];
  };

  // handling primary button and nominee validations
  const _handlePrimaryButton = () => {
    let is_nominee_valid = _nomineeValidation();
    if (is_nominee_valid == false) {
      return;
    }

    if (optInId == 2) {
      _proceedToApi(); // if nominee option is 'NO', then directly calling api
      return;
    }

    let local_nominees = [...nomineeRef.current];
    console.log('local_nominees:', local_nominees);

    setNomineeErrors([]);
    let nominee_validation = [];
    let nominee_errors = {};
    for (let i = 0; i < local_nominees.length; i++) {
      const pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}/;
      const phone_regex = /^[6-9]\d{9}$/gi;
      const email_regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/;
      const pincode_regex = /^[1-9][0-9]{5}$/;
      nominee_errors = {};
      if (local_nominees[i]['name'].length == 0) {
        nominee_errors = {name: 'Name is required'};
      } else if (/^[a-zA-Z ]+$/.test(local_nominees[i]['name']) == false) {
        nominee_errors = {name: 'Enter a valid name'};
      } else if (local_nominees[i]['relationId'] == null) {
        nominee_errors = {relationId: 'Relation is required'};
        Keyboard.dismiss();
      } else if (local_nominees[i]['allocation'].length == 0) {
        nominee_errors = {allocation: 'Allocation is required'};
      } else if (/[^0-9]/g.test(local_nominees[i]['allocation'])) {
        nominee_errors = {allocation: 'Allocation must be number'};
      } else if (
        local_nominees[i]['dateofbirth'] == null ||
        local_nominees[i]['dateofbirth'].length == 0
      ) {
        nominee_errors = {dateofbirth: 'Date of birth is required'};
        Keyboard.dismiss();
      } else if (local_nominees[i]['isMinor'] == true) {
        if (local_nominees[i]['guardianname'].length == 0) {
          nominee_errors = {guardianname: 'Guardian name is required'};
        } else if (
          /^[a-zA-Z ]+$/.test(local_nominees[i]['guardianname']) == false
        ) {
          nominee_errors = {guardianname: 'Enter a valid guardian name'};
        } else if (local_nominees[i]['guardianrelationid'] == null) {
          nominee_errors = {guardianrelationid: 'Relation is required'};
          Keyboard.dismiss();
        } else if (local_nominees[i]['guardiandocumentid'] == null) {
          nominee_errors = {guardiandocumentid: 'Document is required'};
          Keyboard.dismiss();
        } else if (local_nominees[i]['guardiandocumentname'].length == 0) {
          nominee_errors = {
            guardiandocumentname: 'Please enter a document number',
          };
          local_nominees[i].guardiandocumentid;
        } else if (
          local_nominees[i].guardiandocumentid == 97 &&
          local_nominees[i]['guardiandocumentname'].length != 4
        ) {
          nominee_errors = {
            guardiandocumentname: 'Please enter last 4 digit number',
          };
        } else if (
          local_nominees[i].guardian_contact_detail.guardianphone == null
        ) {
          nominee_errors = {guardianphone: 'Please enter your phone number'};
        } else if (
          local_nominees[i].guardian_contact_detail.guardianphone.length != 10
        ) {
          nominee_errors = {guardianphone: 'Please enter a valid phone number'};
        } else if (
          !phone_regex.test(
            local_nominees[i].guardian_contact_detail.guardianphone,
          )
        ) {
          nominee_errors = {guardianphone: 'Given phone number is invalid'};
        } else if (
          local_nominees[i].guardian_contact_detail.guardianemailid == null
        ) {
          nominee_errors = {guardianemailid: 'Please enter your Email Id'};
        } else if (
          !email_regex.test(
            local_nominees[i].guardian_contact_detail.guardianemailid,
          )
        ) {
          nominee_errors = {guardianemailid: 'Please enter a valid email id'};
        } else if (
          local_nominees[i].guardian_address.guardiancountryid == null
        ) {
          nominee_errors = {guardiancountryid: 'Country is required'};
          Keyboard.dismiss();
        } else if (
          local_nominees[i].guardian_address.guardianaddressline.length == 0
        ) {
          nominee_errors = {guardianaddressline: 'Please enter the address'};
        } else if (
          (local_nominees[i].guardian_address.guardianstateid == null ||
            local_nominees[i].guardian_address.graudianstatename.length == 0) &&
          local_nominees[i].guardian_address.guardiancountryid == 12
        ) {
          nominee_errors = {guardianstateid: 'State is required'};
          Keyboard.dismiss();
        } else if (
          (local_nominees[i].guardian_address.graudianstatename == null ||
            local_nominees[i].guardian_address.graudianstatename.length == 0) &&
          local_nominees[i].guardian_address.guardiancountryid != 12
        ) {
          nominee_errors = {graudianstatename: 'State is required'};
          Keyboard.dismiss();
        } else if (
          (local_nominees[i].guardian_address.guardiancityid == null ||
            local_nominees[i].guardian_address.guardiancityid.length == 0) &&
          local_nominees[i].guardian_address.guardiancountryid == 12
        ) {
          console.log('09');
          nominee_errors = {guardiancityid: 'City is required'};
          Keyboard.dismiss();
        } else if (
          (local_nominees[i].guardian_address.guardiancityname.length == 0 ||
            local_nominees[i].guardian_address.guardiancityname == null) &&
          local_nominees[i].guardian_address.guardiancountryid != 12
        ) {
          nominee_errors = {guardiancityname: 'City is required'};
          Keyboard.dismiss();
        } else if (
          local_nominees[i].guardian_address.guardianpincode.length == 0
        ) {
          nominee_errors = {guardianpincode: 'Please enter your pincode'};
        } else if (
          !pincode_regex.test(
            local_nominees[i].guardian_address.guardianpincode,
          )&&local_nominees[i].guardian_address.guardiancountryid ==12
        ) {
          nominee_errors = {guardianpincode: 'Please enter a valid pincode'};
        }
      } else {
        if (local_nominees[i]['documentid'] == null) {
          nominee_errors = {documentid: 'Document is required'};
          Keyboard.dismiss();
        } else if (local_nominees[i]['documentname'].length == 0) {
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
        } else if (local_nominees[i].nominee_address.countryid == null) {
          nominee_errors = {countryid: 'Country is required'};
          Keyboard.dismiss();
        } else if (local_nominees[i].nominee_address.addressline.length == 0) {
          nominee_errors = {addressline: 'Please enter the address'};
        } else if (
          local_nominees[i].nominee_address.countryid == 12 &&
          local_nominees[i].nominee_address.stateid == null
        ) {
          nominee_errors = {stateid: 'State is required'};
          Keyboard.dismiss();
        } else if (
          local_nominees[i].nominee_address.countryid != 12 &&
          (local_nominees[i].nominee_address.statename == '' ||
            local_nominees[i].nominee_address.statename.length == 0)
        ) {
          nominee_errors = {statename: 'State is required'};
          Keyboard.dismiss();
        } else if (
          local_nominees[i].nominee_address.countryid == 12 &&
          (local_nominees[i].nominee_address.cityid == null ||
            local_nominees[i].nominee_address.cityid == '')
        ) {
          nominee_errors = {cityid: 'City is required'};
          Keyboard.dismiss();
        } else if (
          local_nominees[i].nominee_address.countryid != 12 &&
          (local_nominees[i].nominee_address.cityname == '' ||
            local_nominees[i].nominee_address.cityname.length == 0)
        ) {
          nominee_errors = {cityname: 'City is required'};
          Keyboard.dismiss();
        } else if (
          local_nominees[i].nominee_address.nomineepincode.length == 0
        ) {
          nominee_errors = {nomineepincode: 'Please enter your pincode'};
        } else if (
          !pincode_regex.test(local_nominees[i].nominee_address.nomineepincode) &&local_nominees[i].nominee_address.countryid == 12
        ) {
          nominee_errors = {nomineepincode: 'Please enter a valid pincode'};
        }
      }
      nominee_validation.push(nominee_errors);
      setNomineeErrors(nominee_validation);
      if (Object.keys(nominee_errors).length > 0) {
        break;
      }
    }

    // checking for allocations mismatching, allocations must be 100% validation
    if (Object.keys(nominee_errors).length == 0) {
      let allocations = local_nominees.map(item => item.allocation);
      var allocations_percentage;
      if (allocations.length > 0) {
        allocations_percentage = allocations.reduce(
          (a, b) => Number(a) + Number(b),
        );
        if (Number(allocations_percentage) != 100) {
          setAllocationsMismatching(true);
        }
      }
    }

    let has_errors = nominee_validation.map(item => Object.keys(item).length);
    let non_zero_index = has_errors.findIndex(item => item != 0);
    if (non_zero_index == -1 && Number(allocations_percentage) == 100) {
      _proceedToApi();
    }
  };

  // handling kyc modal
  const _handleSubmit = () => {
    setKycModalVisible(false);
    navigation.popToTop();
    navigation.navigate('home');
  };

  // API - api to get the countries list
  const _getCountries = async () => {
    let isGet = true;
    let api = 'general/countries';
    let params = null;

    try {
      var response = await Service(isGet, api, params);
      // console.log(api + ' response |', JSON.stringify(response));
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

  // API - api to save the data
  const _proceedToApi = async () => {
    // let api = 'kyc/save-nominee';
    let api = 'kyc/v2/save-nominee';
    let isGet = false;
    let params = {
      skip_nominee: optInId == 2 ? true : false,
      nominee_visibility_status: statementSelectedId,
      nominee: [],
    };
    if (optInId == 1) {
      let nominees = nomineeRef.current.map(item => {
        console.log('item:::===>', item);

        return {
          name: item.name,
          relation_id: item.relationId,
          dob: item.dateofbirth,
          allocation: Number(item.allocation),
          identity_proof_type: item.documentid,
          identity_proof_number: item.documentname,
          guardian_pan: null,
          is_minor: item?.isMinor,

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

          guardian_name: item.guardianname || null,
          guardian_relationship_id: item?.guardianrelationid || null,
          guardian_id_proof_type: item?.guardiandocumentid || null,
          guardian_id_proof_number: item?.guardiandocumentname || null,

          guardian_contact_detail:
            item.guardian_contact_detail?.guardianphone?.trim()
              ? {
                  phone_number: item.guardian_contact_detail.guardianphone,
                  country_code: '+91',
                  email: item.guardian_contact_detail.guardianemailid,
                }
              : null,

          guardian_address: item.guardian_address?.guardiancountryid
            ? {
                country_id: item.guardian_address.guardiancountryid || null,
                address_line1:
                  item.guardian_address.guardianaddressline || null,
                state_id: item.guardian_address.guardianstateid || null,
                state_name: item.guardian_address.graudianstatename || null,
                city_id: item.guardian_address.guardiancityid || null,
                city: item.guardian_address.guardiancityname || null,
                pincode: item.guardian_address.guardianpincode || null,
              }
            : null,
        };
      });
      params.nominee = nominees;
    }

    try {
      Keyboard.dismiss();
      setApiLoading(true);
      var response = await Service(isGet, api, params);
      console.log(
        api,
        'response___save_NOMINEEE_!!!!',
        JSON.stringify(response), '++++++++', 
        JSON.stringify(params),
      );
      if (response.status_code == 200) {
        await _getSignupProgress();
        if (isKycCompleted) {
            setKycModalVisible(true);
        } else {
            navigation.navigate('documents');
        }
      } else {
        Toast.show({type: 'failure', text1: response.message});
      }
      setApiLoading(false);
    } catch (error) {
      // console.log(api + ' error |', error);
      setApiLoading(false);
    }
  };

  return (
    <SafeAreaView
      style={[Styles.flexOne, Styles.backgroundColorWhite]}
      edges= {CONSTANTS.edges}>
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.WHITE} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 20 : 20}
        enabled={true}
        style={[Styles.flexOne]}>
        {/* navigation bar */}
        <View style={[Styles.paddingHorizontal16]}>
          <CustomNavBar
            navigationEnabled={true}
            title={'Account setup'}
            rightIcon={null}
          />
        </View>

        <ScrollView
          style={[Styles.flexOne]}
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            Styles.flexGrowOne,
            Styles.paddingHorizontal16,
          ]}
          overScrollMode={'never'}>
          {/* progress indicator */}
          <KYCStepsCard step={4} isKycCompleted={isKycCompleted} />

          <Text
            style={[
              Styles.manropeSemiBold,
              Styles.colorBlackTheme,
              Styles.fontSize16,
              Styles.lineHeight24,
            ]}>
            Nominee details
          </Text>

          {/* Opt-in nominee */}
          <RadioGroup
            data={YES_NO_DATA}
            isMandatory={true}
            label={'Do you want to opt-in nominee?'}
            selectedId={optInId}
            error={optInIdError}
            onChange={_handleOptNomineeSelection}
          />

          {/* nominees details */}
          {optInId == 1 &&
            nomineeData.map((item, index) => {
              return (
                <View key={index} style={[Styles.marginBottom24]}>
                  <NomineeDetailCard
                    data={item}
                    index={index}
                    general_data={generalData}
                    dataCallback={_onHandleDataCallback}
                    onDelete={_handleNomineeDelete}
                    error={nomineeErrors}
                    country_data={countryData}
                    state_data={stateData}
                    isAllocationMismatched={allocationsMismatching}
                    handleAllocationMismatch={() =>
                      setAllocationsMismatching(false)
                    }
                  />
                </View>
              );
            })}

          {/* add nominee button */}
          {nomineeData.length < 3 && optInId == 1 && (
            <TouchableOpacity
              activeOpacity={CONSTANTS.activeOpacity}
              disabled={nomineeData.length == 3}
              onPress={() => _addNominee()}>
              <Text
                style={[
                  Styles.manropeBold,
                  Styles.colorPrimary,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.textAlignCenter,
                ]}>
                +Add another nominee
              </Text>
            </TouchableOpacity>
          )}

          <View>
            <RadioGroup
              data={
                YES_NO_DATA
              }
              label={'Nominee visibility on account statement*'}
              selectedId={statementSelectedId}
              error={statementSelectedError}
              onChange={_handleRadioButton}
            />
          </View>

          {/* fixed height to avoid button from blocking */}
          <View style={[Styles.marginBottom16]} />
        </ScrollView>

        {/* primary button */}
        <View style={[Styles.padding16]}>
          {/* <PrimaryButton label={isKycCompleted == true ? 'Create investment account' : 'Continue'} */}
          <PrimaryButton
            label={'Continue'}
            type={2}
            loading={apiLoading}
            onPress={_handlePrimaryButton}
          />
        </View>
      </KeyboardAvoidingView>

      {/* modal for kyc status */}
      {kycModalVisible == true && (
        <KYCStatusModal
          show={kycModalVisible}
          type={2}
          onClose={_handleSubmit}
          onSubmit={_handleSubmit}
        />
      )}

    </SafeAreaView>
  );
}
