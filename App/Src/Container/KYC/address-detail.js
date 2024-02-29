/*
 *   File : address-detail.js
 *   Author URI : https://evoqins.com
 *   Description : address details screen
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef, Fragment } from "react";
import { View, Text, KeyboardAvoidingView, ScrollView, Platform, StatusBar, TouchableOpacity, ActivityIndicator, Keyboard } from 'react-native'
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { PrimaryButton } from "../../Components/Button";
import { AmountTextInput, CountriesDropdown, CustomTextInput, RadioGroup } from "../../Components/FormElement";
import { CustomNavBar } from "../../Components/Header";
import { KYCStepsCard } from "../../Components/Card";
import { DropdownList } from "../../Components/FormElement";
import { Store } from "../../../Store";
import { Service } from "../../../Service";
import { _getSignupProgress } from "../../../Helper";
import { ToastView } from "../../Components/Toast";

const YES_NO_DATA = [
    {
        id: 1,
        display_name: 'Yes',
    },
    {
        id: 2,
        display_name: 'No'
    }
];

export default function AddressDetail() {

    // reference declaration
    const firstRun = useRef(true);
    const emailOtpRef = useRef();
    const aadharRef = useRef();
    const fatherNameRef = useRef();
    const motherNameRef = useRef();
    const addressline1Ref = useRef();
    const addressline2Ref = useRef();
    const stateRef = useRef();
    const cityRef = useRef();
    const pincodeRef = useRef();
    const annualIncomeRef = useRef();
    const corresAddressline1Ref = useRef();
    const corresAddressline2Ref = useRef();
    const corresStateRef = useRef();
    const corresCityRef = useRef();
    const corresPincodeRef = useRef();

    // navigation declaration
    const navigation = useNavigation();

    // useStates declaration
    const [apiLoader, setApiLoader] = useState(false);
    const [screenLoader, setScreenLoader] = useState(false);
    const [citiesLoader, setCitiesLoader] = useState(false);
    const [corresCitiesLoader, setCorresCitiesLoader] = useState(false);
    const [email, setEmail] = useState('');
    const [isEmailVerified, setIsEmailVerified] = useState(false);
    const [isKycCompleted, setIsKycCompleted] = useState(false);
    const [emailTimer, setEmailTimer] = useState(30);
    const [martialStatusData, setMartialStatusData] = useState(Store.getState().Reducer.GENERAL_DATA.marital_statuses);
    const [martialId, setMartialId] = useState(Store.getState().Reducer.GENERAL_DATA.marital_statuses[0].id);
    const [martialStatusError, setMartialStatusError] = useState('');
    const [citizenId, setCitizenId] = useState(YES_NO_DATA[0].id);
    const [citizenIdError, setCitizenIdError] = useState('');
    const [taxId, setTaxId] = useState(YES_NO_DATA[1].id);
    const [taxIdError, setTaxIdError] = useState('');
    const [taxPayerError, setTaxPayerError] = useState('');
    const [emailOtp, setEmailOtp] = useState('');
    const [emailOtpError, setEmailOtpError] = useState('');
    const [aadhar, setAadhar] = useState('');
    const [aadharError, setAadharError] = useState('');
    const [fatherName, setFatherName] = useState('');
    const [fatherNameError, setFatherNameError] = useState('');
    const [motherName, setMotherName] = useState('');
    const [motherNameError, setMotherNameError] = useState('');
    const [addressline1, setAddressline1] = useState('');
    const [addressline1Error, setAddressline1Error] = useState('');
    const [addressline2, setAddressline2] = useState('');
    const [addressline2Error, setAddressline2Error] = useState('');
    const [countries, setCountries] = useState([]);
    const [countryId, setCountryId] = useState(251);     // assigned india as default, 251 is india id hardcoded in the backend
    const [countryError, setCountryError] = useState('');

    const [states, setStates] = useState([]);
    const [stateId, setStateId] = useState(null);
    const [stateIdError, setStateIdError] = useState('');
    const [state, setState] = useState('');
    const [stateError, setStateError] = useState('');
    const [cities, setCities] = useState([]);
    const [cityId, setCityId] = useState(null);
    const [cityIdError, setCityIdError] = useState('');
    const [city, setCity] = useState('');
    const [cityError, setCityError] = useState('');

    const [pincode, setPincode] = useState('');
    const [pincodeError, setPincodeError] = useState('');
    const [incomeSourceData, setIncomeSourceData] = useState(Store.getState().Reducer.GENERAL_DATA.source_of_wealths);
    const [incomeSource, setIncomeSource] = useState(null);
    const [incomeSourceError, setIncomeSourceError] = useState('');
    const [annualIncome, setAnnualIncome] = useState('');
    const [annualIncomeError, setAnnualIncomeError] = useState('');
    const [occupationData, setOccupationData] = useState(Store.getState().Reducer.GENERAL_DATA.occupation);
    const [occupation, setOccupation] = useState(null);
    const [occupationError, setOccupationError] = useState('');
    const [differentAddress, setDifferentAddress] = useState(false);
    const [corresAddressline1, setCorresAddressline1] = useState('');
    const [corresAddressline1Error, setCorresAddressline1Error] = useState('');
    const [corresAddressline2, setCorresAddressline2] = useState('');
    const [corresAddressline2Error, setCorresAddressline2Error] = useState('');
    const [corresCountryId, setCorresCountryId] = useState(251);     // assigned india as default, 251 is india id hardcoded in the backend
    const [corresCountryError, setCorresCountryError] = useState('');

    const [corresStateId, setCorresStateId] = useState(null);
    const [corresStateIdError, setCorresStateIdError] = useState('');
    const [corresState, setCorresState] = useState('');
    const [corresStateError, setCorresStateError] = useState('');
    const [corresCities, setCorresCities] = useState([]);
    const [corresCityId, setCorresCityId] = useState(null);
    const [corresCityIdError, setCorresCityIdError] = useState('');
    const [corresCity, setCorresCity] = useState(null);
    const [corresCityError, setCorresCityError] = useState('');
    const [corresPincode, setCorresPincode] = useState('');
    const [corresPincodeError, setCorresPincodeError] = useState('');

    // cities list
    useEffect(() => {
        if (stateId != null && countryId == 251) {
            _getCities(1);
        }
    }, [stateId]);

    useEffect(() => {
        if (corresStateId != null && corresCountryId == 251) {
            _getCities(2);
        }
    }, [corresStateId]);

    // email timer
    useEffect(() => {
        if (emailTimer > 0) {
            setTimeout(() => {
                setEmailTimer(emailTimer - 1);
            }, 1000);
        }
    }, [emailTimer]);

    useEffect(() => {
        if (firstRun.current == true) {
            firstRun.current = false
            return;
        }
        if (differentAddress == false) {
            _clearCorresAddress();
        }
    }, [differentAddress]);

    useEffect(() => {
        const subscribe = navigation.addListener('focus', async () => {
            await _getCountries();
            _updateDetails();
        });
        return subscribe;
    }, [navigation]);

    // clearing errors
    useEffect(() => {
        setEmailOtpError('');
    }, [emailOtp]);

    useEffect(() => {
        setAadharError('');
    }, [aadhar]);

    useEffect(() => {
        setFatherNameError('');
    }, [fatherName]);

    useEffect(() => {
        setMotherNameError('');
    }, [motherName]);

    useEffect(() => {
        setAddressline1Error('');
    }, [addressline1]);

    useEffect(() => {
        setAddressline2Error('');
    }, [addressline2]);

    useEffect(() => {
        setStateError('');
    }, [state]);

    useEffect(() => {
        setCityError('');
    }, [city]);

    useEffect(() => {
        setPincodeError('');
    }, [pincode]);

    useEffect(() => {
        setCorresAddressline1Error('');
    }, [corresAddressline1]);

    useEffect(() => {
        setCorresAddressline2Error('');
    }, [corresAddressline2]);

    useEffect(() => {
        setCorresStateError('');
    }, [corresState]);

    useEffect(() => {
        setCorresCityError('');
    }, [corresCity]);

    useEffect(() => {
        setCorresPincodeError('');
    }, [corresPincode]);

    useEffect(() => {
        setAnnualIncomeError('');
    }, [annualIncome]);

    // updating signup progress details
    const _updateDetails = () => {
        let data = Store.getState().Reducer.SIGNUP_PROGRESS;
        // console.log('data |', data);
        if (data['status'] != 'OTP_REQUESTED') {
            setAadhar(data.aadhaar_card_number);
            setFatherName(data.father_name);
            setMotherName(data.mother_name);
            setMartialId(data.marital_status_id);
            let permanent_address = data.address.permanent_address;
            setAddressline1(permanent_address.address_line1);
            setAddressline2(permanent_address.address_line2);
            setCountryId(permanent_address.country_id);
            if (permanent_address.country_id == 251) {
                setStateId(permanent_address.state_id);
                setCityId(permanent_address.city_id);
            } else {
                setState(permanent_address.state);
                setCity(permanent_address.city);
            }
            setPincode(permanent_address.pincode);
            setDifferentAddress(!data.is_same_corresponding_address);
            if (data.is_same_corresponding_address == false) {
                let corresponding_address = data.address.corresponding_address;
                setCorresAddressline1(corresponding_address.address_line1);
                setCorresAddressline2(corresponding_address.address_line2);
                setCorresCountryId(corresponding_address.country_id);
                if (corresponding_address.country_id == 251) {
                    setCorresStateId(corresponding_address.state_id);
                    setCorresCityId(corresponding_address.city_id);
                } else {
                    setCorresState(corresponding_address.state);
                    setCorresCity(corresponding_address.city);
                }
                setCorresPincode(corresponding_address.pincode);
            }
            setCitizenId(data.is_indian_citizen == true ? 1 : 2);
            setTaxId(data.is_indian_tax_payer == true ? 1 : 2);
            setOccupation(data.occupation_id);
            setIncomeSource(data.income_source_id);
            setAnnualIncome(`${data.anual_income}`);
        }
        setEmail(data.email != null ? data.email : '');
        setIsEmailVerified(data.is_email_verified);
        setIsKycCompleted(data.is_kyc_compliant);
    };

    // clear the correspondance address
    function _clearCorresAddress() {
        setCorresAddressline1('');
        setCorresAddressline2('');
        setCorresCountryId(251);
        setCorresState('');
        setCorresStateId(null);
        setCorresCity('');
        setCorresCityId(null);
        setCorresPincode('');
    };

    // handling all the dropdowns
    const _handleDropdowns = (id, status, type) => {
        if (status == true) {
            if (type == 1) {
                setCountryId(id);
                setCountryError('');
                if (id != 251) {
                    setState('');
                    setCity('');
                }
            } else if (type == 2) {
                setStateId(id);
                setStateIdError('');

                // making city unselected everytime changing the state
                setCityId(null);
            } else if (type == 3) {
                setCityId(id);
                setCityIdError('');
            } else if (type == 4) {
                setCorresCountryId(id);
                setCorresCountryError('');
                if (id != 251) {
                    setCorresState('');
                    setCorresCity('');
                }
            } else if (type == 5) {
                setCorresStateId(id);
                setCorresStateIdError('');

                // making city unselected everytime changing the state
                setCorresCityId(null);
            } else if (type == 6) {
                setCorresCityId(id);
                setCorresCityIdError('');
            } else if (type == 7) {
                setOccupation(id);
                setOccupationError('');
            } else if (type == 8) {
                setIncomeSource(id);
                setIncomeSourceError('');
            }
        }
    };

    // validating 
    const _validateFields = () => {
        if (isEmailVerified == false) {
            if (/^\d{4}$/.test(emailOtp) == false) {
                setEmailOtpError('Invalid OTP');
                emailOtpRef.current.focus();
                return false;
            }
        }
        if (isKycCompleted == false) {
            if (/^\d{4}$/.test(aadhar) == false) {
                setAadharError('Invalid aadhaar');
                aadharRef.current.focus();
                return false;
            }
            if (/^[a-zA-Z ]+$/.test(fatherName) == false) {
                setFatherNameError('Father name cannot be empty');
                fatherNameRef.current.focus();
                return false;
            }
            if (/^[a-zA-Z ]+$/.test(motherName) == false) {
                setMotherNameError('Mother name cannot be empty');
                motherNameRef.current.focus();
                return false;
            }
        }
        if (/^[a-zA-Z0-9\s,.'-]{3,}$/.test(addressline1) == false) {
            setAddressline1Error('Address cannot be empty');
            addressline1Ref.current.focus();
            return false;
        }
        if (/^[a-zA-Z0-9\s,.'-]{3,}$/.test(addressline2) == false) {
            setAddressline2Error('Address cannot be empty');
            addressline2Ref.current.focus();
            return false;
        }
        if (countryId == null) {
            setCountryError('Country name is required');
            return false;
        }
        if (countryId == 251) {
            if (stateId == null) {
                Keyboard.isVisible() && Keyboard.dismiss(); //? dismiss keyBoard if its enabled
                setStateIdError('State name is required');
                return false;
            }
            if (cityId == null) {
                Keyboard.isVisible() && Keyboard.dismiss(); //? dismiss keyBoard if its enabled
                setCityIdError('City name is required');
                return false;
            }
        } else {
            if (state == '') {
                setStateError('State name is required');
                stateRef.current.focus();
                return false;
            }
            if (/^[a-zA-Z\- ]+$/.test(state) == false) {
                setStateError('Please enter a valid state');
                stateRef.current.focus();
                return false;
            }
            if (city == '') {
                setCityError('City name is required ');
                cityRef.current.focus();
                return false;
            }
            if (/^[a-zA-Z\- ]+$/.test(city) == false) {
                setCityError('Please enter a valid city');
                cityRef.current.focus();
                return false;
            }
        }
        if (countryId == 251) {
            if (/^[1-9][0-9]{5}$/.test(pincode) == false) {
                setPincodeError('Enter a valid pincode');
                pincodeRef.current.focus();
                return false;
            }
        } else {
            if (/^[1-9][0-9]{4}$/.test(pincode) == false) {
                setPincodeError('Enter a valid zipcode');
                pincodeRef.current.focus();
                return false;
            }
        }
        // if (countryId == 251 ? /^[1-9][0-9]{5}$/.test(pincode) == false : /^[1-9][0-9]{4}$/.test(pincode) == false) {
        //     setPincodeError(countryId == 251 ? 'Enter pincode' : 'Enter zipcode');
        //     pincodeRef.current.focus();
        //     return false;
        // }
        if (differentAddress == true) {
            if (/^[a-zA-Z0-9\s,.'-]{3,}$/.test(corresAddressline1) == false) {
                setCorresAddressline1Error('Address line 1 cannot be empty');
                corresAddressline1Ref.current.focus();
                return false;
            }
            if (/^[a-zA-Z0-9\s,.'-]{3,}$/.test(corresAddressline2) == false) {
                setCorresAddressline2Error('Address line 2 cannot be empty');
                corresAddressline2Ref.current.focus();
                return false;
            }
            if (corresCountryId == null) {
                setCorresCountryError('Country name is required');
                return false;
            }
            if (corresCountryId == 251) {
                if (corresStateId == null) {
                    Keyboard.isVisible() && Keyboard.dismiss(); //? dismiss keyBoard if its enabled
                    setCorresStateIdError('State name is required');
                    
                    return false;
                }
                if (corresCityId == null) {
                    Keyboard.isVisible() && Keyboard.dismiss(); //? dismiss keyBoard if its enabled
                    setCorresCityIdError('City name is required');
                    return false;
                }
            } else {
                if (corresState == '') {
                    setCorresStateError('State name is required');
                    corresStateRef.current.focus();
                    return false;
                }
                if (/^[a-zA-Z\- ]+$/.test(corresState) == false) {
                    setCorresStateError('Please enter a valid state');
                    corresStateRef.current.focus();
                    return false;
                }
                if (corresCity == '') {
                    setCorresCityError('City name is required');
                    corresCityRef.current.focus();
                    return false;
                }
                if (/^[a-zA-Z\- ]+$/.test(corresCity) == false) {
                    setCorresCityError('Please enter a valid city');
                    corresCityRef.current.focus();
                    return false;
                }
            }
            if (corresCountryId == 251) {
                if (/^[1-9][0-9]{5}$/.test(corresPincode) == false) {
                    setCorresPincodeError('Enter a valid pincode');
                    corresPincodeRef.current.focus();
                    return false;
                }
            } else {
                if (/^[1-9][0-9]{4}$/.test(corresPincode) == false) {
                    setCorresPincodeError('Enter a valid zipcode');
                    corresPincodeRef.current.focus();
                    return false;
                }
            }
            // if (corresCountryId == 251 ? /^[1-9][0-9]{5}$/.test(corresPincode) == false : /^[1-9][0-9]{4}$/.test(corresPincode) == false) {
            //     setCorresPincodeError(countryId == 251 ? 'Enter pincode' : 'Enter zipcode');
            //     corresPincodeRef.current.focus();
            //     return false;
            // }
        }
        if (occupation == null) {
            Keyboard.isVisible() && Keyboard.dismiss(); //? dismiss keyBoard if its enabled
            setOccupationError('Occupation is required');
            return false;
        }
        if (incomeSource == null) {
            Keyboard.isVisible() && Keyboard.dismiss(); //? dismiss keyBoard if its enabled
            setIncomeSourceError('Source of income is required');
            return false;
        }

        if (annualIncome.length == 0) {
            setAnnualIncomeError('Annual income cannot be empty');
            annualIncomeRef.current.focus();
            return false;
        }
        if (annualIncome == 0) {
            setAnnualIncomeError('Annual income cannot be empty');
            annualIncomeRef.current.focus();
            return false;
        }
        if (/^[0-9]{4,45}$/.test(annualIncome) == false) {
            setAnnualIncomeError('Annual income should have atleast 4 digit');
            annualIncomeRef.current.focus();
            return false;
        }
        return true;
    };

    // API - handling primary button and api to save the details
    const _handlePrimaryButton = async () => {
        const is_valid = _validateFields();

        if (is_valid == true) {
            let permanent_address = {};
            permanent_address.address_line1 = addressline1;
            permanent_address.address_line2 = addressline2;
            permanent_address.country_id = countryId;
            permanent_address.pincode = pincode;
            if (countryId == 251) {
                permanent_address.state_id = stateId;
                permanent_address.city_id = cityId;
            } else {
                permanent_address.state_name = state;
                permanent_address.city = city;
            }

            let corresponding_address = {};
            if (differentAddress == true) {
                corresponding_address.address_line1 = corresAddressline1;
                corresponding_address.address_line2 = corresAddressline2;
                corresponding_address.country_id = corresCountryId;
                corresponding_address.pincode = corresPincode;
                if (corresCountryId == 251) {
                    corresponding_address.state_id = corresStateId;
                    corresponding_address.city_id = corresCityId;
                } else {
                    corresponding_address.state_name = corresState;
                    corresponding_address.city = corresCity;
                }
            }

            let api = 'kyc/verify-personal-data';
            let isGet = false;
            let params = {
                email_otp: isEmailVerified == false ? emailOtp : null,
                marital_status_id: martialId,
                is_same_corresponding_address: !differentAddress,
                is_indian_citizen: citizenId == 1 ? true : false,
                // is_indian_tax_payer: taxId == 1 ? true : false,
                is_indian_tax_payer: true,
                occupation_id: occupation,
                income_source_id: incomeSource,
                annual_income: annualIncome,
                address: {
                    permanent_address: permanent_address,
                    corresponding_address: corresponding_address
                },
                country_code: null,
                reference_proof_id: null,
                tax_reference_number: null,
                tax_country_id: null
            }

            if (isKycCompleted == false) {
                params.aadhaar_card_number = aadhar;
                params.father_name = fatherName;
                params.mother_name = motherName;
            }

            try {
                Keyboard.dismiss();
                setApiLoader(true);
                var response = await Service(isGet, api, params);
                // console.log(api + ' response |', response, params);
                if (response.status_code == 200) {
                    await _getSignupProgress();
                    navigation.navigate('bankDetail');
                } else {
                    Toast.show({ type: 'failure', text1: response.message })
                }
                setApiLoader(false);
            } catch (error) {
                setApiLoader(false);
                console.log(api + 'error |', error);
            }
        }
    };

    // API - api to get the countries list
    const _getCountries = async () => {
        let api = 'general/countries';
        let isGet = true;
        let params = null;

        try {
            setScreenLoader(true);
            var response = await Service(isGet, api, params);
            // console.log(api + ' response |', JSON.stringify(response));
            if (response.status_code == 200) {
                let data = response.data.countries_for_address;
                setCountries(data);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            // setScreenLoader(false);
            _getStates();
        } catch (error) {
            console.log(api + ' error |', error);
            setScreenLoader(false);
        }
    };

    // API - api to get the states list
    const _getStates = async () => {
        let api = 'general/states';
        let isGet = true;
        let params = null;

        try {
            setScreenLoader(true);
            var response = await Service(isGet, api, params);
            // console.log(api + ' response |', response);
            if (response.status_code == 200) {
                let data = response.data;
                let states_data = data.map(({ name, ...rest }) => ({ display_name: name, ...rest }));
                setStates(states_data);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setScreenLoader(false);
        } catch (error) {
            console.log(api + ' error |', error);
            setScreenLoader(false);
        }
    };

    // API - api to get the cities list
    const _getCities = async (type) => {
        let api = 'general/cities';
        let isGet = false;
        let params = { state_id: type == 1 ? stateId : corresStateId };

        try {
            if (type == 1) {
                setCities([]);
                setCitiesLoader(true);
            } else {
                setCorresCities([]);
                setCorresCitiesLoader(true);
            }
            var response = await Service(isGet, api, params);
            if (response.status_code == 200) {
                let data = response.data;
                let cities_data = data.map(({ name, ...rest }) => ({ display_name: name, ...rest }));
                if (type == 1) {
                    setCities(cities_data);
                    setCitiesLoader(false);
                } else {
                    setCorresCities(cities_data);
                    setCorresCitiesLoader(false);
                }
            } else {
                Toast.show({ type: 'failure', text1: response.message })
            };
        } catch (error) {
            // console.log(api + ' error |', error);
        }
    };

    // API - api to resend the otp
    const _handleResendOtp = async () => {
        setEmailTimer(30);
        let api = 'kyc/resend-otp';
        let isGet = false;
        let params = { email: email }

        try {
            var response = await Service(isGet, api, params);

            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: 'OTP sent successfully' });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            // console.log(api + ' error |', error);
        }
    };

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'}
                backgroundColor={COLORS.WHITE} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexOne]}>

                {/* navigation bar */}
                <View style={[Styles.paddingHorizontal16]}>
                    <CustomNavBar navigationEnabled={true}
                        title={'Account setup'}
                        rightIcon={null} />
                </View>

                {
                    screenLoader == true ? (
                        <View style={[Styles.flexOne, Styles.center]}>
                            <ActivityIndicator size={'small'}
                                color={COLORS.PRIMARY_COLOR} />
                        </View>
                    ) : (
                        <View style={[Styles.flexOne]}>
                            <ScrollView style={[Styles.flexOne, Styles.paddingHorizontal16]}
                                keyboardShouldPersistTaps={'always'}
                                bounces={false}
                                showsVerticalScrollIndicator={false}
                                contentContainerStyle={[Styles.flexGrowOne]}
                                overScrollMode={'never'}>


                                {/* progress indicator */}
                                <KYCStepsCard step={2}
                                    isKycCompleted={isKycCompleted} />

                                {
                                    isEmailVerified == false &&
                                    <Fragment>
                                        <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize16, Styles.lineHeight24]}>
                                            OTP verification
                                        </Text>

                                        <View style={[Styles.marginTop4, Styles.marginBottom16]}>
                                            <Text style={[Styles.manropeRegular, Styles.colorGunSmokeGrey, Styles.fontSize14, Styles.lineHeight24]}>
                                                Please check your email for OTP.
                                            </Text>
                                        </View>
                                    </Fragment>
                                }
                                {/* Email otp */}
                                {
                                    isEmailVerified == false &&
                                    <CustomTextInput label='Email OTP'
                                        text={'Resend OTP'}
                                        onPressText={_handleResendOtp}
                                        value={emailOtp}
                                        error={emailOtpError}
                                        inputRef={emailOtpRef}
                                        maxLength={4}
                                        isMandatory={true}
                                        keyboardType="numeric"
                                        returnKeyType={isKycCompleted == true ? 'done' : 'next'}
                                        placeHolder='5812'
                                        disableButton={emailTimer != 0}
                                        onSubmitEditing={() => isKycCompleted == true ? emailOtpRef.current.blur() : aadharRef.current.focus()}
                                        onChangeText={val => {
                                            setEmailOtp(val);
                                        }} />
                                }

                                {
                                    isKycCompleted == false &&
                                    <Fragment>
                                        {/* 4 digit aadhaar */}
                                        <CustomTextInput label='Last 4 digit of your aadhaar'
                                            value={aadhar}
                                            error={aadharError}
                                            inputRef={aadharRef}
                                            maxLength={4}
                                            isMandatory={true}
                                            keyboardType="numeric"
                                            returnKeyType={'next'}
                                            placeHolder='5768'
                                            onSubmitEditing={() => fatherNameRef.current.focus()}
                                            onChangeText={val => {
                                                setAadhar(val);
                                            }} />

                                        {/* Father's name */}
                                        <CustomTextInput label="Father's full name"
                                            value={fatherName}
                                            error={fatherNameError}
                                            inputRef={fatherNameRef}
                                            isMandatory={true}
                                            keyboardType={'default'}
                                            returnKeyType={'next'}
                                            autoCapitalize={'words'}
                                            placeHolder="Enter father's name"
                                            onSubmitEditing={() => motherNameRef.current.focus()}
                                            onChangeText={val => {
                                                setFatherName(val);
                                            }} />

                                        {/* Mother's name */}
                                        <CustomTextInput label="Mother's full name"
                                            value={motherName}
                                            error={motherNameError}
                                            inputRef={motherNameRef}
                                            isMandatory={true}
                                            keyboardType={'default'}
                                            returnKeyType={'done'}
                                            autoCapitalize={'words'}
                                            placeHolder="Enter mother's name"
                                            onSubmitEditing={() => motherNameRef.current.blur()}
                                            onChangeText={val => {
                                                setMotherName(val);
                                            }} />
                                    </Fragment>
                                }

                                {/* Martial selection */}
                                <RadioGroup data={martialStatusData}
                                    isMandatory={true}
                                    label={'Martial status'}
                                    selectedId={martialId}
                                    error={martialStatusError}
                                    onChange={(id) => setMartialId(id)} />

                                {/* Permanent address */}
                                <View>
                                    <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.manropeBold, Styles.colorBlackTheme]}>
                                        Permanent Address
                                    </Text>
                                </View>

                                {/* Address line1 */}
                                <CustomTextInput label='Address line 1'
                                    value={addressline1}
                                    error={addressline1Error}
                                    inputRef={addressline1Ref}
                                    isMandatory={true}
                                    keyboardType={'default'}
                                    returnKeyType={'next'}
                                    autoCapitalize={'sentences'}
                                    placeHolder='Enter the address'
                                    onSubmitEditing={() => addressline2Ref.current.focus()}
                                    onChangeText={val => {
                                        setAddressline1(val);
                                    }} />

                                {/* Address line 2 */}
                                <CustomTextInput label='Address line 2'
                                    value={addressline2}
                                    error={addressline2Error}
                                    inputRef={addressline2Ref}
                                    isMandatory={true}
                                    keyboardType={'default'}
                                    returnKeyType={'done'}
                                    autoCapitalize={'sentences'}
                                    placeHolder='Enter the address'
                                    onSubmitEditing={() => addressline2Ref.current.blur()}
                                    onChangeText={val => {
                                        setAddressline2(val);
                                    }} />

                                {/* country selection */}
                                <CountriesDropdown name={'Country'}
                                    label={'Select your country'}
                                    error={countryError}
                                    isMandatory={true}
                                    data={countries}
                                    selectedId={countryId}
                                    onSelect={(id, status) => _handleDropdowns(id, status, 1)} />

                                {
                                    countryId != null && (
                                        countryId == 251 ? (
                                            <View>
                                                {/* Selection of state */}
                                                <DropdownList name={'State'}
                                                    label={'Select your state'}
                                                    error={stateIdError}
                                                    isMandatory={true}
                                                    data={states}
                                                    selectedId={stateId}
                                                    onSelect={(id, status) => _handleDropdowns(id, status, 2)} />
                                            </View>
                                        ) : (
                                            <View>
                                                {/* state input */}
                                                <CustomTextInput label='State'
                                                    value={state}
                                                    error={stateError}
                                                    inputRef={stateRef}
                                                    isMandatory={true}
                                                    keyboardType={'default'}
                                                    returnKeyType={'next'}
                                                    autoCapitalize={'sentences'}
                                                    placeHolder='Enter the state'
                                                    onSubmitEditing={() => cityRef.current.focus()}
                                                    onChangeText={val => {
                                                        setState(val);
                                                    }} />
                                            </View>
                                        )
                                    )
                                }

                                {
                                    countryId != null && (
                                        countryId == 251 ? (
                                            <View>
                                                {/* Selection of city */}
                                                <DropdownList name={'City'}
                                                    label={'Select your city'}
                                                    error={cityIdError}
                                                    isMandatory={true}
                                                    loader={citiesLoader}
                                                    disabled={stateId == null || cities.length == 0}
                                                    data={cities}
                                                    selectedId={cityId}
                                                    onSelect={(id, status) => _handleDropdowns(id, status, 3)} />
                                            </View>
                                        ) : (
                                            <View>
                                                {/* city inpput */}
                                                <CustomTextInput label='City'
                                                    value={city}
                                                    error={cityError}
                                                    inputRef={cityRef}
                                                    isMandatory={true}
                                                    keyboardType={'default'}
                                                    returnKeyType={'next'}
                                                    autoCapitalize={'sentences'}
                                                    placeHolder='Enter the city'
                                                    onSubmitEditing={() => pincodeRef.current.focus()}
                                                    onChangeText={val => {
                                                        setCity(val);
                                                    }} />
                                            </View>
                                        )
                                    )
                                }

                                {/* Enter pincode */}
                                <CustomTextInput label={countryId == 251 ? 'Pincode' : 'Zipcode'}
                                    value={pincode}
                                    error={pincodeError}
                                    inputRef={pincodeRef}
                                    isMandatory={true}
                                    maxLength={6}
                                    keyboardType="numeric"
                                    returnKeyType={'done'}
                                    placeHolder={countryId == 251 ? 'Enter your Pincode' : 'Enter your Zipcode'}
                                    onSubmitEditing={() => pincodeRef.current.blur()}
                                    onChangeText={val => {
                                        setPincode(val);
                                    }} />

                                {/* correspondence address */}
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => setDifferentAddress(!differentAddress)}
                                    // onPress={() => _handleDelete()}
                                    style={[Styles.rowCenter, Styles.paddingLeft4, Styles.marginBottom8]}>
                                    <Icon name={differentAddress == true ? 'box-checked' : 'box-unchecked'}
                                        size={CONSTANTS.Width24}
                                        color={COLORS.PRIMARY_COLOR}
                                        style={[Styles.marginRight8]} />
                                    <Text style={[Styles.manropeRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlackTheme]}>I have different correspondence  address</Text>
                                </TouchableOpacity>

                                {
                                    differentAddress == true &&
                                    <View>
                                        <CustomTextInput label='Address line 1'
                                            value={corresAddressline1}
                                            error={corresAddressline1Error}
                                            inputRef={corresAddressline1Ref}
                                            isMandatory={true}
                                            keyboardType={'default'}
                                            returnKeyType={'next'}
                                            placeHolder='Enter the address'
                                            onSubmitEditing={() => corresAddressline2Ref.current.focus()}
                                            onChangeText={val => {
                                                setCorresAddressline1(val);
                                            }} />

                                        <CustomTextInput label='Address line 2'
                                            value={corresAddressline2}
                                            error={corresAddressline2Error}
                                            inputRef={corresAddressline2Ref}
                                            isMandatory={true}
                                            keyboardType={'default'}
                                            returnKeyType={'done'}
                                            placeHolder='Enter the address'
                                            onSubmitEditing={() => corresAddressline2Ref.current.blur()}
                                            onChangeText={val => {
                                                setCorresAddressline2(val);
                                            }} />

                                        {/* correspondence address country selection */}
                                        <CountriesDropdown name={'Country'}
                                            label={'Select your country'}
                                            error={corresCountryError}
                                            isMandatory={true}
                                            data={countries}
                                            selectedId={corresCountryId}
                                            onSelect={(id, status) => _handleDropdowns(id, status, 4)} />

                                        {
                                            corresCountryId != null && (
                                                corresCountryId == 251 ? (
                                                    <View>
                                                        <DropdownList name={'State'}
                                                            label={'Select your state'}
                                                            error={corresStateIdError}
                                                            isMandatory={true}
                                                            data={states}
                                                            selectedId={corresStateId}
                                                            onSelect={(id, status) => _handleDropdowns(id, status, 5)} />

                                                        <DropdownList name={'City'}
                                                            label={'Select your city'}
                                                            error={corresCityIdError}
                                                            isMandatory={true}
                                                            loader={corresCitiesLoader}
                                                            disabled={corresStateId == null || corresCities.length == 0}
                                                            data={corresCities}
                                                            selectedId={corresCityId}
                                                            onSelect={(id, status) => _handleDropdowns(id, status, 6)} />
                                                    </View>

                                                ) : (
                                                    <View>
                                                        <CustomTextInput label='State'
                                                            value={corresState}
                                                            error={corresStateError}
                                                            inputRef={corresStateRef}
                                                            isMandatory={true}
                                                            keyboardType={'default'}
                                                            returnKeyType={'next'}
                                                            autoCapitalize={'sentences'}
                                                            placeHolder='Enter the state'
                                                            onSubmitEditing={() => corresCityRef.current.focus()}
                                                            onChangeText={val => {
                                                                setCorresState(val);
                                                            }} />

                                                        {
                                                            corresState != null &&
                                                            <CustomTextInput label='City'
                                                                value={corresCity}
                                                                error={corresCityError}
                                                                inputRef={corresCityRef}
                                                                isMandatory={true}
                                                                keyboardType={'default'}
                                                                returnKeyType={'next'}
                                                                autoCapitalize={'sentences'}
                                                                placeHolder='Enter the city'
                                                                onSubmitEditing={() => corresPincodeRef.current.focus()}
                                                                onChangeText={val => {
                                                                    setCorresCity(val);
                                                                }} />
                                                        }
                                                    </View>
                                                )
                                            )
                                        }

                                        <CustomTextInput label={corresCountryId == 251 ? 'Pincode' : 'Zipcode'}
                                            value={corresPincode}
                                            error={corresPincodeError}
                                            inputRef={corresPincodeRef}
                                            isMandatory={true}
                                            maxLength={6}
                                            keyboardType="numeric"
                                            returnKeyType={'done'}
                                            placeHolder={corresCountryId == 251 ? 'Enter your Pincode' : 'Enter your Zipcode'}
                                            onSubmitEditing={() => corresPincodeRef.current.blur()}
                                            onChangeText={val => {
                                                setCorresPincode(val);
                                            }} />
                                    </View>
                                }

                                <View>
                                    <Text style={[Styles.fontSize16, Styles.paddingTop20, Styles.lineHeight24, Styles.manropeBold, Styles.colorBlackTheme]}>Nationality, Tax and source</Text>
                                </View>

                                {/* citizen selection */}
                                <View style={[Styles.paddingTop16]}>
                                    <RadioGroup data={YES_NO_DATA}
                                        isMandatory={true}
                                        label={'Are you an Indian citizen'}
                                        selectedId={citizenId}
                                        error={citizenIdError}
                                        onChange={(id) => setCitizenId(id)} />
                                </View>

                                {/* tax selection */}
                                {/* <RadioGroup data={YES_NO_DATA}
                                    isMandatory={true}
                                    label={'Are you a tax-paying resident in any other country?'}
                                    selectedId={taxId}
                                    error={taxIdError}
                                    onChange={(id) => setTaxId(id)} /> */}

                                {/* Occupation input */}
                                <DropdownList name={'Occupation'}
                                    label={'Select your occupation'}
                                    error={occupationError}
                                    isMandatory={true}
                                    data={occupationData}
                                    selectedId={occupation}
                                    onSelect={(id, status) => _handleDropdowns(id, status, 7)} />

                                {/* Enter income source */}
                                <DropdownList name={'Source of income'}
                                    label={'Select your source of income'}
                                    error={incomeSourceError}
                                    isMandatory={true}
                                    data={incomeSourceData}
                                    selectedId={incomeSource}
                                    onSelect={(id, status) => _handleDropdowns(id, status, 8)} />

                                {/* Annual Income */}
                                <AmountTextInput label='Annual income'
                                    placeHolder='Enter your annual income'
                                    value={annualIncome}
                                    error={annualIncomeError}
                                    inputRef={annualIncomeRef}
                                    isMandatory={true}
                                    keyboardType={'number-pad'}
                                    maxLength={9}
                                    returnKeyType={'done'}
                                    onSubmitEditing={() => annualIncomeRef.current.blur()}
                                    onChangeText={(value) => {
                                        setAnnualIncome(value);
                                    }} />

                            </ScrollView>

                            {/* primary button */}
                            <View style={[Styles.marginBottom8, Styles.paddingHorizontal16]}>
                                <PrimaryButton label={'Continue'}
                                    type={2}
                                    loading={apiLoader}
                                    onPress={_handlePrimaryButton} />
                            </View>
                        </View>
                    )
                }
            </KeyboardAvoidingView>

            {/* toaster */}
            <ToastView />
        </SafeAreaView>
    )
} 