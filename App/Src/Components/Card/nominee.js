
/*
 *   File : nominee.js
 *   Author URI : https://evoqins.com
 *   Description :  nominee component
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState, useRef, useEffect, Fragment } from "react";
import { View, Text, TouchableOpacity } from "react-native";

// manual imports
import { _getAge } from "../../../Helper/converter";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomTextInput, PhoneTextInput } from "../FormElement";
import { DropdownList } from "../FormElement";
import { CustomDatePicker } from "../FormElement";
import { Store } from "../../../Store";
import CountriesDropdown from "../FormElement/countries-dropdown";
import { Service } from "../../../Service";
import Toast from "react-native-toast-message";

export default function NomineeDetail(props) {

    // reference declarations
    const nameRef = useRef();
    const allocationRef = useRef();
    const dateofbirthRef = useRef();
    const relationRef = useRef();
    const guardianNameRef = useRef();
    const panRef = useRef();
    const guardianDocumentNameRef = useRef();
    const guardianPhoneRef = useRef();
    const guardianEmailRef = useRef();
    const guardianAddressline1Ref = useRef();
    const guardianStateRef = useRef();
    const guardianCityRef = useRef();
    const guardianPincodeRef = useRef();
    const documentNameRef = useRef();
    const addressline1Ref = useRef();
    const stateRef = useRef();
    const cityRef = useRef();
    const pincodeRef = useRef();
    const phoneRef = useRef();
    const emailRef = useRef();

    // useState variables
    const [calendarVisible, setCalendarVisible] = useState(false);
    const [relationData, setRelationData] = useState(Store.getState().Reducer.GENERAL_DATA.kyc_relationship);
    const [minorRelationData, setMinorRelationData] = useState(Store.getState().Reducer.GENERAL_DATA.nominee_minor_relation);
    const [maxDate, setMaxDate] = useState('');
    const [nomineeId, setNomineeId] = useState(null);
    const [name, setName] = useState('');
    const [nameError, setNameError] = useState('');
    const [relationId, setRelationId] = useState('');
    const [relationIdError, setRelationIdError] = useState('');
    const [relationIdName, setRelationIdName] = useState('');
    const [allocation, setAllocation] = useState('');
    const [allocationError, setAllocationError] = useState('');
    const [dateofbirth, setDateofbirth] = useState('');
    const [dateofbirthError, setDateofBirthError] = useState('');
    const [isMinor, setIsMinor] = useState(false);
    const [guardianName, setGuardianName] = useState('');
    const [guardianNameError, setGuardianNameError] = useState('');
    const [guardianRelationId, setGuardianRelationId] = useState('');
    const [guardianRelationIdError, setGuardianRelationIdError] = useState('');
    const [guardianRelationIdName, setGuardianRelationIdName] = useState('');
    const [allocationMismatch, setAllocationMismatch] = useState(props.isAllocationMismatched);
    const [nomineeErrors, setNomineeErrors] = useState([]);
    const [panNumber, setPanNumber] = useState('');
    const [panNumberError, setPanNumberError] = useState('');
    const [guardianDocumentId, setGuardianDocumentId] = useState(null);
        const [selectedGuardianDocumentName, setSelectedGuardianDocumentName] = useState('');
    const [guardianDocumentIdError, setGuardianDocumentIdError] = useState('');
    const [guardianDocumentName, setGuardianDocumentName] = useState('');
    const [guardianDocumentNameError, setGuardianDocumentNameError] = useState('');
    const [documentId, setDocumentId] = useState(null);
    const [documentIdError, setDocumentIdError] = useState('');
    const [documentName, setDocumentName] = useState('');
    const [documentNameError, setDocumentNameError] = useState('');
    const [phone, setPhone] = useState('');
    const [phoneError, setPhoneError] = useState('');
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');
    const [guardianPhone, setGuardianPhone] = useState('');
    const [guardianPhoneError, setGuardianPhoneError] = useState('');
    const [guardianEmail, setGuardianEmail] = useState('');
    const [guardianEmailError, setGuardianEmailError] = useState('');
    const [countryId, setCountryId] = useState(null);     // assigned india as default, 12 is india id hardcoded in the backend
    const [countryIdError, setCountryIdError] = useState('');
    const [addressline1, setAddressline1] = useState('');
    const [addressline1Error, setAddressline1Error] = useState('');
    const [stateId, setStateId] = useState(null);     // assigned india as default, 12 is india id hardcoded in the backend
    const [stateName, setStateName] = useState('');
    const [stateNameError, setStateNameError] = useState('');
    const [stateIdError, setStateIdError] = useState('');
        const [cityData, setCityData] = useState([]);
    const [cityId, setCityId] = useState(null);     // assigned india as default, 12 is india id hardcoded in the backend
    const [cityName, setCityName] = useState('');
    const [cityNameError, setCityNameError] = useState('');
    const [cityIdError, setCityIdError] = useState('');
    const [pincode, setPincode] = useState('');
    const [pincodeError, setPincodeError] = useState('');
    const [sameAsCustomer, setSameAsCustomer] = useState(false); // "Same as customer address" prefill toggle
    const [guardianCountryId, setGuardianCountryId] = useState('');     // assigned india as default, 12 is india id hardcoded in the backend
    const [guardianCountryIdName, setGuardianCountryIdName] = useState('');
    const [guardianCountryIdError, setGuardianCountryIdError] = useState('');
    const [guardianAddressline1, setGuardianAddressline1] = useState('');
    const [guardianAddressline1Error, setGuardianAddressline1Error] = useState('');
    const [guardianStateId, setGuardianStateId] = useState(null);     // assigned india as default, 12 is india id hardcoded in the backend
    const [guardianStateIdError, setGuardianStateIdError] = useState('');
    const [guardianStateName, setGuardianStateName] = useState('');
    const [guardianStateNameError, setGuardianStateNameError] = useState('');
    const [guardianCityId, setGuardianCityId] = useState(null);     // assigned india as default, 12 is india id hardcoded in the backend
    const [guardianCityIdError, setGuardianCityIdError] = useState('');
    const [guardianCityName, setGuardianCityName] = useState('');
    const [guardianCityNameError, setGuardianCityNameError] = useState('');
    const [guardianPincode, setGuardianPincode] = useState('');
    const [guardianPincodeError, setGuardianPincodeError] = useState('');

    //initial callback 
    useEffect(() => {
        let data = props.data;
        console.log('data ::::----', data);
        
     setNomineeId(data.nominee_id);
        setName(data.name != null ? data.name : '');
        setRelationId(data.relation_id && data.relation_id);
        setRelationIdName(data.relation_name ? data.relation_name : '');
        setAllocation(data.allocation != null ? `${data.allocation}` : '');
        setDateofbirth(data.dob != null ? data.dob : '');
        setIsMinor(data.is_minor);
        setGuardianName(data.guardian_name != null ? data.guardian_name : '');
        setGuardianRelationId(data.guardian_relationship_id && data.guardian_relationship_id);
        // setGuardianRelationIdName(data.guardian_relationship_name ? data.guardian_relationship_name : '');
        // setPanNumber(data.guardian_pan != null ? data.guardian_pan : '');
        setGuardianDocumentId(data?.guardian_proof_type ? data.guardian_proof_type : null);
        setSelectedGuardianDocumentName(data.guardian_id_proof_number ? data.guardian_id_proof_number : null);
        setDocumentId(data.identity_proof_type ? data.identity_proof_type : null);
        setDocumentName(data.id_proof_number ? data.id_proof_number : null);
        setPhone(data?.contact_detail?.mobile ? data.contact_detail.mobile : '');
        setGuardianPhone(data?.guardian_contact_details?.mobile ? data?.guardian_contact_details?.mobile : '');
        setEmail(data?.contact_detail?.email ? data?.contact_detail.email : '');
        setGuardianEmail(data?.guardian_contact_details?.email ? data?.guardian_contact_details?.email : '');
        setCountryId(data?.address?.country_id ? data?.address?.country_id : null);
        setGuardianCountryId(data?.guardian_address?.country_id ? data.guardian_address?.country_id : null);
        setGuardianCountryIdName(data.guardian_countryId_name? data.guardian_countryId_name: '');
        setGuardianAddressline1(data?.guardian_address?.line1? data.guardian_address.line1: null),
        setAddressline1(data?.address?.line_1? data?.address?.line_1: null);
        setStateId(data?.address?.state_id ? data?.address?.state_id : null);
        setStateName(data?.address?.state ? data?.address?.state : '');
        setGuardianStateId(data?.guardian_address?.state_id ? data.guardian_address.state_id : null);
        setGuardianStateName(data?.guardian_address?.state ? data.guardian_address.state : '');
        setCityId(data?.address?.city_id ? data.address.city_id : null);
        setCityName(data?.address?.city ? data?.address?.city : '');
        setGuardianCityId(data?.guardian_address?.city_id ? data.guardian_address?.city_id : null);
        setGuardianCityName(data?.guardian_address?.city ? data.guardian_address.city : '');
        setPincode(data?.address?.pincode? data.address.pincode: '');
        setGuardianPincode(data?.guardian_address?.pincode? data?.guardian_address.pincode: '');
    }, [props.data]);

    //date picker
    useEffect(() => {
        let today = new Date();
        let year = today.getFullYear();
        let month = today.getMonth();
        let day = today.getDate() - 1;
        let max_date = new Date(day, month, year);
        setMaxDate(max_date);
    }, []);

    useEffect(() => {
        setAllocationMismatch(props.isAllocationMismatched);
        if (props.isAllocationMismatched == true) {
            allocationRef.current?.focus();
        }
    }, [props.isAllocationMismatched]);

    useEffect(() => {
        console.log('guardianStateId', guardianStateId);
        console.log('stateId:', stateId);
         if ((stateId != null && countryId == 12)|| (guardianStateId !=null && guardianCountryId == 12)) {
            _getCityList(1);
        }
    },[stateId, guardianStateId]);

    useEffect(() => {
        setNomineeErrors(props.error[props.index] == undefined ? {} : props.error[props.index]);
    }, [props.error]);


    useEffect(() => {
        if (Object.keys(nomineeErrors).length == 0) {
     setNameError('');
            setRelationIdError('');
            setAllocationError('');
            setDateofBirthError('');
            setGuardianNameError('');
            setGuardianRelationIdError('');
            setDocumentIdError('');
            setGuardianDocumentIdError('');
            setDocumentNameError('');
            setGuardianDocumentNameError('');
            setPhoneError('');
            setGuardianPhoneError('');
            setEmailError('');
            setGuardianEmailError('');
            // setCountryIdError('');
            setGuardianCountryIdError('');
            setAddressline1Error('');
            setGuardianAddressline1Error('');
            setStateIdError('');
            setStateNameError('');
            setGuardianStateIdError('');
            setGuardianStateNameError('');
            setCityIdError('');
            setCityNameError('');
            setGuardianCityIdError('');
            setGuardianCityNameError('');
            setPincodeError('');
            setGuardianPincodeError('');
            setPanNumberError('');
        } else if (nomineeErrors != undefined) {
            if (nomineeErrors.name) {
                setNameError(nomineeErrors.name);
                nameRef?.current.focus();
            } else if (nomineeErrors.relationId) {
                setRelationIdError(nomineeErrors.relationId);
            } else if (nomineeErrors.allocation) {
                setAllocationError(nomineeErrors.allocation);
                allocationRef?.current.focus();
            } else if (nomineeErrors.dateofbirth) {
                setDateofBirthError(nomineeErrors.dateofbirth);
            }
            if (isMinor == true) {
                if (nomineeErrors.guardianname) {
                    setGuardianNameError(nomineeErrors.guardianname);
                    
                    guardianNameRef.current.focus();
                } else if (nomineeErrors.guardianrelationid) {
                    setGuardianRelationIdError(nomineeErrors.guardianrelationid);
                } else if (nomineeErrors.guardiandocumentid) {
                    setGuardianDocumentIdError(nomineeErrors.guardiandocumentid);
                } else if (nomineeErrors.guardiandocumentname) {
                    setGuardianDocumentNameError(nomineeErrors.guardiandocumentname);
                    guardianDocumentNameRef.current.focus();
                } else if (nomineeErrors?.guardianphone) {
                    setGuardianPhoneError(nomineeErrors.guardianphone)
                    guardianPhoneRef.current.blur();
                } else if (nomineeErrors?.guardianemail) {
                    setGuardianEmailError(nomineeErrors.guardianemail);
                    guardianEmailRef.current.blur();
                } else if (nomineeErrors?.guardiancountryid) {
                    console.log('guardian country ---');
                    
                    setGuardianCountryIdError(nomineeErrors.guardiancountryid);
                } else if (nomineeErrors?.guardianaddressline) {
                    setGuardianAddressline1Error(nomineeErrors.guardianaddressline);
                    guardianAddressline1Ref.current.blur();
                } else if (nomineeErrors?.guardianstateid) {
                    setGuardianStateIdError(nomineeErrors.guardianstateid);
                } else if (nomineeErrors?.graudianstatename) {
                    setGuardianStateNameError(nomineeErrors.graudianstatename);
                } else if (nomineeErrors?.guardiancityid) {
                    setGuardianCityIdError(nomineeErrors.guardiancityid);
                } else if (nomineeErrors?.guardiancityname) {
                    setGuardianCityNameError(nomineeErrors.guardiancityname);
                } else if (nomineeErrors?.guardianpincode) {
                    setGuardianPincodeError(nomineeErrors.guardianpincode);
                }
            } else {
                console.log('else =====', nomineeErrors);
                
                if (nomineeErrors.documentid) {
                    setDocumentIdError(nomineeErrors.documentid);
                } else if (nomineeErrors.documentname) {
                    setDocumentNameError(nomineeErrors.documentname);
                    documentNameRef?.current?.focus();
                } else if (nomineeErrors?.phonenumber) {
                    setPhoneError(nomineeErrors.phonenumber)
                    phoneRef.current.blur();
                } else if (nomineeErrors?.emailid) {
                    setEmailError(nomineeErrors.emailid);
                    emailRef.current.blur();
                } else if (nomineeErrors?.countryid) {
                    console.log('sncksdcnd countryid sdcnsd,', nomineeErrors?.countryid);
                    
                    setCountryIdError(nomineeErrors.countryid);
                } else if (nomineeErrors?.addressline) {
                    console.log('sdbcjsdkn', nomineeErrors?.addressline);
                    
                    setAddressline1Error(nomineeErrors.addressline);
                } else if (nomineeErrors?.stateid) {
                    setStateIdError(nomineeErrors.stateid);
                } else if (nomineeErrors?.statename) {
                    setStateNameError(nomineeErrors?.statename);
                } else if (nomineeErrors?.cityid) {
                    setCityIdError(nomineeErrors?.cityid);
                } else if (nomineeErrors?.cityname) {
                    setCityNameError(nomineeErrors?.cityname);
                } else if (nomineeErrors?.nomineepincode) {
                    setPincodeError(nomineeErrors.nomineepincode);
                }
            }

        }
    }, [nomineeErrors]);

    // update nominee to send data back to the parent file
    function _updateNominee() {
   let data = {
            name: name,
             nominee_id: nomineeId,
            dateofbirth: dateofbirth,
            allocation: allocation,
            relationId: relationId,
            documentid: documentId,
            documentname: documentName,
            guardiandocumentid: guardianDocumentId,
            guardiandocumentname: selectedGuardianDocumentName,
            isMinor: isMinor,
            guardianname: guardianName,
            guardianrelationid: guardianRelationId,
            // pan_number: panNumber,
            contact_detail:{
           phonenumber: phone,
              countrycode: '+91',
            emailid: email,
            },
            nominee_address:{
            countryid: countryId,
            addressline: addressline1,
            stateid: stateId,
            statename: stateName,
            cityid: cityId,
            cityname: cityName,
            nomineepincode: pincode,
            },
            guardian_contact_detail:{
            guardianphone: guardianPhone,
               countrycode: '+91',
            guardianemail: guardianEmail,
            },
            guardian_address:{
            guardiancountryid: guardianCountryId,
            guardianaddressline: guardianAddressline1,
            guardianstateid: guardianStateId,
            graudianstatename: guardianStateName,
            guardiancityid: guardianCityId,
            guardiancityname: guardianCityName,
            guardianpincode: guardianPincode,
            },
        }
        props.dataCallback(data, props.index);
    }

    // callback for errors
    useEffect(() => {
        setNameError('');
        _updateNominee();
    }, [name]);    // clear nominee name Error

    useEffect(() => {
        setDateofBirthError('');
        _updateNominee();
    }, [dateofbirth]);   // clear nominee dob Error

    useEffect(() => {
        setAllocationError('');
        _updateNominee();
    }, [allocation]);   // clear allocation Error

    useEffect(() => {
        setRelationIdError('');
        _updateNominee();
    }, [relationId]);   // clear nominee relation Error

    useEffect(() => {
        setGuardianNameError('');
        _updateNominee();
    }, [guardianName]);     // clear guardian name Error

    useEffect(() => {
        setGuardianRelationIdError('');
        _updateNominee();
    }, [guardianRelationId]);   // clear guardian relation Error

    useEffect(() => {
        setPanNumberError('');
        _updateNominee();
    }, [panNumber]);

    useEffect(() => {
        setGuardianDocumentIdError('');
        _updateNominee();
    }, [guardianDocumentId]);

    useEffect(() => {
        setDocumentIdError('');
        _updateNominee();
    }, [documentId]);

       useEffect(() => {
        setDocumentNameError('');
        _updateNominee();
    }, [documentName]);

    useEffect(() => {
        setGuardianDocumentNameError('');
        _updateNominee();
    }, [selectedGuardianDocumentName]);

    useEffect(() => {
        setGuardianPhoneError('');
        _updateNominee();
    }, [guardianPhone]);

    useEffect(() => {
        setPhoneError('');
        _updateNominee();
    }, [phone]);

    useEffect(() => {
        setEmailError('');
        _updateNominee();
    }, [email]);

    useEffect(() => {
        setGuardianEmailError('');
        _updateNominee();
    }, [guardianEmail]);

    useEffect(() => {
        setGuardianCountryIdError('');
        _updateNominee();
    }, [guardianCountryId]);

    useEffect(() => {
        setCountryIdError('');
        _updateNominee();
    }, [countryId]);

    useEffect(() => {
        setAddressline1Error('');
        _updateNominee();
    }, [addressline1]);

    useEffect(() => {
        setGuardianAddressline1Error('');
        _updateNominee();
    }, [guardianAddressline1]);

    useEffect(() => {
        setStateIdError('');
        _updateNominee();
    }, [stateId]);

    useEffect(() => {
        setStateNameError('');
        _updateNominee();
    }, [stateName]);

    useEffect(() => {
        setGuardianStateIdError('');
        _updateNominee();
    }, [guardianStateId]);

    useEffect(() => {
        setGuardianStateNameError('');
        _updateNominee();
    }, [guardianStateName]);

    useEffect(() => {
        setCityIdError('');
        _updateNominee();
    }, [cityId]);

    useEffect(() => {
        setCityNameError('');
        _updateNominee();
    }, [cityName]);

    useEffect(() => {
        setGuardianCityIdError('');
        _updateNominee();
    }, [guardianCityId]);

    useEffect(() => {
        setGuardianCityNameError('');
        _updateNominee();
    }, [guardianCityName]);

    useEffect(() => {
        setPincodeError('');
        _updateNominee();
    }, [pincode]);

    useEffect(() => {
        setGuardianPincodeError('');
        _updateNominee();
    }, [guardianPincode]);

    //date picker
    // handle date onSubmit (Nominee date of birth)
    function _handleDatePicker(status, data) {
        let age = _getAge(data.date);
        setDateofbirth(data.string);
        if (age < 18) {
            setIsMinor(true);
        } else {
            setIsMinor(false);
        }
        setCalendarVisible(false);
    };

    // handling relation dropdown data
    const _handleDropdown = (id, status, type) => {
        if (status == true) {
             if (type == 1) {
                setRelationId(id);
                setRelationIdError('');
            } else if (type == 2) {
                setGuardianRelationId(id);
                setGuardianRelationIdError('');
            } else if (type == 3) {
                setGuardianDocumentId(id);
                setGuardianDocumentIdError('');
                setGuardianDocumentName('');
            } else if (type == 4) {
                setGuardianCountryId(id);
                setGuardianCountryIdError('');
                setGuardianStateId('');
                setGuardianStateName('');
                setGuardianCityId('');
                setGuardianCityName('');
            } else if (type == 5) {
                setGuardianStateId(id);
                setGuardianStateName(name);
                setGuardianStateIdError('');
                setGuardianCityId('');
                setGuardianCityName('');
            } else if (type == 6) {
                setGuardianCityId(id);
                setGuardianCityName(name);
                setGuardianCityIdError('');
            } else if (type == 7) {
                setDocumentId(id);
                setDocumentIdError('');
                setDocumentName('');
            } else if (type == 8) {
                setCountryId(id);
                setCountryIdError('')
                setStateId('');
                setStateName('');
                setCityId('');
                setCityName('');
            } else if (type == 9) {
                setStateId(id);
                setStateName(name);
                setCityId('');
                setCityName('');
                setStateIdError('');
            } else if (type == 10) {
                setCityId(id);
                setCityName(name);
                setCityIdError('');
            }
        }
    }

    //handling phone inputs
    const _handlePhone = (value, type) => {
        if (type == 2) {
            if (value.length == 10) {
                phoneRef.current.blur();
            }
            setPhone(value);
        } else if (type == 1) {
            if (value.length == 10) {
                guardianPhoneRef.current.blur();
            }
            setGuardianPhone(value);
        }

    };


    //handling delete nominee
    function _deleteNominee() {
        props.onDeleteNominee(props.index);
        setNameError('');
        setRelationIdError('');
        setAllocationError('');
        setDateofBirthError('');
        setGuardianNameError('');
        setGuardianRelationIdError('');
        setGuardianDocumentIdError('');
        setGuardianDocumentNameError('');
        setDocumentIdError('');
        setDocumentNameError('');
        setPhoneError('');
        setGuardianPhoneError('');
        setEmailError('');
        setGuardianEmailError('');
        setCountryIdError('');
        setGuardianCountryIdError('');
        setAddressline1Error('');
        setGuardianAddressline1Error('');
        setStateIdError('');
        setStateNameError('');
        setGuardianStateIdError('');
        setGuardianStateNameError('');
        setCityIdError('');
        setCityNameError('');
        setGuardianCityNameError();
        setGuardianCityIdError('');
        setPincodeError('');
        setGuardianPincodeError('');
    }

       const _getCityList = async (type) => {
            console.log('guardianStateId:', guardianStateId);
            let api = 'general/cities';
            let isGet = false;
            let params = { state_id: type == 1 ? (isMinor == true)? guardianStateId: stateId : null };
    
            try {
                if (type == 1) {
                    setCityData([]);
                }
                var response = await Service(isGet, api, params);
                // console.log(api,'response:', response, params);
    
                if (response.status_code == 200) {
                    let data = response.data;
                    let cities_data = data.map(({ name, ...rest }) => ({ display_name: name, ...rest }));
                    if (type == 1) {
                        setCityData(cities_data);
                    }
                } else {
                    Toast.show({ type: 'failure', text1: response.message })
                };
            } catch (error) {
                // console.log(api + ' error |', error);
            }
        };

    return (
        <View style={[Styles.borderWidth1, Styles.borderRadius8, Styles.borderColorSoftPeachGrey, Styles.marginBottom16]}>

            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.row, Styles.paddingTop16, Styles.paddingHorizontal16, Styles.spaceBetween]}
                onPress={() => props.handleNomineeActiveSections(props.index)}>
                <Text style={[Styles.fontSize16, Styles.lineHeight22, Styles.manropeSemiBold, Styles.colorBlackTheme]}>
                    Nominee {props.index + 1}
                </Text>
                <View style={[Styles.row, Styles.marginBottom16]}>

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        hitSlop={CONSTANTS.normalHitSlop}
                        style={[Styles.paddingRight10]}
                        onPress={() => _deleteNominee()}>
                        <Icon name='delete'
                            size={CONSTANTS.Width24}
                            color={COLORS.ERR_RED} />
                    </TouchableOpacity>

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.marginLeft10]}
                        onPress={() => props.handleNomineeActiveSections(props.index)}>
                        <Icon name='chevron-right'
                            size={CONSTANTS.Width20}
                            color={COLORS.THEME_BLACK}
                            style={[props.isActive == true ? Styles.transForm270 : Styles.transForm90]} />
                    </TouchableOpacity>
                </View>
            </TouchableOpacity>

            {
                props.isActive == true && (
                    <View style={[Styles.paddingHorizontal16]}>
                        {/* name input */}
                        <CustomTextInput label='Name'
                            value={name}
                            error={nameError}
                            inputRef={nameRef}
                            isMandatory={true}
                            keyboardType={'default'}
                            returnKeyType={'done'}
                            placeHolder='Name'
                            autoCapitalize={'words'}
                            onSubmitEditing={() => nameRef.current.blur()}
                            onChangeText={val => {
                                setName(val);
                            }} />

                        {/* relation input */}
                        <DropdownList name={'Relation'}
                            label={'Choose the relation'}
                            error={relationIdError}
                            isMandatory={true}
                            data={relationData}
                            selectedId={relationId}
                            onSelect={(id, status) => _handleDropdown(id, status, 1)} />

                        {/* allocation and date of birth input */}
                        <View style={[Styles.row]}>
                            <View style={[Styles.flexTwo, Styles.marginRight8]}>
                                <CustomTextInput label='Allocation %'
                                    value={allocation}
                                    error={allocationError.length > 0 ? allocationError : allocationMismatch == true ? "Total allocations must be 100%" : ''}
                                    inputRef={allocationRef}
                                    keyboardType="numeric"
                                    returnKeyType={'done'}
                                    placeHolder={'45'}
                                    maxLength={3}
                                    isMandatory={true}
                                    onSubmitEditing={() => allocationRef.current.blur()}
                                    onChangeText={val => {
                                        setAllocation(val);
                                        props.handleAllocationMismatch();
                                    }} />
                            </View>

                            <View style={[Styles.flexTwo]}>
                                <CustomDatePicker label='Date of birth'
                                    type={1}
                                    value={dateofbirth}
                                    error={dateofbirthError}
                                    inputRef={dateofbirthRef}
                                    isMandatory={true}
                                    editable={false}
                                    icon={'calendar'}
                                    maxDate={new Date()}
                                    onConfirm={_handleDatePicker}
                                />
                            </View>
                        </View>

                        {/* guardian inputs for minor category */}
                        {
                            isMinor == true ?
                            <View>
                                <View style={[Styles.marginBottom8]}>
                                    <Text style={[Styles.manropeRegular, Styles.colorGunSmokeGrey, Styles.fontSize14, Styles.lineHeight24]}>
                                        Since the nominee is under 18 years old, you must have to submit Guardian and relation with Guardian
                                    </Text>
                                </View>
                                {/* guardian name input */}
                                <CustomTextInput label='Guardian name'
                                    value={guardianName}
                                    error={guardianNameError}
                                    inputRef={guardianNameRef}
                                    isMandatory={true}
                                    keyboardType={'default'}
                                    returnKeyType={'done'}
                                    placeHolder='Name'
                                    autoCapitalize={'words'}
                                    onSubmitEditing={() => guardianNameRef.current.blur()}
                                    onChangeText={val => {
                                        setGuardianName(val);
                                    }} />

                                {/*  guardian relation */}
                                <DropdownList name={'Relation'}
                                    label={'Choose the relation'}
                                    error={guardianRelationIdError}
                                    isMandatory={true}
                                    data={minorRelationData}
                                    selectedId={guardianRelationId}
                                    onSelect={(id, status) => _handleDropdown(id, status, 2)} />

                                {/* pan card number input */}
                                {/* <CustomTextInput label='PAN'
                                    value={panNumber}
                                    error={panNumberError}
                                    inputRef={panRef}
                                    isMandatory={true}
                                    keyboardType={'default'}
                                    returnKeyType={'done'}
                                    placeHolder='ANFJS1231J'
                                    autoCapitalize={'characters'}
                                    maxLength={10}
                                    onSubmitEditing={() => panRef.current.blur()}
                                    onChangeText={val => {
                                        setPanNumber(val);
                                    }} /> */}

                                <DropdownList name={'Guardian select Identity document'}
                                    label={'Choose the document'}
                                    error={guardianDocumentIdError}
                                    isMandatory={true}
                                    data={props?.general_data?.nominee_identity_type}
                                    selectedId={guardianDocumentId}
                                    onSelect={(id, status) => {
                                        _handleDropdown(id, status, 3);
                                    }} />

                                {
                                    (guardianDocumentId != null) &&
                                    <CustomTextInput label='Guardian identity document number'
                                        value={selectedGuardianDocumentName}
                                        error={guardianDocumentNameError}
                                        inputRef={guardianDocumentNameRef}
                                        isMandatory={true}
                                        keyboardType={'default'}
                                        returnKeyType={'done'}
                                        placeHolder='John Honai'
                                        autoCapitalize={'words'}
                                        onSubmitEditing={() => guardianPhoneRef.current.blur()}
                                        onChangeText={val => setGuardianDocumentName(val)} />
                                }

                                <PhoneTextInput label={'Guardian mobile number'}
                                   value={guardianPhone}
                                    isMandatory={true}
                                    editable={true}
                                    phone_country_code={false}
                                    inputRef={guardianPhoneRef}
                                    placeholder={'9876543210'}
                                    error={guardianPhoneError}
                                    returnKeyType={'next'}
                                    onSubmitEditing={() => guardianEmailRef.current.focus()}
                                    onChangeStatus={true}
                                    onChangeValue={(value) => _handlePhone(value, 1)} />

                                {/* email Id input */}
                                <CustomTextInput label='Guardian email ID'
                                    value={guardianEmail}
                                    error={guardianEmailError}
                                    inputRef={guardianEmailRef}
                                    isMandatory={true}
                                    keyboardType={'email-address'}
                                    returnKeyType={'done'}
                                    autoCapitalize={'none'}
                                    placeHolder='johndoe@gmail.com'
                                    onSubmitEditing={() => guardianEmailRef.current.blur()}
                                    onChangeText={val => {
                                        setGuardianEmail(val);
                                    }} />


                                <CountriesDropdown name={'Guardian country'}
                                    label={'Choose country'}
                                    error={guardianCountryIdError}
                                    isMandatory={true}
                                    data={props?.country_data}
                                    selectedId={guardianCountryId}
                                    onSelect={(id, status) => _handleDropdown(id, status, 4)} />


                                {
                                    guardianCountryId != null &&
                                        <>
                                            <CustomTextInput label='Guardian address line 1'
                                                value={guardianAddressline1}
                                                error={guardianAddressline1Error}
                                                inputRef={guardianAddressline1Ref}
                                                isMandatory={true}
                                                keyboardType={'default'}
                                                returnKeyType={'next'}
                                                autoCapitalize={'sentences'}
                                                placeHolder='Enter the address'
                                                onSubmitEditing={() => guardianAddressline1Ref.current.focus()}
                                                onChangeText={val => {
                                                    setGuardianAddressline1(val);
                                                }} />
                                            {

                                                (guardianCountryId == 12) ?
                                                    <>
                                                        <DropdownList name={'Guardian state'}
                                                            label={'Select state'}
                                                            error={guardianStateIdError}
                                                            isMandatory={true}
                                                            data={props.state_data}
                                                            selectedId={guardianStateId}
                                                            onSelect={(id, status, name) => _handleDropdown(id, status, 5, name)} />

                                                        <DropdownList name={'Guardian city'}
                                                            label={'Select your city'}
                                                            error={guardianCityIdError}
                                                            isMandatory={true}
                                                            searchInput={true}
                                                            disabled={guardianStateId == null || cityData?.length == 0}
                                                            data={cityData}
                                                            type={1}
                                                            selectedId={{ 'id': guardianCityId, name: guardianCityName }}
                                                            onSelect={(id, status, name) => _handleDropdown(id, status, 6, name)} />
                                                    </>

                                                    :
                                                    <>
                                                        <CustomTextInput label='Guardian state'
                                                            value={guardianStateName}
                                                            error={guardianStateNameError}
                                                            inputRef={guardianStateRef}
                                                            isMandatory={true}
                                                            keyboardType={'default'}
                                                            returnKeyType={'next'}
                                                            autoCapitalize={'sentences'}
                                                            placeHolder='Enter the state'
                                                            onSubmitEditing={() => guardianCityRef.current.focus()}
                                                            onChangeText={val => {
                                                                setGuardianStateName(val);
                                                            }} />

                                                        <CustomTextInput label='Guardian city'
                                                            value={guardianCityName}
                                                            error={guardianCityNameError}
                                                            inputRef={guardianCityRef}
                                                            isMandatory={true}
                                                            keyboardType={'default'}
                                                            returnKeyType={'next'}
                                                            autoCapitalize={'sentences'}
                                                            placeHolder='Enter the city'
                                                            onSubmitEditing={() => guardianPincodeRef.current.focus()}
                                                            onChangeText={val => {
                                                                setGuardianCityName(val);
                                                            }} />
                                                    </>
                                            }
                                            <CustomTextInput label={guardianCountryId == 12 ? 'Guardian pincode' : 'Zipcode'}
                                                value={guardianPincode}
                                                error={guardianPincodeError}
                                                inputRef={guardianPincodeRef}
                                                isMandatory={true}
                                                maxLength={6}
                                                keyboardType="numeric"
                                                returnKeyType={'done'}
                                                placeHolder={guardianCountryId == 12 ? 'Enter your Pincode' : 'Enter your Zipcode'}
                                                onSubmitEditing={() => guardianPincodeRef.current.blur()}
                                                onChangeText={val => {
                                                    setGuardianPincode(val);
                                                }} />
                                        </>
                          
                                }

                            </View>
                            :
                            <>
                                    <DropdownList name={'Select Identity document*'}
                                                label={'Choose the document'}
                                                error={documentIdError}
                                                isMandatory={true}
                                                data={props?.general_data?.nominee_identity_type}
                                                selectedId={documentId}
                                                onSelect={(id, status) => {
                                                    _handleDropdown(id, status, 7);
                                                }} />

                                                
                                         {
                                                (documentId != null) &&
                                                <CustomTextInput label='Identity document number*'
                                                    value={documentName}
                                                    error={documentNameError}
                                                    inputRef={documentNameRef}
                                                    isMandatory={true}
                                                    keyboardType={'default'}
                                                    returnKeyType={'done'}
                                                    placeHolder='John Honai'
                                                    autoCapitalize={'words'}
                                                    onSubmitEditing={() => documentNameRef.current.blur()}
                                                    onChangeText={val => setDocumentName(val)} />
                                            }

                                                <PhoneTextInput label={'Mobile number'}
                                                   value={phone}
                                                isMandatory={true}
                                                editable={true}
                                                phone_country_code={false}
                                                inputRef={phoneRef}
                                                placeholder={'9876543210'}
                                                error={phoneError}
                                                returnKeyType={'next'}
                                                onSubmitEditing={() => emailRef.current.focus()}
                                                onChangeStatus={true}
                                                onChangeValue={(value) => _handlePhone(value, 2)} />
                                            {/* email Id input */}
                                            <CustomTextInput label='Email ID'
                                                value={email}
                                                error={emailError}
                                                inputRef={emailRef}
                                                isMandatory={true}
                                                keyboardType={'email-address'}
                                                returnKeyType={'done'}
                                                autoCapitalize={'none'}
                                                placeHolder='johndoe@gmail.com'
                                                onSubmitEditing={() => emailRef.current.blur()}
                                                onChangeText={val => {
                                                    setEmail(val);
                                                }} />

                                            {/* Same as customer address toggle (parity with KYC nominee card) */}
                                            {props.user_address && (
                                                <TouchableOpacity
                                                    activeOpacity={0.7}
                                                    style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom12, Styles.marginTop8]}
                                                    onPress={() => {
                                                        const next = !sameAsCustomer;
                                                        setSameAsCustomer(next);
                                                        if (next && props.user_address) {
                                                            const addr = props.user_address;
                                                            setCountryId(addr.country_id ?? 12); // default India so the gated address block renders
                                                            setAddressline1(addr.address_line1 ?? '');
                                                            setStateId(addr.state_id ?? null);
                                                            setStateName(addr.state ?? '');
                                                            setCityId(addr.city_id ?? null);
                                                            setCityName(addr.city ?? '');
                                                            setPincode(addr.pincode ?? '');
                                                        }
                                                    }}>
                                                    <View style={[{
                                                        width: 20, height: 20, borderRadius: 4,
                                                        borderWidth: 1.5,
                                                        borderColor: sameAsCustomer ? COLORS.PRIMARY_COLOR : COLORS.CARBON_GREY,
                                                        backgroundColor: sameAsCustomer ? COLORS.PRIMARY_COLOR : 'transparent',
                                                        alignItems: 'center', justifyContent: 'center', marginRight: 8,
                                                    }]}>
                                                        {sameAsCustomer && (
                                                            <Text style={[{ color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' }]}>{'✓'}</Text>
                                                        )}
                                                    </View>
                                                    <Text style={[Styles.manropeRegular, Styles.fontSize14, Styles.colorCarbonGrey]}>
                                                        Same as customer address
                                                    </Text>
                                                </TouchableOpacity>
                                            )}

                                                   <CountriesDropdown name={'Country'}
                                                label={'Choose country'}
                                                error={countryIdError}
                                                isMandatory={true}
                                                data={props.country_data}
                                                selectedId={countryId}
                                                onSelect={(id, status) => _handleDropdown(id, status, 8)} />

                                            {
                                                countryId != null &&
                                                <>
                                                    <CustomTextInput label='Address line 1'
                                                        value={addressline1}
                                                        error={addressline1Error}
                                                        inputRef={addressline1Ref}
                                                        isMandatory={true}
                                                        keyboardType={'default'}
                                                        returnKeyType={'next'}
                                                        autoCapitalize={'sentences'}
                                                        placeHolder='Enter the address'
                                                        onSubmitEditing={() => addressline1Ref.current.focus()}
                                                        onChangeText={val => {
                                                            setAddressline1(val);
                                                        }} />
                                                    {
                                                        (countryId == 12) ?
                                                            <>
                                                                <DropdownList name={'State'}
                                                                    label={'Select state'}
                                                                    error={stateIdError}
                                                                    isMandatory={true}
                                                                    data={props.state_data}
                                                                    selectedId={stateId}
                                                                    onSelect={(id, status, name) => _handleDropdown(id, status, 9, name)} />

                                                                <DropdownList name={'City'}
                                                                    label={'Select your city'}
                                                                    error={cityIdError}
                                                                    isMandatory={true}
                                                                    searchInput={true}
                                                                    disabled={stateId == null || cityData.length == 0}
                                                                    data={cityData}
                                                                    type={1}
                                                                    selectedId={{ 'id': cityId, name: cityName }}
                                                                    onSelect={(id, status, name) => _handleDropdown(id, status, 10, name)} />
                                                            </>

                                                            :
                                                            <>
                                                                <CustomTextInput label='State'
                                                                    value={stateName}
                                                                    error={stateNameError}
                                                                    inputRef={stateRef}
                                                                    isMandatory={true}
                                                                    keyboardType={'default'}
                                                                    returnKeyType={'next'}
                                                                    autoCapitalize={'sentences'}
                                                                    placeHolder='Enter the state'
                                                                    onSubmitEditing={() => cityRef.current.focus()}
                                                                    onChangeText={val => {
                                                                        setStateName(val);
                                                                    }} />

                                                                <CustomTextInput label='City'
                                                                    value={cityName}
                                                                    error={cityNameError}
                                                                    inputRef={cityRef}
                                                                    isMandatory={true}
                                                                    keyboardType={'default'}
                                                                    returnKeyType={'next'}
                                                                    autoCapitalize={'sentences'}
                                                                    placeHolder='Enter the city'
                                                                    onSubmitEditing={() => pincodeRef.current.focus()}
                                                                    onChangeText={val => {
                                                                        setCityName(val);
                                                                    }} />
                                                            </>
                                                    }
                                                    <CustomTextInput label={countryId == 12 ? 'Pincode' : 'Zipcode'}
                                                        value={pincode}
                                                        error={pincodeError}
                                                        inputRef={pincodeRef}
                                                        isMandatory={true}
                                                        maxLength={6}
                                                        keyboardType="numeric"
                                                        returnKeyType={'done'}
                                                        placeHolder={countryId == 12 ? 'Enter your Pincode' : 'Enter your Zipcode'}
                                                        onSubmitEditing={() => pincodeRef.current.blur()}
                                                        onChangeText={val => {
                                                            setPincode(val);
                                                        }} />
                                                </>
                                            }
                                                </>
                        }
                    </View>
                )
            }
        </View>
    );
}


