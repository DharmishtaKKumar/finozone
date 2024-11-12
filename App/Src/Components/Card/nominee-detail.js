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
import { CustomTextInput, CalendarInput, DropdownList, CustomDatePicker } from "../FormElement";
import { Store } from "../../../Store";

export default memo(NomineeDetailCard);
function NomineeDetailCard(props) {

    // reference declarations
    const nameRef = useRef();
    const allocationRef = useRef();
    const dateOfBirthRef = useRef();
    const guardianNameRef = useRef();
    const panRef = useRef();

    // useState variables
    const [maxDate, setMaxDate] = useState('');
    const [relationData, setRelationData] = useState(Store.getState().Reducer.GENERAL_DATA.kyc_relationship);
    const [minorRelationData, setMinorRelationData] = useState(Store.getState().Reducer.GENERAL_DATA.nominee_minor_relation);
    const [name, setName] = useState('');
    const [nameError, setNameError] = useState('');
    const [relationId, setRelationId] = useState(null);
    const [relationIdError, setRelationIdError] = useState('');
    const [allocation, setAllocation] = useState('');
    const [allocationError, setAllocationError] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [dateOfBirthError, setDateOfBirthError] = useState('');
    const [isMinor, setIsMinor] = useState(false);
    const [guardianName, setGuardianName] = useState('');
    const [guardianNameError, setGuardianNameError] = useState('');
    const [guardianRelationId, setGuardianRelationId] = useState(null);
    const [guardianRelationIdError, setGuardianRelationIdError] = useState('');
    const [allocationMismatch, setAllocationMismatch] = useState(props.isAllocationMismatched);
    const [nomineeErrors, setNomineeErrors] = useState({});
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
        setName(data.name != null ? data.name : '');
        setRelationId(data.relationId && data.relationId);
        setAllocation(data.allocation != null ? `${data.allocation}` : '');
        setDateOfBirth(data.dateofbirth != null ? data.dateofbirth : '');
        setIsMinor(data.guardianRelationId != null ? true : false);
        setGuardianName(data.guardianName != null ? data.guardianName : '');
        setGuardianRelationId(data.guardianRelationId && data.guardianRelationId);
        setPanNumber(data.panNumber != null ? data.panNumber : null);
    }, [props.data]);

    useEffect(() => {
        setAllocationMismatch(props.isAllocationMismatched);
        if (props.isAllocationMismatched == true) {
            allocationRef.current.focus();
        }
    }, [props.isAllocationMismatched]);

    // clearing inputs errors and updating the value to parent component
    useEffect(() => {
        setNameError('');
        _updateNominee();
    }, [name]);

    useEffect(() => {
        _updateNominee();
    }, [relationId]);

    useEffect(() => {
        setAllocationError('');
        _updateNominee();
    }, [allocation]);

    useEffect(() => {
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
    }, [panNumber])

    useEffect(() => {
        setNomineeErrors(props.error[props.index] == undefined ? {} : props.error[props.index]);
    }, [props.error]);

    useEffect(() => {
        const pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}/;
        if (Object.keys(nomineeErrors).length == 0) {
            setNameError('');
            setRelationIdError('');
            setAllocationError('');
            setDateOfBirthError('');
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
            } else if (nomineeErrors.guardianName) {
                setGuardianNameError(nomineeErrors.guardianName);
                guardianNameRef.current.focus();
            } else if (nomineeErrors.guardianRelationId) {
                setGuardianRelationIdError(nomineeErrors.guardianRelationId);
            } else if (nomineeErrors.panNumber) {
                setPanNumberError(nomineeErrors.panNumber);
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
            isMinor: isMinor,
            guardianName: guardianName,
            guardianRelationId: guardianRelationId,
            panNumber : panNumber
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
    const _handleRelation = (id, status, type) => {
        if (status == true) {
            if (type == 1) {
                setRelationId(id);
                setRelationIdError('');
            } else {
                setGuardianRelationId(id);
                setGuardianRelationIdError('');
            }
        }
    }

    // handling deleting nominee
    const _handleDelete = (index) => {
        props.onDelete(index);
        setAllocationError('');
        setRelationIdError('');
        setDateOfBirthError('');
        setGuardianNameError('');
        setGuardianRelationIdError('');
        setPanNumberError('');
    }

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
                    data={relationData}
                    selectedId={relationId}
                    onSelect={(id, status) => {
                        _handleRelation(id, status, 1);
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
                    isMinor == true &&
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
                            data={minorRelationData}
                            selectedId={guardianRelationId}
                            onSelect={(id, status) => {
                                _handleRelation(id, status, 2);
                            }} />

                        {/* pan card number input */}
                        <CustomTextInput label='PAN'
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
                            }} />

                    </Fragment>
                }
            </View>

        </Fragment>
    )
}