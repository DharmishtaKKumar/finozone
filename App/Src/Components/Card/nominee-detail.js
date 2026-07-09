/*
 *   File : nominee-detail.js
 *   Author URI : https://evoqins.com
 *   Description : component for entering nominee details
 *   Integrations : null
 *   Version : v1.1
 */

import React, { memo, useState, useEffect, useRef, Fragment } from "react";
import { View, Text, TouchableOpacity } from 'react-native';
import { _getAge } from "../../../Helper/converter";

// manual import 
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { CustomTextInput, CalendarInput, DropdownList, CustomDatePicker, PhoneTextInput } from "../FormElement";
import { Store } from "../../../Store";
import CountriesDropdown from "../FormElement/countries-dropdown";
import { Service } from "../../../Service";

export default memo(NomineeDetailCard);
function NomineeDetailCard(props) {

    // reference declarations
    const nameRef = useRef();
    const allocationRef = useRef();
    const dateOfBirthRef = useRef();
    const guardianNameRef = useRef();
    const panRef = useRef();
    const documentNameRef = useRef();
    const guardianDocumentNameRef = useRef();
    const phoneRef = useRef();
    const guardianPhoneRef = useRef();
    const emailRef = useRef();
    const guardianEmailRef = useRef();
    const stateRef = useRef();
    const cityRef = useRef();
    const guardianStateRef = useRef();
    const guardianCityRef = useRef();
    const guardianAddressline1Ref = useRef();
    const addressline1Ref = useRef();
    const pincodeRef = useRef();
    const guardianPincodeRef = useRef();

    // useState variables
    const [maxDate, setMaxDate] = useState('');
    const [generalData, setGeneralData] = useState([props.general_data]);
    const [name, setName] = useState('');
    const [nameError, setNameError] = useState('');
    const [relationId, setRelationId] = useState(null);
    const [relationIdError, setRelationIdError] = useState('');
    const [allocation, setAllocation] = useState('');
    const [allocationError, setAllocationError] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [dateOfBirthError, setDateOfBirthError] = useState('');
    const [documentId, setDocumentId] = useState(null);
    const [documentIdError, setDocumentIdError] = useState('');
    const [documentName, setDocumentName] = useState('');
    const [documentNameError, setDocumentNameError] = useState('');
    const [cityData, setCityData] = useState([]);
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
    const [cityId, setCityId] = useState(null);     // assigned india as default, 12 is india id hardcoded in the backend
    const [cityName, setCityName] = useState('');
    const [cityNameError, setCityNameError] = useState('');
    const [cityIdError, setCityIdError] = useState('');
    const [pincode, setPincode] = useState('');
    const [pincodeError, setPincodeError] = useState('');
    const [isMinor, setIsMinor] = useState(false);
    const [guardianName, setGuardianName] = useState('');
    const [guardianNameError, setGuardianNameError] = useState('');
    const [guardianRelationId, setGuardianRelationId] = useState(null);
    const [guardianRelationIdError, setGuardianRelationIdError] = useState('');
    const [guardianDocumentId, setGuardianDocumentId] = useState(null);
    const [guardianDocumentIdError, setGuardianDocumentIdError] = useState('');
    const [guardianDocumentName, setGuardianDocumentName] = useState('');
    const [guardianDocumentNameError, setGuardianDocumentNameError] = useState('');
    const [guardianCountryId, setGuardianCountryId] = useState(null);     // assigned india as default, 12 is india id hardcoded in the backend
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
    const [allocationMismatch, setAllocationMismatch] = useState(props.isAllocationMismatched);
    const [nomineeErrors, setNomineeErrors] = useState({});
    // E8: "Same as customer address" toggle
    const [sameAsCustomer, setSameAsCustomer] = useState(false);
    const [panNumber, setPanNumber] = useState('');
    const [panNumberError, setPanNumberError] = useState('');

    // date picker 
    useEffect(() => {
        let today = new Date();
        let year = today.getFullYear();
        let month = today.getMonth();
        let day = today.getDate() - 1;
        let max_date = new Date(year, month, day);
        setMaxDate(max_date);
    }, []);

    //initial callback
    useEffect(() => {
        let data = props.data;
        console.log('data :::====>', data);
        console.log('data?.guardianrelationid:', data?.guardian_proof_type);
        
        setName(data.name != null ? data.name : '');
        setRelationId(data.relationId && data.relationId);
        setAllocation(data.allocation != null ? `${data.allocation}` : '');
        setDateOfBirth(data.dateofbirth != null ? data.dateofbirth : '');
        setIsMinor(data.guardian_proof_type != null ? true : false);
        setDocumentId(data?.identity_proof_type ? data.identity_proof_type : null);
        setDocumentName(data?.id_proof_number ? data?.id_proof_number : null);
        setGuardianDocumentId(data?.guardian_proof_type ? data.guardian_proof_type : null);
        setGuardianDocumentName(data?.guardian_id_proof_number ? data.guardian_id_proof_number : '');
        setPhone(data?.contact_detail?.mobile ? data.contact_detail?.mobile : '');
        setGuardianPhone(data?.guardian_contact_details?.mobile ? data?.guardian_contact_details?.mobile : '');
        setEmail(data?.contact_detail?.email ? data.contact_detail?.email : '');
        setGuardianEmail(data?.guardian_contact_details?.email ? data?.guardian_contact_details?.email : "");
        setCountryId(data?.address?.country_id ? data?.address?.country_id : null);
        setGuardianCountryId(data?.guardian_address?.country_id ? data?.guardian_address?.country_id : null);
        setAddressline1(data?.address?.line_1 ? data?.address?.line_1 : '');
        setGuardianAddressline1(data?.guardian_address?.line1 ? data.guardian_address.line1 : '');
        setStateId(data?.address?.state_id ? data.address.state_id : null);
        setStateName(data?.address?.state ? data.address.state : '');
        setGuardianStateId(data?.guardian_address?.state_id ? data.guardian_address.state_id : null);
        setGuardianStateName(data?.guardian_address?.state ? data.guardian_address.state : '');
        setCityId(data?.address?.city_id ? data.address.city_id : null);
        setCityName(data?.address?.city ? data.address.city : '');
        setGuardianCityId(data?.guardian_address?.city_id ? data?.guardian_address?.city_id : null);
        setGuardianCityName(data?.guardian_address?.city ? data?.guardian_address?.city : '');
        setPincode(data?.address?.pincode ? data.address.pincode : '');
        setGuardianPincode(data?.guardian_address?.pincode ? data.guardian_address.pincode : '');
        setGuardianName(data?.guardianName != null ? data.guardianName : '');
        setGuardianRelationId(data?.guardianRelationId && data.guardianRelationId);
        setPanNumber(data?.panNumber != null ? data.panNumber : null);
    }, [props.data]);

    useEffect(() => {
        setAllocationMismatch(props.isAllocationMismatched);
        if (props.isAllocationMismatched == true) {
            allocationRef.current.focus();
        }
    }, [props.isAllocationMismatched]);

    // cities list
    useEffect(() => {
        if ((stateId != null && countryId == 12)|| (guardianStateId !=null && guardianCountryId == 12)) {
            _getCityList(1);
        }
    }, [stateId,guardianStateId]);

    // clearing inputs errors and updating the value to parent component
    useEffect(() => {
        setNameError('');
        _updateNominee();
    }, [name]);

    useEffect(() => {
        setRelationIdError('');
        _updateNominee();
    }, [relationId]);

    useEffect(() => {
        setDocumentIdError('')
        _updateNominee();
    }, [documentId]);

    useEffect(() => {
        setGuardianCountryIdError('')
        _updateNominee();
    }, [guardianCountryId]);

    useEffect(() => {
        setAllocationError('');
        _updateNominee();
    }, [allocation]);

    useEffect(() => {
        setGuardianDocumentIdError('');
        _updateNominee();
    }, [guardianDocumentId]);

    useEffect(() => {
        setDocumentNameError('');
        _updateNominee();
    }, [documentName]);

    useEffect(() => {
        setGuardianDocumentNameError('');
        _updateNominee();
    }, [guardianDocumentName]);

    useEffect(() => {
        setEmailError('');
        _updateNominee();
    }, [email]);

    useEffect(() => {
        setGuardianEmailError('');
        _updateNominee();
    }, [guardianEmail]);

    useEffect(() => {
        setPhoneError('');
        _updateNominee();
    }, [phone]);

    useEffect(() => {
        setGuardianPhoneError('');
        _updateNominee();
    }, [guardianPhone]);

    useEffect(() => {
        setDateOfBirthError('');
        _updateNominee();
    }, [dateOfBirth]);

    useEffect(() => {
        setGuardianNameError('');
        _updateNominee();
    }, [guardianName]);


    useEffect(() => {
        _updateNominee();
    }, [guardianRelationId]);

    useEffect(() => {
        setPanNumberError('');
        _updateNominee();
    }, [panNumber]);

    useEffect(() => {
        setCountryIdError('');
        _updateNominee();
    }, [countryId]);

    useEffect(() => {
        setGuardianCountryIdError('');
        _updateNominee();
    }, [guardianCountryId]);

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
        setGuardianCityIdError('');
        _updateNominee();
    }, [guardianCityId]);

    useEffect(() => {
        setGuardianCityNameError('');
        _updateNominee();
    }, [guardianCityName]);

    useEffect(() => {
        setGuardianPincodeError('');
        _updateNominee();
    }, [guardianPincode]);

    useEffect(() => {
        setPincodeError('');
        _updateNominee();
    }, [pincode]);

    // E7: Pincode auto-populate for adult nominee address (India only)
    useEffect(() => {
        if (countryId == 12 && /^[1-9][0-9]{5}$/.test(pincode)) {
            _lookupPincode(pincode, 'adult');
        }
    }, [pincode]);

    // E7: Pincode auto-populate for guardian address (India only)
    useEffect(() => {
        if (guardianCountryId == 12 && /^[1-9][0-9]{5}$/.test(guardianPincode)) {
            _lookupPincode(guardianPincode, 'guardian');
        }
    }, [guardianPincode]);


    useEffect(() => {
        setNomineeErrors(props.error[props.index] == undefined ? {} : props.error[props.index]);
    }, [props.error]);

    //handling phone inputs
    const _handlePhone = (value, type) => {
        console.log('type::', type);
        console.log('value:', value);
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

    useEffect(() => {
    const [day, month, year] = dateOfBirth.split('-').map(Number);
    const dob = new Date(year, month - 1, day); // JS months are 0-based

    const today = new Date();
    const adultDate = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());

        if (dob > adultDate) {
            setIsMinor(true);
        } else {
            setIsMinor(false);
        }
    },[dateOfBirth]);

    useEffect(() => {
        const pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}/;
       
        if (Object.keys(nomineeErrors).length == 0) {
            setNameError('');
            setRelationIdError('');
            setAllocationError('');
            setDateOfBirthError('');
            setDocumentIdError('');
            setDocumentNameError('');
            setGuardianDocumentIdError('');
            setPhoneError('');
            setGuardianPhoneError('');
            setGuardianEmailError('');
            setEmailError('');
            setGuardianCountryIdError('');
            setGuardianDocumentNameError('');
            setCountryIdError('');
            setGuardianCountryIdError('');
            setGuardianAddressline1Error('');
            setAddressline1Error('');
            setStateIdError('');
            setStateNameError('');
            setGuardianStateIdError('');
            setGuardianStateNameError('');
            setCityIdError('');
            setGuardianCityIdError('');
            setGuardianCityNameError('');
            setPincodeError('');
            setGuardianPincodeError('');
            setGuardianNameError('');
            setGuardianRelationIdError('');
            setPanNumberError('');
        } else if (nomineeErrors != undefined) {
            if (nomineeErrors.name) {
                setNameError(nomineeErrors.name);
                nameRef.current.focus();
            } else if (nomineeErrors.relationId) {
                setRelationIdError(nomineeErrors.relationId);
            } else if (nomineeErrors.allocation) {
                setAllocationError(nomineeErrors.allocation);
                allocationRef.current.focus();
            } else if (nomineeErrors.dateofbirth) {
                setDateOfBirthError(nomineeErrors.dateofbirth);
                // dateOfBirthRef.current.focus();
            }

            if (isMinor == true) {
                if (nomineeErrors.guardianname) {
                    setGuardianNameError(nomineeErrors.guardianname);
                    guardianNameRef.current.focus();
                } else if (nomineeErrors.guardianrelationid) {
                    setGuardianRelationIdError(nomineeErrors.guardianrelationid);
                    // } else if (nomineeErrors.panNumber) {
                    //     setPanNumberError(nomineeErrors.panNumber);
                } else if (nomineeErrors.guardiandocumentid) {
                    setGuardianDocumentIdError(nomineeErrors.guardiandocumentid);
                } else if (nomineeErrors.guardiandocumentname) {
                    setGuardianDocumentNameError(nomineeErrors.guardiandocumentname);
                    guardianDocumentNameRef.current.focus();
                } else if (nomineeErrors.guardianphone) {
                    setGuardianPhoneError(nomineeErrors.guardianphone)
                    guardianPhoneRef.current.blur();
                } else if (nomineeErrors.guardianemailid) {
                    setGuardianEmailError(nomineeErrors.guardianemailid);
                    guardianEmailRef.current.blur();
                } else if (nomineeErrors.guardiancountryid) {
                    setGuardianCountryIdError(nomineeErrors.guardiancountryid);
                } else if (nomineeErrors.guardianaddressline) {
                    setGuardianAddressline1Error(nomineeErrors.guardianaddressline);
                    guardianAddressline1Ref.current.blur();
                } else if (nomineeErrors.guardianstateid) {
                    setGuardianStateIdError(nomineeErrors.guardianstateid);
                } else if (nomineeErrors.graudianstatename) {
                    setGuardianStateNameError(nomineeErrors.graudianstatename);
                } else if (nomineeErrors.guardiancityid) {
                    setGuardianCityIdError(nomineeErrors.guardiancityid);
                } else if (nomineeErrors.guardiancityname) {
                    setGuardianCityNameError(nomineeErrors.guardiancityname);
                } else if (nomineeErrors.guardianpincode) {
                    setGuardianPincodeError(nomineeErrors.guardianpincode);
                }
            } else {
                if (nomineeErrors.documentid) {
                    setDocumentIdError(nomineeErrors.documentid);
                } else if (nomineeErrors.documentname) {
                    setDocumentNameError(nomineeErrors.documentname);
                    documentNameRef?.current.focus();
                } else if (nomineeErrors.phonenumber) {
                    setPhoneError(nomineeErrors.phonenumber)
                    phoneRef.current.blur();
                } else if (nomineeErrors.emailid) {
                    setEmailError(nomineeErrors.emailid);
                    emailRef.current.blur();
                } else if (nomineeErrors.countryid) {
                    setCountryIdError(nomineeErrors.countryid);
                } else if (nomineeErrors.addressline) {
                    setAddressline1Error(nomineeErrors.addressline);
                } else if (nomineeErrors.stateid) {
                    setStateIdError(nomineeErrors.stateid);
                } else if (nomineeErrors.statename) {
                    setStateNameError(nomineeErrors.statename);
                } else if (nomineeErrors.cityid) {
                    setCityIdError(nomineeErrors.cityid);
                } else if (nomineeErrors.cityname) {
                    setCityNameError(nomineeErrors.cityname);
                } else if (nomineeErrors.nomineepincode) {
                    setPincodeError(nomineeErrors.nomineepincode);
                }
            }

        }
    }, [nomineeErrors]);

    // update nominee to send data back to the parent file
    const _updateNominee = () => {
        let data = {
            name: name,
            dateofbirth: dateOfBirth,
            allocation: allocation,
            relationId: relationId,
            documentid: documentId,
            documentname: documentName,
            guardiandocumentid: guardianDocumentId,
            guardiandocumentname: guardianDocumentName,
            isMinor: isMinor,
            guardianname: guardianName,
            guardianrelationid: guardianRelationId,
            pan_number: panNumber,
            contact_detail:{
           phonenumber: phone,
            country_code: '+91',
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
             country_code: '+91',
            guardianemailid: guardianEmail,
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


    //handling date of birth of minor 
    const _handleUpdateDOB = (type, data) => {
        setDateOfBirthError('');
        setDateOfBirth(data.string);

        let age = _getAge(data.date);  // checking minor status
        if (age < 18) {
            setIsMinor(true);
        } else {
            setIsMinor(false);
        }
    }

    // handling relation dropdown data
    const _handleDropdown = (id, status, type, name) => {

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

    // handling deleting nominee
    const _handleDelete = (index) => {
        props.onDelete(index);
        setAllocationError('');
        setRelationIdError('');
        setDateOfBirthError('');
        setDocumentIdError('');
        setGuardianDocumentIdError('');
        setDocumentNameError('');
        setGuardianNameError('');
        setPhoneError('');
        setGuardianPhoneError('');
        setEmailError('');
        setGuardianEmailError('');
        setCountryIdError('');
        setGuardianCountryIdError('');
        setAddressline1Error('');
        setGuardianAddressline1Error('');
        setStateIdError('');
        setGuardianStateIdError('');
        setGuardianStateNameError('');
        setCityIdError('');
        setGuardianCityIdError('');
        setPincodeError('');
        setGuardianPincodeError('');
        setGuardianNameError('');
        setGuardianRelationIdError('');
        setPanNumberError('');
    }


    // E7: Lookup pincode and auto-populate state/city for nominee address
    // Always overwrite on a valid 6-digit pincode — pincode is the geographic
    // source of truth, so changing it implies any prior state/city is stale.
    const _lookupPincode = async (pincodeValue, type) => {
        try {
            let response = await Service(false, 'general/pincode-lookup', { pincode: pincodeValue });
            if (response?.status === true && response?.data) {
                const { state_id, state_name, city_id, city_name } = response.data;
                if (type === 'adult') {
                    setStateId(state_id);
                    setStateName(state_name);
                    setCityId(city_id);
                    setCityName(city_name);
                } else if (type === 'guardian') {
                    setGuardianStateId(state_id);
                    setGuardianStateName(state_name);
                    setGuardianCityId(city_id);
                    setGuardianCityName(city_name);
                }
            }
        } catch (error) {
            // Silently fail — user can still select manually
        }
    };

    // API - api to get the cities list
    const _getCityList = async (type) => {
        console.log('type:---',type, stateId);
        
        let api = 'general/cities';
        let isGet = false;
        let params = { state_id: type == 1 ? (isMinor == true)? guardianStateId: stateId : null };

        try {
            if (type == 1) {
                setCityData([]);
                // setCitiesLoader(true);
            }
            var response = await Service(isGet, api, params);
            // console.log(api,'response:::', response, params);

            if (response.status_code == 200) {
                let data = response.data;
                let cities_data = data.map(({ name, ...rest }) => ({ display_name: name, ...rest }));
                // console.log('cities_data:::', cities_data);

                if (type == 1) {
                    setCityData(cities_data);
                    //  setCitiesLoader(false);
                }
            } else {
                Toast.show({ type: 'failure', text1: response.message })
            };
        } catch (error) {
            // console.log(api + ' error |', error);
        }
    };

    return (
        <Fragment>
            <View style={[Styles.rowSpaceCenter, Styles.marginBottom4]}>
                <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize16, Styles.lineHeight24]}>
                    Nominee {props.index + 1}
                </Text>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => _handleDelete(props.index)}>
                    <Icon name={'delete'}
                        size={CONSTANTS.Width24}
                        color={COLORS.ERR_RED} />
                </TouchableOpacity>
            </View>
            <Text style={[Styles.manropeRegular, Styles.colorCarbonGrey, Styles.fontSize14, Styles.lineHeight24]}>
                Enter the nominee details below
            </Text>
            <View style={[Styles.marginTop8, Styles.padding16, Styles.borderWidth1, Styles.borderColorPaleGrey, Styles.boxShadow, Styles.borderRadius16]}>

                {/* nominee name input */}
                <CustomTextInput label='Name'
                    value={name}
                    error={nameError}
                    inputRef={nameRef}
                    isMandatory={true}
                    keyboardType={'default'}
                    returnKeyType={'done'}
                    placeHolder='John Honai'
                    autoCapitalize={'words'}
                    onSubmitEditing={() => nameRef.current.blur()}
                    onChangeText={val => setName(val)} />

                {/* account type */}
                <DropdownList name={'Relation'}
                    label={'Choose the relation'}
                    error={relationIdError}
                    isMandatory={true}
                    data={props?.general_data?.kyc_relationship}
                    selectedId={relationId}
                    onSelect={(id, status) => {
                        _handleDropdown(id, status, 1);
                    }} />
                {/* allocation input */}
                <CustomTextInput label='Percentage'
                    value={allocation}
                    error={allocationError.length > 0 ? allocationError : allocationMismatch == true ? "Total allocations must be 100%" : ''}
                    inputRef={allocationRef}
                    isMandatory={true}
                    keyboardType={'number-pad'}
                    returnKeyType={'done'}
                    maxLength={3}
                    placeHolder='Enter the percentage'
                    onSubmitEditing={() => allocationRef.current.blur()}
                    onChangeText={val => {
                        setAllocation(val);
                        props.handleAllocationMismatch();
                    }} />

                {/* date of birth */}
                <CustomDatePicker label='Date of birth'
                    value={dateOfBirth}
                    error={dateOfBirthError}
                    inputRef={dateOfBirthRef}
                    isMandatory={true}
                    editable={false}
                    icon={'calendar'}
                    placeHolder='DD-MM-YYYY'
                    maxDate={maxDate}
                    onConfirm={_handleUpdateDOB} />




                {/* if nominee is minor need guardian details */}
                {
                    (isMinor == true) ?
                        <Fragment>
                            <View style={[Styles.marginBottom8]}>
                                <Text style={[Styles.manropeRegular, Styles.colorGunSmokeGrey, Styles.fontSize14, Styles.lineHeight24]}>
                                    Since the nominee is under 18 years old, you must submit the nominee guardian's ID proofs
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
                                placeHolder='John Honai'
                                autoCapitalize={'words'}
                                onSubmitEditing={() => guardianNameRef.current.blur()}
                                onChangeText={val => setGuardianName(val)} />

                            {/* account type */}
                            <DropdownList name={'Relation'}
                                label={'Choose the relation'}
                                error={guardianRelationIdError}
                                isMandatory={true}
                                data={props?.general_data?.nominee_minor_relation}
                                selectedId={guardianRelationId}
                                onSelect={(id, status) => {
                                    _handleDropdown(id, status, 2);
                                }} />

                            <DropdownList name={'Select Identity document'}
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
                                <CustomTextInput label='Identity document number'
                                    value={guardianDocumentName}
                                    error={guardianDocumentNameError}
                                    inputRef={guardianDocumentNameRef}
                                    isMandatory={true}
                                    keyboardType={'default'}
                                    returnKeyType={'done'}
                                    placeHolder='Enter document number'
                                    autoCapitalize={'characters'}
                                    onSubmitEditing={() => guardianPhoneRef.current.blur()}
                                    onChangeText={val => setGuardianDocumentName(val.toUpperCase())} />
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
                                                    disabled={guardianStateId == null || cityData.length == 0}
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
                                        maxLength={guardianCountryId == 12 ? 6 : 20}
                                        keyboardType="numeric"
                                        returnKeyType={'done'}
                                        placeHolder={guardianCountryId == 12 ? 'Enter your Pincode' : 'Enter your Zipcode'}
                                        onSubmitEditing={() => guardianPincodeRef.current.blur()}
                                        onChangeText={val => {
                                            setGuardianPincode(val);
                                        }} />
                                </>
                            }

                        </Fragment>
                        :
                        <Fragment>
                            <DropdownList name={'Select Identity document'}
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
                                <CustomTextInput label='Identity document number'
                                    value={documentName}
                                    error={documentNameError}
                                    inputRef={documentNameRef}
                                    isMandatory={true}
                                    keyboardType={'default'}
                                    returnKeyType={'done'}
                                    placeHolder='Enter document number'
                                    autoCapitalize={'characters'}
                                    onSubmitEditing={() => documentNameRef.current.blur()}
                                    onChangeText={val => setDocumentName(val.toUpperCase())} />
                            }

                            <PhoneTextInput label={'Mobile number'}
                                 value={phone}
                                isMandatory={true}
                                editable={true}
                                inputRef={phoneRef}
                                phone_country_code={false}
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

                            {/* E8: Same as customer address toggle */}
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
                                        maxLength={countryId == 12 ?6: 20}
                                        keyboardType="numeric"
                                        returnKeyType={'done'}
                                        placeHolder={countryId == 12 ? 'Enter your Pincode' : 'Enter your Zipcode'}
                                        onSubmitEditing={() => pincodeRef.current.blur()}
                                        onChangeText={val => {
                                            setPincode(val);
                                        }} />
                                </>
                            }

                        </Fragment>
                }
            </View >

        </Fragment >
    )
}