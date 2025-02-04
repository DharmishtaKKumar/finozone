  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _converter = _$$_REQUIRE(_dependencyMap[4]);
  var _Theme = _$$_REQUIRE(_dependencyMap[5]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[6]);
  var _Store = _$$_REQUIRE(_dependencyMap[7]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[8]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  var _default = exports.default = (0, _react.memo)(NomineeDetailCard);
  function NomineeDetailCard(props) {
    var nameRef = (0, _react.useRef)();
    var allocationRef = (0, _react.useRef)();
    var dateOfBirthRef = (0, _react.useRef)();
    var guardianNameRef = (0, _react.useRef)();
    var panRef = (0, _react.useRef)();
    var _useState = (0, _react.useState)(''),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      maxDate = _useState2[0],
      setMaxDate = _useState2[1];
    var _useState3 = (0, _react.useState)(_Store.Store.getState().Reducer.GENERAL_DATA.kyc_relationship),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      relationData = _useState4[0],
      setRelationData = _useState4[1];
    var _useState5 = (0, _react.useState)(_Store.Store.getState().Reducer.GENERAL_DATA.nominee_minor_relation),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      minorRelationData = _useState6[0],
      setMinorRelationData = _useState6[1];
    var _useState7 = (0, _react.useState)(''),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      name = _useState8[0],
      setName = _useState8[1];
    var _useState9 = (0, _react.useState)(''),
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      nameError = _useState10[0],
      setNameError = _useState10[1];
    var _useState11 = (0, _react.useState)(null),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      relationId = _useState12[0],
      setRelationId = _useState12[1];
    var _useState13 = (0, _react.useState)(''),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      relationIdError = _useState14[0],
      setRelationIdError = _useState14[1];
    var _useState15 = (0, _react.useState)(''),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      allocation = _useState16[0],
      setAllocation = _useState16[1];
    var _useState17 = (0, _react.useState)(''),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 2),
      allocationError = _useState18[0],
      setAllocationError = _useState18[1];
    var _useState19 = (0, _react.useState)(''),
      _useState20 = (0, _slicedToArray2.default)(_useState19, 2),
      dateOfBirth = _useState20[0],
      setDateOfBirth = _useState20[1];
    var _useState21 = (0, _react.useState)(''),
      _useState22 = (0, _slicedToArray2.default)(_useState21, 2),
      dateOfBirthError = _useState22[0],
      setDateOfBirthError = _useState22[1];
    var _useState23 = (0, _react.useState)(false),
      _useState24 = (0, _slicedToArray2.default)(_useState23, 2),
      isMinor = _useState24[0],
      setIsMinor = _useState24[1];
    var _useState25 = (0, _react.useState)(''),
      _useState26 = (0, _slicedToArray2.default)(_useState25, 2),
      guardianName = _useState26[0],
      setGuardianName = _useState26[1];
    var _useState27 = (0, _react.useState)(''),
      _useState28 = (0, _slicedToArray2.default)(_useState27, 2),
      guardianNameError = _useState28[0],
      setGuardianNameError = _useState28[1];
    var _useState29 = (0, _react.useState)(null),
      _useState30 = (0, _slicedToArray2.default)(_useState29, 2),
      guardianRelationId = _useState30[0],
      setGuardianRelationId = _useState30[1];
    var _useState31 = (0, _react.useState)(''),
      _useState32 = (0, _slicedToArray2.default)(_useState31, 2),
      guardianRelationIdError = _useState32[0],
      setGuardianRelationIdError = _useState32[1];
    var _useState33 = (0, _react.useState)(props.isAllocationMismatched),
      _useState34 = (0, _slicedToArray2.default)(_useState33, 2),
      allocationMismatch = _useState34[0],
      setAllocationMismatch = _useState34[1];
    var _useState35 = (0, _react.useState)({}),
      _useState36 = (0, _slicedToArray2.default)(_useState35, 2),
      nomineeErrors = _useState36[0],
      setNomineeErrors = _useState36[1];
    var _useState37 = (0, _react.useState)(''),
      _useState38 = (0, _slicedToArray2.default)(_useState37, 2),
      panNumber = _useState38[0],
      setPanNumber = _useState38[1];
    var _useState39 = (0, _react.useState)(''),
      _useState40 = (0, _slicedToArray2.default)(_useState39, 2),
      panNumberError = _useState40[0],
      setPanNumberError = _useState40[1];
    (0, _react.useEffect)(function () {
      var today = new Date();
      var year = today.getFullYear();
      var month = today.getMonth();
      var day = today.getDate() - 1;
      var max_date = new Date(year, month, day);
      setMaxDate(max_date);
    }, []);
    (0, _react.useEffect)(function () {
      var data = props.data;
      setName(data.name != null ? data.name : '');
      setRelationId(data.relationId && data.relationId);
      setAllocation(data.allocation != null ? "" + data.allocation : '');
      setDateOfBirth(data.dateofbirth != null ? data.dateofbirth : '');
      setIsMinor(data.guardianRelationId != null ? true : false);
      setGuardianName(data.guardianName != null ? data.guardianName : '');
      setGuardianRelationId(data.guardianRelationId && data.guardianRelationId);
      setPanNumber(data.panNumber != null ? data.panNumber : null);
    }, [props.data]);
    (0, _react.useEffect)(function () {
      setAllocationMismatch(props.isAllocationMismatched);
      if (props.isAllocationMismatched == true) {
        allocationRef.current.focus();
      }
    }, [props.isAllocationMismatched]);
    (0, _react.useEffect)(function () {
      setNameError('');
      _updateNominee();
    }, [name]);
    (0, _react.useEffect)(function () {
      _updateNominee();
    }, [relationId]);
    (0, _react.useEffect)(function () {
      setAllocationError('');
      _updateNominee();
    }, [allocation]);
    (0, _react.useEffect)(function () {
      _updateNominee();
    }, [dateOfBirth]);
    (0, _react.useEffect)(function () {
      setGuardianNameError('');
      _updateNominee();
    }, [guardianName]);
    (0, _react.useEffect)(function () {
      _updateNominee();
    }, [guardianRelationId]);
    (0, _react.useEffect)(function () {
      setPanNumberError('');
      _updateNominee();
    }, [panNumber]);
    (0, _react.useEffect)(function () {
      setNomineeErrors(props.error[props.index] == undefined ? {} : props.error[props.index]);
    }, [props.error]);
    (0, _react.useEffect)(function () {
      var pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}/;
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
    var _updateNominee = function _updateNominee() {
      var data = {
        name: name,
        dateofbirth: dateOfBirth,
        allocation: allocation,
        relationId: relationId,
        isMinor: isMinor,
        guardianName: guardianName,
        guardianRelationId: guardianRelationId,
        panNumber: panNumber
      };
      props.dataCallback(data, props.index);
    };
    var _handleUpdateDOB = function _handleUpdateDOB(type, data) {
      setDateOfBirthError('');
      setDateOfBirth(data.string);
      var age = (0, _converter._getAge)(data.date);
      if (age < 18) {
        setIsMinor(true);
      } else {
        setIsMinor(false);
      }
    };
    var _handleRelation = function _handleRelation(id, status, type) {
      if (status == true) {
        if (type == 1) {
          setRelationId(id);
          setRelationIdError('');
        } else {
          setGuardianRelationId(id);
          setGuardianRelationIdError('');
        }
      }
    };
    var _handleDelete = function _handleDelete(index) {
      props.onDelete(index);
      setAllocationError('');
      setRelationIdError('');
      setDateOfBirthError('');
      setGuardianNameError('');
      setGuardianRelationIdError('');
      setPanNumberError('');
    };
    return (0, _jsxRuntime.jsxs)(_react.Fragment, {
      children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.rowSpaceCenter, _Theme.Styles.marginBottom4],
        children: [(0, _jsxRuntime.jsxs)(_reactNative.Text, {
          style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24],
          children: ["Nominee ", props.index + 1]
        }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
          activeOpacity: _Theme.CONSTANTS.activeOpacity,
          onPress: function onPress() {
            return _handleDelete(props.index);
          },
          children: (0, _jsxRuntime.jsx)(Icon, {
            name: 'delete',
            size: _Theme.CONSTANTS.Width24,
            color: _Theme.COLORS.ERR_RED
          })
        })]
      }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
        style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorCarbonGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24],
        children: "Enter the nominee details below"
      }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.marginTop8, _Theme.Styles.padding16, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorPaleGrey, _Theme.Styles.boxShadow, _Theme.Styles.borderRadius16],
        children: [(0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
          label: "Name",
          value: name,
          error: nameError,
          inputRef: nameRef,
          isMandatory: true,
          keyboardType: 'default',
          returnKeyType: 'done',
          placeHolder: "John Honai",
          autoCapitalize: 'words',
          onSubmitEditing: function onSubmitEditing() {
            return nameRef.current.blur();
          },
          onChangeText: function onChangeText(val) {
            return setName(val);
          }
        }), (0, _jsxRuntime.jsx)(_FormElement.DropdownList, {
          name: 'Relation',
          label: 'Choose the relation',
          error: relationIdError,
          isMandatory: true,
          data: relationData,
          selectedId: relationId,
          onSelect: function onSelect(id, status) {
            _handleRelation(id, status, 1);
          }
        }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
          label: "Percentage",
          value: allocation,
          error: allocationError.length > 0 ? allocationError : allocationMismatch == true ? "Total allocations must be 100%" : '',
          inputRef: allocationRef,
          isMandatory: true,
          keyboardType: 'number-pad',
          returnKeyType: 'done',
          maxLength: 3,
          placeHolder: "Enter the percentage",
          onSubmitEditing: function onSubmitEditing() {
            return allocationRef.current.blur();
          },
          onChangeText: function onChangeText(val) {
            setAllocation(val);
            props.handleAllocationMismatch();
          }
        }), (0, _jsxRuntime.jsx)(_FormElement.CustomDatePicker, {
          label: "Date of birth",
          value: dateOfBirth,
          error: dateOfBirthError,
          inputRef: dateOfBirthRef,
          isMandatory: true,
          editable: false,
          icon: 'calendar',
          placeHolder: "DD-MM-YYYY",
          maxDate: maxDate,
          onConfirm: _handleUpdateDOB
        }), isMinor == true && (0, _jsxRuntime.jsxs)(_react.Fragment, {
          children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.marginBottom8],
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24],
              children: "Since the nominee is under 18 years old, you must submit the nominee guardian's ID proofs"
            })
          }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
            label: "Guardian name",
            value: guardianName,
            error: guardianNameError,
            inputRef: guardianNameRef,
            isMandatory: true,
            keyboardType: 'default',
            returnKeyType: 'done',
            placeHolder: "John Honai",
            autoCapitalize: 'words',
            onSubmitEditing: function onSubmitEditing() {
              return guardianNameRef.current.blur();
            },
            onChangeText: function onChangeText(val) {
              return setGuardianName(val);
            }
          }), (0, _jsxRuntime.jsx)(_FormElement.DropdownList, {
            name: 'Relation',
            label: 'Choose the relation',
            error: guardianRelationIdError,
            isMandatory: true,
            data: minorRelationData,
            selectedId: guardianRelationId,
            onSelect: function onSelect(id, status) {
              _handleRelation(id, status, 2);
            }
          }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
            label: "PAN",
            value: panNumber,
            error: panNumberError,
            inputRef: panRef,
            isMandatory: true,
            keyboardType: 'default',
            returnKeyType: 'done',
            placeHolder: "ANFJS1231J",
            autoCapitalize: 'characters',
            maxLength: 10,
            onSubmitEditing: function onSubmitEditing() {
              return panRef.current.blur();
            },
            onChangeText: function onChangeText(val) {
              setPanNumber(val);
            }
          })]
        })]
      })]
    });
  }
