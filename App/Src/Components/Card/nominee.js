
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
import { CustomTextInput } from "../FormElement";
import { DropdownList } from "../FormElement";
import { CustomDatePicker } from "../FormElement";
import { Store } from "../../../Store";

export default function NomineeDetail(props) {

    // reference declarations
    const nameRef = useRef();
    const allocationRef = useRef();
    const dateofbirthRef = useRef();
    const relationRef = useRef();
    const guardianNameRef = useRef();
    const panRef = useRef();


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

    //initial callback 
    useEffect(() => {
        let data = props.data;
        setNomineeId(data.nominee_id);
        setName(data.name != null ? data.name : '');
        setRelationId(data.relation_id && data.relation_id);
        setRelationIdName(data.relation_name ? data.relation_name : '');
        setAllocation(data.allocation != null ? `${data.allocation}` : '');
        setDateofbirth(data.dob != null ? data.dob : '');
        setIsMinor(data.is_minor);
        setGuardianName(data.guardian_name != null ? data.guardian_name : '');
        setGuardianRelationId(data.guardian_relationship_id && data.guardian_relationship_id);
        setGuardianRelationIdName(data.guardian_relationship_name ? data.guardian_relationship_name : '');
        setPanNumber(data.guardian_pan != null ? data.guardian_pan : '');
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
            setPanNumberError('');
        } else if (nomineeErrors != undefined) {
            if (nomineeErrors.name) {
                setNameError(nomineeErrors.name);
                nameRef.current.focus();
            } else if (nomineeErrors.relation_id) {
                setRelationIdError(nomineeErrors.relation_id);
            } else if (nomineeErrors.allocation) {
                setAllocationError(nomineeErrors.allocation);
                allocationRef.current.focus();
            } else if (nomineeErrors.dob) {
                setDateofBirthError(nomineeErrors.dob);
                // dateofbirthRef.current.focus();
            } else if (nomineeErrors.guardian_name) {
                setGuardianNameError(nomineeErrors.guardian_name);
                guardianNameRef.current.focus();
            } else if (nomineeErrors.guardian_relationship_id) {
                setGuardianRelationIdError(nomineeErrors.guardian_relationship_id);
            } else if (nomineeErrors.panNumber) {
                setPanNumberError(nomineeErrors.panNumber);
            }
        }
    }, [nomineeErrors]);

    // update nominee to send data back to the parent file
    function _updateNominee() {
        let data = {
            name: name,
            dob: dateofbirth,
            allocation: allocation,
            relation_id: relationId,
            relation_name: relationIdName,
            guardian_name: guardianName,
            guardian_relationship_id: guardianRelationId,
            guardian_relationship_name: guardianRelationIdName,
            nominee_id: nomineeId,
            guardian_pan: panNumber,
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

    //handling delete nominee
    function _deleteNominee() {
        props.onDeleteNominee(props.index);
        setNameError('');
        setRelationIdError('');
        setAllocationError('');
        setDateofBirthError('');
        setGuardianNameError('');
        setGuardianRelationIdError('');
    }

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
                            onSelect={(id, status) => _handleRelation(id, status, 1)} />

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
                            isMinor == true &&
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
                                    onSelect={(id, status) => _handleRelation(id, status, 2)} />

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
                            </View>
                        }
                    </View>
                )
            }
        </View>
    );
}


