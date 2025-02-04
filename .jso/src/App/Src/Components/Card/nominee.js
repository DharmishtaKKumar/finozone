  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = NomineeDetail;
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
  function NomineeDetail(props) {
    var nameRef = (0, _react.useRef)();
    var allocationRef = (0, _react.useRef)();
    var dateofbirthRef = (0, _react.useRef)();
    var relationRef = (0, _react.useRef)();
    var guardianNameRef = (0, _react.useRef)();
    var panRef = (0, _react.useRef)();
    var _useState = (0, _react.useState)(false),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      calendarVisible = _useState2[0],
      setCalendarVisible = _useState2[1];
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
      maxDate = _useState8[0],
      setMaxDate = _useState8[1];
    var _useState9 = (0, _react.useState)(null),
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      nomineeId = _useState10[0],
      setNomineeId = _useState10[1];
    var _useState11 = (0, _react.useState)(''),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      name = _useState12[0],
      setName = _useState12[1];
    var _useState13 = (0, _react.useState)(''),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      nameError = _useState14[0],
      setNameError = _useState14[1];
    var _useState15 = (0, _react.useState)(''),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      relationId = _useState16[0],
      setRelationId = _useState16[1];
    var _useState17 = (0, _react.useState)(''),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 2),
      relationIdError = _useState18[0],
      setRelationIdError = _useState18[1];
    var _useState19 = (0, _react.useState)(''),
      _useState20 = (0, _slicedToArray2.default)(_useState19, 2),
      relationIdName = _useState20[0],
      setRelationIdName = _useState20[1];
    var _useState21 = (0, _react.useState)(''),
      _useState22 = (0, _slicedToArray2.default)(_useState21, 2),
      allocation = _useState22[0],
      setAllocation = _useState22[1];
    var _useState23 = (0, _react.useState)(''),
      _useState24 = (0, _slicedToArray2.default)(_useState23, 2),
      allocationError = _useState24[0],
      setAllocationError = _useState24[1];
    var _useState25 = (0, _react.useState)(''),
      _useState26 = (0, _slicedToArray2.default)(_useState25, 2),
      dateofbirth = _useState26[0],
      setDateofbirth = _useState26[1];
    var _useState27 = (0, _react.useState)(''),
      _useState28 = (0, _slicedToArray2.default)(_useState27, 2),
      dateofbirthError = _useState28[0],
      setDateofBirthError = _useState28[1];
    var _useState29 = (0, _react.useState)(false),
      _useState30 = (0, _slicedToArray2.default)(_useState29, 2),
      isMinor = _useState30[0],
      setIsMinor = _useState30[1];
    var _useState31 = (0, _react.useState)(''),
      _useState32 = (0, _slicedToArray2.default)(_useState31, 2),
      guardianName = _useState32[0],
      setGuardianName = _useState32[1];
    var _useState33 = (0, _react.useState)(''),
      _useState34 = (0, _slicedToArray2.default)(_useState33, 2),
      guardianNameError = _useState34[0],
      setGuardianNameError = _useState34[1];
    var _useState35 = (0, _react.useState)(''),
      _useState36 = (0, _slicedToArray2.default)(_useState35, 2),
      guardianRelationId = _useState36[0],
      setGuardianRelationId = _useState36[1];
    var _useState37 = (0, _react.useState)(''),
      _useState38 = (0, _slicedToArray2.default)(_useState37, 2),
      guardianRelationIdError = _useState38[0],
      setGuardianRelationIdError = _useState38[1];
    var _useState39 = (0, _react.useState)(''),
      _useState40 = (0, _slicedToArray2.default)(_useState39, 2),
      guardianRelationIdName = _useState40[0],
      setGuardianRelationIdName = _useState40[1];
    var _useState41 = (0, _react.useState)(props.isAllocationMismatched),
      _useState42 = (0, _slicedToArray2.default)(_useState41, 2),
      allocationMismatch = _useState42[0],
      setAllocationMismatch = _useState42[1];
    var _useState43 = (0, _react.useState)([]),
      _useState44 = (0, _slicedToArray2.default)(_useState43, 2),
      nomineeErrors = _useState44[0],
      setNomineeErrors = _useState44[1];
    var _useState45 = (0, _react.useState)(''),
      _useState46 = (0, _slicedToArray2.default)(_useState45, 2),
      panNumber = _useState46[0],
      setPanNumber = _useState46[1];
    var _useState47 = (0, _react.useState)(''),
      _useState48 = (0, _slicedToArray2.default)(_useState47, 2),
      panNumberError = _useState48[0],
      setPanNumberError = _useState48[1];
    (0, _react.useEffect)(function () {
      var data = props.data;
      setNomineeId(data.nominee_id);
      setName(data.name != null ? data.name : '');
      setRelationId(data.relation_id && data.relation_id);
      setRelationIdName(data.relation_name ? data.relation_name : '');
      setAllocation(data.allocation != null ? "" + data.allocation : '');
      setDateofbirth(data.dob != null ? data.dob : '');
      setIsMinor(data.is_minor);
      setGuardianName(data.guardian_name != null ? data.guardian_name : '');
      setGuardianRelationId(data.guardian_relationship_id && data.guardian_relationship_id);
      setGuardianRelationIdName(data.guardian_relationship_name ? data.guardian_relationship_name : '');
      setPanNumber(data.guardian_pan != null ? data.guardian_pan : '');
    }, [props.data]);
    (0, _react.useEffect)(function () {
      var today = new Date();
      var year = today.getFullYear();
      var month = today.getMonth();
      var day = today.getDate() - 1;
      var max_date = new Date(day, month, year);
      setMaxDate(max_date);
    }, []);
    (0, _react.useEffect)(function () {
      setAllocationMismatch(props.isAllocationMismatched);
      if (props.isAllocationMismatched == true) {
        var _allocationRef$curren;
        (_allocationRef$curren = allocationRef.current) == null ? undefined : _allocationRef$curren.focus();
      }
    }, [props.isAllocationMismatched]);
    (0, _react.useEffect)(function () {
      setNomineeErrors(props.error[props.index] == undefined ? {} : props.error[props.index]);
    }, [props.error]);
    (0, _react.useEffect)(function () {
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
    function _updateNominee() {
      var data = {
        name: name,
        dob: dateofbirth,
        allocation: allocation,
        relation_id: relationId,
        relation_name: relationIdName,
        guardian_name: guardianName,
        guardian_relationship_id: guardianRelationId,
        guardian_relationship_name: guardianRelationIdName,
        nominee_id: nomineeId,
        guardian_pan: panNumber
      };
      props.dataCallback(data, props.index);
    }
    (0, _react.useEffect)(function () {
      setNameError('');
      _updateNominee();
    }, [name]);
    (0, _react.useEffect)(function () {
      setDateofBirthError('');
      _updateNominee();
    }, [dateofbirth]);
    (0, _react.useEffect)(function () {
      setAllocationError('');
      _updateNominee();
    }, [allocation]);
    (0, _react.useEffect)(function () {
      setRelationIdError('');
      _updateNominee();
    }, [relationId]);
    (0, _react.useEffect)(function () {
      setGuardianNameError('');
      _updateNominee();
    }, [guardianName]);
    (0, _react.useEffect)(function () {
      setGuardianRelationIdError('');
      _updateNominee();
    }, [guardianRelationId]);
    (0, _react.useEffect)(function () {
      setPanNumberError('');
      _updateNominee();
    }, [panNumber]);
    function _handleDatePicker(status, data) {
      var age = (0, _converter._getAge)(data.date);
      setDateofbirth(data.string);
      if (age < 18) {
        setIsMinor(true);
      } else {
        setIsMinor(false);
      }
      setCalendarVisible(false);
    }
    ;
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
    function _deleteNominee() {
      props.onDeleteNominee(props.index);
      setNameError('');
      setRelationIdError('');
      setAllocationError('');
      setDateofBirthError('');
      setGuardianNameError('');
      setGuardianRelationIdError('');
    }
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      style: [_Theme.Styles.borderWidth1, _Theme.Styles.borderRadius8, _Theme.Styles.borderColorSoftPeachGrey, _Theme.Styles.marginBottom16],
      children: [(0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
        activeOpacity: _Theme.CONSTANTS.activeOpacity,
        style: [_Theme.Styles.row, _Theme.Styles.paddingTop16, _Theme.Styles.paddingHorizontal16, _Theme.Styles.spaceBetween],
        onPress: function onPress() {
          return props.handleNomineeActiveSections(props.index);
        },
        children: [(0, _jsxRuntime.jsxs)(_reactNative.Text, {
          style: [_Theme.Styles.fontSize16, _Theme.Styles.lineHeight22, _Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme],
          children: ["Nominee ", props.index + 1]
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.row, _Theme.Styles.marginBottom16],
          children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
            activeOpacity: _Theme.CONSTANTS.activeOpacity,
            hitSlop: _Theme.CONSTANTS.normalHitSlop,
            style: [_Theme.Styles.paddingRight10],
            onPress: function onPress() {
              return _deleteNominee();
            },
            children: (0, _jsxRuntime.jsx)(Icon, {
              name: "delete",
              size: _Theme.CONSTANTS.Width24,
              color: _Theme.COLORS.ERR_RED
            })
          }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
            activeOpacity: _Theme.CONSTANTS.activeOpacity,
            style: [_Theme.Styles.marginLeft10],
            onPress: function onPress() {
              return props.handleNomineeActiveSections(props.index);
            },
            children: (0, _jsxRuntime.jsx)(Icon, {
              name: "chevron-right",
              size: _Theme.CONSTANTS.Width20,
              color: _Theme.COLORS.THEME_BLACK,
              style: [props.isActive == true ? _Theme.Styles.transForm270 : _Theme.Styles.transForm90]
            })
          })]
        })]
      }), props.isActive == true && (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.paddingHorizontal16],
        children: [(0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
          label: "Name",
          value: name,
          error: nameError,
          inputRef: nameRef,
          isMandatory: true,
          keyboardType: 'default',
          returnKeyType: 'done',
          placeHolder: "Name",
          autoCapitalize: 'words',
          onSubmitEditing: function onSubmitEditing() {
            return nameRef.current.blur();
          },
          onChangeText: function onChangeText(val) {
            setName(val);
          }
        }), (0, _jsxRuntime.jsx)(_FormElement.DropdownList, {
          name: 'Relation',
          label: 'Choose the relation',
          error: relationIdError,
          isMandatory: true,
          data: relationData,
          selectedId: relationId,
          onSelect: function onSelect(id, status) {
            return _handleRelation(id, status, 1);
          }
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.row],
          children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.flexTwo, _Theme.Styles.marginRight8],
            children: (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
              label: "Allocation %",
              value: allocation,
              error: allocationError.length > 0 ? allocationError : allocationMismatch == true ? "Total allocations must be 100%" : '',
              inputRef: allocationRef,
              keyboardType: "numeric",
              returnKeyType: 'done',
              placeHolder: '45',
              maxLength: 3,
              isMandatory: true,
              onSubmitEditing: function onSubmitEditing() {
                return allocationRef.current.blur();
              },
              onChangeText: function onChangeText(val) {
                setAllocation(val);
                props.handleAllocationMismatch();
              }
            })
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.flexTwo],
            children: (0, _jsxRuntime.jsx)(_FormElement.CustomDatePicker, {
              label: "Date of birth",
              type: 1,
              value: dateofbirth,
              error: dateofbirthError,
              inputRef: dateofbirthRef,
              isMandatory: true,
              editable: false,
              icon: 'calendar',
              maxDate: new Date(),
              onConfirm: _handleDatePicker
            })
          })]
        }), isMinor == true && (0, _jsxRuntime.jsxs)(_reactNative.View, {
          children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.marginBottom8],
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24],
              children: "Since the nominee is under 18 years old, you must have to submit Guardian and relation with Guardian"
            })
          }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
            label: "Guardian name",
            value: guardianName,
            error: guardianNameError,
            inputRef: guardianNameRef,
            isMandatory: true,
            keyboardType: 'default',
            returnKeyType: 'done',
            placeHolder: "Name",
            autoCapitalize: 'words',
            onSubmitEditing: function onSubmitEditing() {
              return guardianNameRef.current.blur();
            },
            onChangeText: function onChangeText(val) {
              setGuardianName(val);
            }
          }), (0, _jsxRuntime.jsx)(_FormElement.DropdownList, {
            name: 'Relation',
            label: 'Choose the relation',
            error: guardianRelationIdError,
            isMandatory: true,
            data: minorRelationData,
            selectedId: guardianRelationId,
            onSelect: function onSelect(id, status) {
              return _handleRelation(id, status, 2);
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
