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
import { AmountTextInput, CountriesDropdown, CustomDatePicker, CustomTextInput, RadioGroup } from "../../Components/FormElement";
import { CustomNavBar } from "../../Components/Header";
import { KYCStepsCard } from "../../Components/Card";
import { DropdownList } from "../../Components/FormElement";
import { Store } from "../../../Store";
import { Service } from "../../../Service";
import { _getAge, _getSignupProgress, _getGeneralData } from "../../../Helper";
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

const POLITICALLY_EXPOSED = [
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

    const PROGRESS_DATA = Store.getState().Reducer.SIGNUP_PROGRESS;

    // reference declaration
    const firstRun = useRef(true);
    const fatherNameRef = useRef();
    const motherNameRef = useRef();
    const addressline1Ref = useRef();
    const addressline2Ref = useRef();
    const stateRef = useRef();
    const cityRef = useRef();
    const pincodeRef = useRef();
    const corresAddressline1Ref = useRef();
    const corresAddressline2Ref = useRef();
    const corresStateRef = useRef();
    const corresCityRef = useRef();
    const corresPincodeRef = useRef();
    const dateOfBirthRef = useRef();
    const birthPlaceRef = useRef();
    const taxProofNumberRef = useRef();
        const userNameRef = useRef();


    // navigation declaration
    const navigation = useNavigation();

    // useStates declaration
    const [apiLoader, setApiLoader] = useState(false);
    const [screenLoader, setScreenLoader] = useState(true);
    const [citiesLoader, setCitiesLoader] = useState(false);
    const [corresCitiesLoader, setCorresCitiesLoader] = useState(false);
    const [isKycCompleted, setIsKycCompleted] = useState(false);
            const [userName, setUserName] = useState('');
            const [userNameError, setUserNameError] = useState('');
    const [citizenId, setCitizenId] = useState(YES_NO_DATA[0].id);
    const [citizenIdError, setCitizenIdError] = useState('');
    const [maxDate, setMaxDate] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [dateOfBirthError, setDateOfBirthError] = useState('');
    const [minorStatus, setMinorStatus] = useState(false);
    const [titleData, setTitleData] = useState(Store.getState().Reducer.GENERAL_DATA.title);
    const [personsTitleId, setPersonsTitleId] = useState(null);
    const [personsTitleIdError, setPersonTitleIdError] = useState('');
    const [politicallyExposed, setPoliticallyExposed] = useState(POLITICALLY_EXPOSED[1].id);
    const [politicallyExposedError, setPoliticallyExposedError] = useState('');
    const [citizenCountry, setCitizenCountry] = useState(null);
    const [citizenCountryError, setCitizenCountryError] = useState('');
    const [nationalityId, setNationalityId] = useState(null);
    const [nationalityIdError, setNationalityIdError] = useState('');
    const [taxId, setTaxId] = useState(YES_NO_DATA[1].id);
    const [taxIdError, setTaxIdError] = useState('');
    const [taxProof, setTaxProof] = useState(Store.getState().Reducer.GENERAL_DATA.individual_identity_proof);
    const [taxProofId, setTaxProofId] = useState(null);
    const [taxProofIdError, setTaxProofIdError] = useState('');
    const [taxProofNumber, setTaxProofNumber] = useState('');
    const [taxProofNumberError, setTaxProofNumberError] = useState('');
    const [fatherName, setFatherName] = useState('');
    const [fatherNameError, setFatherNameError] = useState('');
    const [motherName, setMotherName] = useState('');
    const [motherNameError, setMotherNameError] = useState('');
    const [birthPlace, setBirthPlace] = useState('');
    const [birthPlaceError, setBirthPlaceError] = useState('');
    const [birthCountry, setBirthCountry] = useState(null);
    const [birthCountryError, setBirthCountryError] = useState('');
    const [addressline1, setAddressline1] = useState('');
    const [addressline1Error, setAddressline1Error] = useState('');
    const [addressline2, setAddressline2] = useState('');
    const [addressline2Error, setAddressline2Error] = useState('');
    const [countries, setCountries] = useState([]);
    const [countryId, setCountryId] = useState(null);     // assigned india as default, 12 is india id hardcoded in the backend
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
    const [annualIncome, setAnnualIncome] = useState(Store.getState().Reducer.GENERAL_DATA.annual_income);
    const [annualIncomeId, setAnnualIncomeId] = useState(null);
    const [annualIncomeError, setAnnualIncomeError] = useState('');
    const [netWorthData, setNetWorthData] = useState(Store.getState().Reducer.GENERAL_DATA.annual_income);
    const [netWorthId, setNetWorthId] = useState(null);
    const [netWorthError, setNetWorthError] = useState('');
    const [occupationData, setOccupationData] = useState(Store.getState().Reducer.GENERAL_DATA.occupation);
    const [occupation, setOccupation] = useState(null);
    const [occupationError, setOccupationError] = useState('');
    const [differentAddress, setDifferentAddress] = useState(false);
    const [corresAddressline1, setCorresAddressline1] = useState('');
    const [corresAddressline1Error, setCorresAddressline1Error] = useState('');
    const [corresAddressline2, setCorresAddressline2] = useState('');
    const [corresAddressline2Error, setCorresAddressline2Error] = useState('');
    const [corresCountries, setCorresCountries] = useState([]);
    const [corresCountryId, setCorresCountryId] = useState(null);     // assigned india as default, 12 is india id hardcoded in the backend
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

    useEffect(() => {
        if (PROGRESS_DATA != null) {
            console.log('PROGRESS_DATA:', PROGRESS_DATA);
            if (PROGRESS_DATA.status == 'PERSONAL_DETAIL_ADDED'||PROGRESS_DATA.status =='PAN_ADDED' || PROGRESS_DATA.status == 'BANK_DETAIL_ADDED' || PROGRESS_DATA.status == 'NOMINEE_ADDED' || PROGRESS_DATA.status == 'KYC_REJECTED') {
                setPersonsTitleId(PROGRESS_DATA.title_id);
                setUserName(PROGRESS_DATA.name);
                setFatherName(PROGRESS_DATA.father_name);
                setMotherName(PROGRESS_DATA.mother_name);
                setDateOfBirth(PROGRESS_DATA.dob);
                setBirthCountry(PROGRESS_DATA.country_code);
                setBirthPlace(PROGRESS_DATA.place_of_birth);
                setTaxId(PROGRESS_DATA.is_indian_tax_payer == false ? 1 : 2);
                if (PROGRESS_DATA.is_indian_tax_payer == false) {
                    setTaxProofId(PROGRESS_DATA.reference_proof_id);
                    setTaxProofNumber(PROGRESS_DATA.tax_reference_number);
                }
                let permanent_address = PROGRESS_DATA.address.permanent_address;
                setAddressline1(permanent_address.address_line1);
                setAddressline2(permanent_address.address_line2);
                setCountryId(permanent_address.country_id);
                if (permanent_address.country_id == 12) {
                    setStateId(permanent_address.state_id);
                    setCityId(permanent_address.city_id);
                    setCity(permanent_address.city);
                } else {
                    setState(permanent_address.state);
                    setCity(permanent_address.city);
                }
                setPincode(permanent_address.pincode);
                let overseas_address = PROGRESS_DATA.address.overseas_address;
                if (overseas_address != null) {
                    setCorresAddressline1(overseas_address.address_line1);
                    setCorresAddressline2(overseas_address.address_line2);
                    setCorresCountryId(overseas_address.country_id);
                    setCorresState(overseas_address.state);
                    setCorresCity(overseas_address.city);
                    setCorresPincode(overseas_address.pincode);
                }
                setCitizenId(PROGRESS_DATA.is_indian_citizen == true ? 1 : 2);
                setTaxId(PROGRESS_DATA.is_indian_tax_payer == true ? 2 : 1);
                setOccupation(PROGRESS_DATA.occupation_id);
                setIncomeSource(PROGRESS_DATA.income_source_id);
                setAnnualIncomeId(PROGRESS_DATA.annual_income_id);
            }
        }
    }, [PROGRESS_DATA]);

    // cities list
    useEffect(() => {
        if (stateId != null && countryId == 12) {
            _getCities(1);
        }
    }, [stateId]);

    useEffect(() => {
        if (corresStateId != null && corresCountryId == 12) {
            _getCities(2);
        }
    }, [corresStateId]);

    useEffect(() => {
        let today = new Date();
        let year = today.getFullYear() - 18;
        let month = today.getMonth();
        let day = today.getDate();
        var hours = today.getHours() - 6;
        var min = today.getMinutes() - 30;
        var sec = today.getSeconds();
        let max_date = new Date(year, month, day, ' ', hours, min, sec);
        setMaxDate(max_date);
    }, []);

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

      useEffect(() => {
            setUserNameError('');
        }, [userName]);
    

    useEffect(() => {
        setFatherNameError('');
    }, [fatherName]);

    useEffect(() => {
        setMotherNameError('');
    }, [motherName]);

    useEffect(() => {
        setTaxProofIdError('');
    }, [taxProofId]);

    useEffect(() => {
        setTaxProofNumberError('');
    }, [taxProofNumber]);

    useEffect(() => {
        setBirthCountryError('');
    }, [birthCountry]);

    useEffect(() => {
        setCitizenCountryError('');
    }, [citizenCountry]);

    useEffect(() => {
        setNationalityIdError('');
    }, [nationalityId]);

    useEffect(() => {
        setBirthPlaceError('');
    }, [birthPlace]);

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
    }, [annualIncomeId]);

    useEffect(() => {
        setNetWorthError('');
    }, [netWorthId]);

    const _updateDetails = async () => {
        setScreenLoader(true);
        let general_data = await _getGeneralData();
        setTitleData(Store.getState().Reducer.GENERAL_DATA.title);
        setTaxProof(Store.getState().Reducer.GENERAL_DATA.individual_identity_proof);
        setOccupationData(Store.getState().Reducer.GENERAL_DATA.occupation);
        setAnnualIncome(Store.getState().Reducer.GENERAL_DATA.annual_income);
        setIncomeSourceData(Store.getState().Reducer.GENERAL_DATA.source_of_wealths);
        setScreenLoader(false);
    }

    // clear the correspondence address
    function _clearCorresAddress() {
        setCorresAddressline1('');
        setCorresAddressline2('');
        setCorresCountryId(null);
        setCorresState('');
        setCorresStateId(null);
        setCorresCity('');
        setCorresCityId(null);
        setCorresPincode('');
    };

    // confirmation of date
    const _handleUpdateDOB = (type, data) => {
        setDateOfBirthError('');
        setDateOfBirth(data.string);

        let age = _getAge(data.date);  // checking minor status
        if (age < 18) {
            setMinorStatus(true)
        } else {
            setMinorStatus(false);
        }
    }

    // handling all the dropdowns
    const _handleDropdowns = (id, status, type, name) => {
        if (status == true) {
            if (type == 1) {
                setCountryId(id);
                setCountryError('');
                if (id != 12) {
                    setState('');
                    setCity('');
                }
            } else if (type == 2) {
                setStateId(id);
                setStateIdError('');
                // making city unselected everytime changing the state
                setCity('');
                setCityId(null);
            } else if (type == 3) {

                setCity(name);
                setCityId(id);
                setCityIdError('');
            } else if (type == 4) {
                setCorresCountryId(id);
                setCorresCountryError('');
                if (id != 12) {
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
                console.log('occupationid :::', id);

                setOccupation(id);
                setOccupationError('');
            } else if (type == 8) {
                setIncomeSource(id);
                setIncomeSourceError('');
            } else if (type == 9) {
                setBirthCountry(id);
                setBirthCountryError('');
            } else if (type == 10) {
                setAnnualIncomeId(id);
                setAnnualIncomeError('');
            } else if (type == 11) {
                setTaxProofId(id);
                setTaxProofIdError('');
            } else if (type == 12) {
                setPersonsTitleId(id);
                setPersonTitleIdError('');
            } else if (type == 13) {
                setNetWorthId(id);
                setNetWorthError('');
            } else if (type == 14) {
                setCitizenCountry(id);
                setCitizenCountryError('');
            } else if (type == 15) {
                setNationalityId(id);
                setNationalityIdError('');
            } 
        }
    };

    // validating 
    const _validateFields = () => {
        if (personsTitleId == null) {
            Keyboard.isVisible() && Keyboard.dismiss(); //? dismiss keyBoard if its enabled
            Keyboard.dismiss();
            setPersonTitleIdError(`Customer's title is required`);
            return false;
        }
         if (userName.length == 0) {
            setUserNameError('User name cannot be empty');
            userNameRef.current.focus();
            return false;
        }
        if (/^[a-zA-Z ]+$/.test(userName) == false) {
            setUserNameError('User name cannot be empty');
            userNameRef.current.focus();
            return false;
        }
          if (fatherName.length == 0) {
            setFatherNameError('Father name cannot be empty');
            fatherNameRef.current.focus();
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
        if (dateOfBirth.length == 0) {
            setDateOfBirthError('Date of birth is required');
            dateOfBirthRef.current.focus();
            Keyboard.dismiss();
            return false;
        }
        if (minorStatus == true) {
            setDateOfBirthError('Age must be minimum of 18 years');
            dateOfBirthRef.current.focus();
            return false;
        }
           if (taxId == 1) {
            if (taxProofId == null) {
                setTaxProofIdError('Please select the proof');
                Keyboard.dismiss();
                return false;
            }
            if (taxProofNumber.length == 0) {
                setTaxProofNumberError('Please enter the tax proof number');
                taxProofNumberRef.current.focus();
                return false;
            }
        }
      
          if (birthCountry == null) {
            setBirthCountryError('Birth country name is required');
            Keyboard.dismiss();
            return false;
        }
        if (birthPlace.length == 0) {
            setBirthPlaceError('Birth place name is required');
            birthPlaceRef.current.focus();
            return false;
        }
        
        if (/^[a-zA-Z0-9\s,.'-:]{3,}$/.test(addressline1) == false) {
            setAddressline1Error('Address cannot be empty');
            addressline1Ref.current.focus();
            return false;
        }
        
        if (/^[a-zA-Z0-9\s,.'-:]{3,}$/.test(addressline2) == false) {
            setAddressline2Error('Address cannot be empty');
            addressline2Ref.current.focus();
            return false;
        }
        
        if (countryId == null) {
            setCountryError('Country name is required');
            Keyboard.dismiss();
            return false;
        }
 if (countryId == 12) {
            if (stateId == null) {
                Keyboard.isVisible() && Keyboard.dismiss(); //? dismiss keyBoard if its enabled
                setStateIdError('State name is required');
                Keyboard.dismiss();
                return false;
            }
            if (cityId == null && city.length == 0) {
                Keyboard.isVisible() && Keyboard.dismiss(); //? dismiss keyBoard if its enabled
                setCityIdError('City name is required');
                Keyboard.dismiss();
                return false;
            }
            if (cityId != null && city.length == 0) {
                Keyboard.isVisible() && Keyboard.dismiss(); //? dismiss keyBoard if its enabled
                setCityIdError('City name is required');
                Keyboard.dismiss();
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
        if (countryId == 12) {
            if (/^[1-9][0-9]{5}$/.test(pincode) == false) {
                setPincodeError('Enter a valid pincode');
                pincodeRef.current.focus();
                return false;
            }
        } else {
            // if (/^[1-9][0-9]{4}$/.test(pincode) == false) {
            //     setPincodeError('Enter a valid zipcode');
            //     pincodeRef.current.focus();
            //     return false;
            // }
            if (pincode.length == 0) {
                setPincodeError('Enter a valid zipcode');
                pincodeRef.current.focus();
                return false;
            }
        }
        
       
        if (taxId == 1) {
            if (/^[a-zA-Z0-9\s,.'-:]{3,}$/.test(corresAddressline1) == false) {
                setCorresAddressline1Error('Address line 1 cannot be empty');
                corresAddressline1Ref.current.focus();
                return false;
            }
            if (/^[a-zA-Z0-9\s,.'-:]{3,}$/.test(corresAddressline2) == false) {
                setCorresAddressline2Error('Address line 2 cannot be empty');
                corresAddressline2Ref.current.focus();
                return false;
            }
            if (corresCountryId == null) {
                setCorresCountryError('Country name is required');
                Keyboard.dismiss();
                return false;
            }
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
            // if (/^[1-9][0-9]{4}$/.test(corresPincode) == false) {
            //     setCorresPincodeError('Enter a valid zipcode');
            //     corresPincodeRef.current.focus();
            //     return false;
            // }
            if (corresPincode.length == 0) {
                setCorresPincodeError('Enter a valid zipcode');
                corresPincodeRef.current.focus();
                return false;
            }
        }
             if (occupation == null) {
            Keyboard.isVisible() && Keyboard.dismiss(); //? dismiss keyBoard if its enabled
            Keyboard.dismiss();
            setOccupationError('Occupation is required');
            return false;
        }
        if (incomeSource == null) {
            Keyboard.isVisible() && Keyboard.dismiss(); //? dismiss keyBoard if its enabled
            Keyboard.dismiss();
            setIncomeSourceError('Source of income is required');
            return false;
        }
           if (annualIncomeId == null) {
            setAnnualIncomeError('Annual income cannot be empty');
            Keyboard.dismiss();
            return false;
        }
        // if (netWorthId == null) {
        //     setNetWorthError('Net worth cannot be empty');
        //     Keyboard.dismiss();
        //     return false;
        // }
        
        //  if (citizenCountry == null) {
        //     setCitizenCountryError('Citizen country name is required');
        //     Keyboard.dismiss();
        //     return false;
        // }
        // if (nationalityId == null) {
        //     setNationalityIdError('Nationality is required');
        //     Keyboard.dismiss();
        //     return false;
        // }
     
        return true;
    }

    // API - handling primary button and api to save the details
    const _handlePrimaryButton = async () => {
        const is_valid = _validateFields();
        console.log('is_valid:', is_valid);
        
        if (is_valid == true) {
            let permanent_address = {};
            permanent_address.address_line1 = addressline1;
            permanent_address.address_line2 = addressline2;
            permanent_address.country_id = countryId;
            permanent_address.pincode = pincode;
            if (countryId == 12) {
                permanent_address.state_id = stateId;
                permanent_address.city_id = cityId;
                permanent_address.city = city;
            } else {
                permanent_address.state_name = state;
                permanent_address.city = city;
            }

            let overseas_address = {};
            overseas_address.address_line1 = corresAddressline1;
            overseas_address.address_line2 = corresAddressline2;
            overseas_address.country_id = corresCountryId;
            overseas_address.pincode = corresPincode;
            if (corresCountryId == 12) {
                overseas_address.state_id = corresStateId;
                overseas_address.city_id = corresCityId;
            } else {
                overseas_address.state_name = corresState;
                overseas_address.city = corresCity;
            }
            console.log('csdcnskdjn');
            
            let api = 'kyc/verify-personal-data';
            let isGet = false;
            let params = {
                title:personsTitleId,
                father_name: fatherName,
                mother_name: motherName,
                // dob: props.route.params.date_of_birth,
                dob:dateOfBirth,
                is_indian_citizen: citizenId == 1 ? true : false,
                is_indian_tax_payer: taxId == 1 ? false : true,
                occupation_id: occupation,
                income_source_id: incomeSource,
                annual_income: annualIncomeId,
                address: {
                    permanent_address: permanent_address,
                    overseas_address: taxId == 1 ? overseas_address : null
                },
                country_code: countryId,
                reference_proof_id: taxId == 1 ? taxProofId : null,
                tax_reference_number: taxId == 1 ? taxProofNumber : null,
                tax_country_id: taxId == 1 ? corresCountryId : null,
                place_of_birth: birthPlace,
                country_of_birth: birthCountry
            }
console.log('params:', params);


            try {
                Keyboard.dismiss();
                setApiLoader(true);
                var response = await Service(isGet, api, params);
                console.log(api, response, params);

                console.log(api + ' response |', response, params);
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
        let isGet = true;
        let api = 'general/countries';
        let params = null;

        try {
            setScreenLoader(true);
            var response = await Service(isGet, api, params);
            // console.log(api + ' response |', JSON.stringify(response));
            if (response.status_code == 200) {
                let data = response.data.countries;
                let exclude_india_data = data.filter((item) => item.id != 12);
                setCountries(data);
                setCorresCountries(exclude_india_data);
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
            // console.log('response:::', response, params);

            if (response.status_code == 200) {
                let data = response.data;
                let cities_data = data.map(({ name, ...rest }) => ({ display_name: name, ...rest }));
                // console.log('cities_data:::', cities_data);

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

                                <View style={[Styles.paddingBottom12]}>
                                    <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize16, Styles.lineHeight24]}>
                                        Income details
                                    </Text>
                                </View>

                                <View style={[Styles.marginTop4, Styles.marginBottom16]}>
                                    <Text style={[Styles.manropeRegular, Styles.colorGunSmokeGrey, Styles.fontSize14, Styles.lineHeight24]}>
                                        As per SEBI norms, your income details are mandatory.
                                    </Text>
                                </View>
                                    <DropdownList name={'Title'}
                                    label={'Select your title'}
                                    error={personsTitleIdError}
                                    isMandatory={true}
                                    data={titleData}
                                    selectedId={personsTitleId}
                                    onSelect={(id, status) => _handleDropdowns(id, status, 12)} />

                                     <CustomTextInput label="Name (Must be same as the PAN)"
                                    value={userName}
                                    error={userNameError}
                                    inputRef={userNameRef}
                                    isMandatory={true}
                                    keyboardType={'default'}
                                    returnKeyType={'done'}
                                    autoCapitalize={'words'}
                                    placeHolder="Enter your name "
                                    onSubmitEditing={() => userNameRef.current.blur()}
                                    onChangeText={val => {
                                        setUserName(val);
                                    }} />

                                         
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

                                    <CustomDatePicker label='Date of birth'
                                    type={1}
                                    value={dateOfBirth}
                                    error={dateOfBirthError}
                                    inputRef={dateOfBirthRef}
                                    isMandatory={true}
                                    editable={false}
                                    icon={'calendar'}
                                    placeHolder='DD-MM-YYYY'
                                    maxDate={maxDate}
                                    onConfirm={_handleUpdateDOB} /> 

                                      <RadioGroup data={YES_NO_DATA}
                                    isMandatory={true}
                                    label={'Are you a tax-paying resident in any other country?'}
                                    selectedId={taxId}
                                    error={taxIdError}
                                    onChange={(id) => setTaxId(id)} />

                                {
                                    taxId == 1 &&
                                    <DropdownList name={'Tax reference'}
                                        label={'Select your id proof'}
                                        error={taxProofIdError}
                                        isMandatory={true}
                                        data={taxProof}
                                        selectedId={taxProofId}
                                        onSelect={(id, status) => _handleDropdowns(id, status, 11)} />
                                }
                                
                                {
                                    taxProofId != null &&
                                    <CustomTextInput label='Tax proof number'
                                        value={taxProofNumber}
                                        error={taxProofNumberError}
                                        inputRef={taxProofNumberRef}
                                        isMandatory={true}
                                        keyboardType={'default'}
                                        returnKeyType={'next'}
                                        autoCapitalize={'sentences'}
                                        placeHolder='Enter the tax proof number'
                                        onSubmitEditing={() => birthPlaceRef.current.focus()}
                                        onChangeText={val => {
                                            setTaxProofNumber(val);
                                        }} />
                                }


      <CountriesDropdown name={'Country of Birth'}
                                    label={'Select your birth country'}
                                    error={birthCountryError}
                                    isMandatory={true}
                                    data={countries}
                                    selectedId={birthCountry}
                                    onSelect={(id, status) => _handleDropdowns(id, status, 9)} />

                                     <CustomTextInput label='Birth place'
                                    value={birthPlace}
                                    error={birthPlaceError}
                                    inputRef={birthPlaceRef}
                                    isMandatory={true}
                                    keyboardType={'default'}
                                    returnKeyType={'next'}
                                    autoCapitalize={'sentences'}
                                    placeHolder='Enter your place of birth'
                                    onSubmitEditing={() => addressline1Ref.current.focus()}
                                    onChangeText={val => {
                                        setBirthPlace(val);
                                    }} /> 

                                    <View style={[Styles.paddingTop2]}>
                                    <RadioGroup data={YES_NO_DATA}
                                        isMandatory={true}
                                        label={'Are you an Indian citizen'}
                                        selectedId={citizenId}
                                        error={citizenIdError}
                                        onChange={(id) => setCitizenId(id)} />
                                </View> 

                              
                                <View>
                                    <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.manropeBold, Styles.colorBlackTheme]}>
                                        Permanent Address
                                    </Text>
                                </View>

                                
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

  <CountriesDropdown name={'Country'}
                                    label={'Select your country'}
                                    error={countryError}
                                    isMandatory={true}
                                    data={countries}
                                    selectedId={countryId}
                                    onSelect={(id, status) => _handleDropdowns(id, status, 1)} />

                                {
                                    countryId != null && (
                                        countryId == 12 ? (
                                            <View>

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
                                        countryId == 12 ? (
                                            <View>
                                                <DropdownList name={'City'}
                                                    label={'Select your city'}
                                                    error={cityIdError}
                                                    isMandatory={true}
                                                    loader={citiesLoader}
                                                    searchInput={true}
                                                    disabled={stateId == null || cities.length == 0}
                                                    data={cities}
                                                    type={1}
                                                    selectedId={{ 'id': cityId, name: city }}
                                                    onSelect={(id, status, name) => _handleDropdowns(id, status, 3, name)} />
                                            </View>
                                        ) : (
                                            <View>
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

                                {
                                    (taxId == 1) &&
                                    <View>
                                        <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.manropeBold, Styles.colorBlackTheme]}>
                                            Overseas Address
                                        </Text>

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


                                        <CountriesDropdown name={'Country'}
                                            label={'Select your country'}
                                            error={corresCountryError}
                                            isMandatory={true}
                                            data={corresCountries}
                                            selectedId={corresCountryId}
                                            onSelect={(id, status) => _handleDropdowns(id, status, 4)} />

                                        {
                                            corresCountryId != null && (
                                                corresCountryId == 12 ? (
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

                                        <CustomTextInput label={'Zipcode'}
                                            value={corresPincode}
                                            error={corresPincodeError}
                                            inputRef={corresPincodeRef}
                                            isMandatory={true}
                                            maxLength={6}
                                            keyboardType="numeric"
                                            returnKeyType={'done'}
                                            placeHolder={'Enter your Zipcode'}
                                            onSubmitEditing={() => corresPincodeRef.current.blur()}
                                            onChangeText={val => {
                                                setCorresPincode(val);
                                            }} />
                                    </View>
                                }

                                
                                <DropdownList name={'Occupation'}
                                    label={'Select your occupation'}
                                    error={occupationError}
                                    isMandatory={true}
                                    data={occupationData}
                                    selectedId={occupation}
                                    onSelect={(id, status) => _handleDropdowns(id, status, 7)} />


                                <DropdownList name={'Source of income'}
                                    label={'Select your source of income'}
                                    error={incomeSourceError}
                                    isMandatory={true}
                                    data={incomeSourceData}
                                    selectedId={incomeSource}
                                    onSelect={(id, status) => _handleDropdowns(id, status, 8)} />

                                <DropdownList name={'Gross income'}
                                    label={'Annual icome'}
                                    error={annualIncomeError}
                                    isMandatory={true}
                                    data={annualIncome}
                                    selectedId={annualIncomeId}
                                    onSelect={(id, status) => _handleDropdowns(id, status, 10)} />

                                {/* <DropdownList name={'Net worth'}
                                    label={'Select your net worth'}
                                    error={netWorthError}
                                    isMandatory={true}
                                    data={netWorthData}
                                    selectedId={netWorthId}
                                    onSelect={(id, status) => _handleDropdowns(id, status, 13)} /> */}

                                {/* <RadioGroup data={POLITICALLY_EXPOSED}
                                    isMandatory={true}
                                    label={'Are you a politically exposed person?'}
                                    selectedId={politicallyExposed}
                                    error={politicallyExposedError}
                                    onChange={(id) => setPoliticallyExposed(id)} /> */}


                            
                                {/* <CountriesDropdown name={'Citizenship'}
                                    label={'Select citizenship'}
                                    error={citizenCountryError}
                                    isMandatory={true}
                                    data={countries}
                                    selectedId={citizenCountry}
                                    onSelect={(id, status) => _handleDropdowns(id, status, 14)} /> */}

                                {/* <CountriesDropdown name={'Nationality'}
                                    label={'Select nationality'}
                                    error={nationalityIdError}
                                    isMandatory={true}
                                    data={countries}
                                    selectedId={nationalityId}
                                    onSelect={(id, status) => _handleDropdowns(id, status, 15)} /> */}

                              




                            </ScrollView>

                            {/* primary button */}
                            <View style={[Styles.padding16]}>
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