  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = NomineeDetail;
  var _objectWithoutProperties2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[3]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[4]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[5]);
  var _converter = _$$_REQUIRE(_dependencyMap[6]);
  var _Theme = _$$_REQUIRE(_dependencyMap[7]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[8]);
  var _Store = _$$_REQUIRE(_dependencyMap[9]);
  var _countriesDropdown = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[10]));
  var _Service = _$$_REQUIRE(_dependencyMap[11]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[12]));
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[13]);
  var _excluded = ["name"];
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  function NomineeDetail(props) {
    var _props$general_data, _props$general_data2;
    var nameRef = (0, _react.useRef)();
    var allocationRef = (0, _react.useRef)();
    var dateofbirthRef = (0, _react.useRef)();
    var relationRef = (0, _react.useRef)();
    var guardianNameRef = (0, _react.useRef)();
    var panRef = (0, _react.useRef)();
    var guardianDocumentNameRef = (0, _react.useRef)();
    var guardianPhoneRef = (0, _react.useRef)();
    var guardianEmailRef = (0, _react.useRef)();
    var guardianAddressline1Ref = (0, _react.useRef)();
    var guardianStateRef = (0, _react.useRef)();
    var guardianCityRef = (0, _react.useRef)();
    var guardianPincodeRef = (0, _react.useRef)();
    var documentNameRef = (0, _react.useRef)();
    var addressline1Ref = (0, _react.useRef)();
    var stateRef = (0, _react.useRef)();
    var cityRef = (0, _react.useRef)();
    var pincodeRef = (0, _react.useRef)();
    var phoneRef = (0, _react.useRef)();
    var emailRef = (0, _react.useRef)();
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
      _useState0 = (0, _slicedToArray2.default)(_useState9, 2),
      nomineeId = _useState0[0],
      setNomineeId = _useState0[1];
    var _useState1 = (0, _react.useState)(''),
      _useState10 = (0, _slicedToArray2.default)(_useState1, 2),
      name = _useState10[0],
      setName = _useState10[1];
    var _useState11 = (0, _react.useState)(''),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      nameError = _useState12[0],
      setNameError = _useState12[1];
    var _useState13 = (0, _react.useState)(''),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      relationId = _useState14[0],
      setRelationId = _useState14[1];
    var _useState15 = (0, _react.useState)(''),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      relationIdError = _useState16[0],
      setRelationIdError = _useState16[1];
    var _useState17 = (0, _react.useState)(''),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 2),
      relationIdName = _useState18[0],
      setRelationIdName = _useState18[1];
    var _useState19 = (0, _react.useState)(''),
      _useState20 = (0, _slicedToArray2.default)(_useState19, 2),
      allocation = _useState20[0],
      setAllocation = _useState20[1];
    var _useState21 = (0, _react.useState)(''),
      _useState22 = (0, _slicedToArray2.default)(_useState21, 2),
      allocationError = _useState22[0],
      setAllocationError = _useState22[1];
    var _useState23 = (0, _react.useState)(''),
      _useState24 = (0, _slicedToArray2.default)(_useState23, 2),
      dateofbirth = _useState24[0],
      setDateofbirth = _useState24[1];
    var _useState25 = (0, _react.useState)(''),
      _useState26 = (0, _slicedToArray2.default)(_useState25, 2),
      dateofbirthError = _useState26[0],
      setDateofBirthError = _useState26[1];
    var _useState27 = (0, _react.useState)(false),
      _useState28 = (0, _slicedToArray2.default)(_useState27, 2),
      isMinor = _useState28[0],
      setIsMinor = _useState28[1];
    var _useState29 = (0, _react.useState)(''),
      _useState30 = (0, _slicedToArray2.default)(_useState29, 2),
      guardianName = _useState30[0],
      setGuardianName = _useState30[1];
    var _useState31 = (0, _react.useState)(''),
      _useState32 = (0, _slicedToArray2.default)(_useState31, 2),
      guardianNameError = _useState32[0],
      setGuardianNameError = _useState32[1];
    var _useState33 = (0, _react.useState)(''),
      _useState34 = (0, _slicedToArray2.default)(_useState33, 2),
      guardianRelationId = _useState34[0],
      setGuardianRelationId = _useState34[1];
    var _useState35 = (0, _react.useState)(''),
      _useState36 = (0, _slicedToArray2.default)(_useState35, 2),
      guardianRelationIdError = _useState36[0],
      setGuardianRelationIdError = _useState36[1];
    var _useState37 = (0, _react.useState)(''),
      _useState38 = (0, _slicedToArray2.default)(_useState37, 2),
      guardianRelationIdName = _useState38[0],
      setGuardianRelationIdName = _useState38[1];
    var _useState39 = (0, _react.useState)(props.isAllocationMismatched),
      _useState40 = (0, _slicedToArray2.default)(_useState39, 2),
      allocationMismatch = _useState40[0],
      setAllocationMismatch = _useState40[1];
    var _useState41 = (0, _react.useState)([]),
      _useState42 = (0, _slicedToArray2.default)(_useState41, 2),
      nomineeErrors = _useState42[0],
      setNomineeErrors = _useState42[1];
    var _useState43 = (0, _react.useState)(''),
      _useState44 = (0, _slicedToArray2.default)(_useState43, 2),
      panNumber = _useState44[0],
      setPanNumber = _useState44[1];
    var _useState45 = (0, _react.useState)(''),
      _useState46 = (0, _slicedToArray2.default)(_useState45, 2),
      panNumberError = _useState46[0],
      setPanNumberError = _useState46[1];
    var _useState47 = (0, _react.useState)(null),
      _useState48 = (0, _slicedToArray2.default)(_useState47, 2),
      guardianDocumentId = _useState48[0],
      setGuardianDocumentId = _useState48[1];
    var _useState49 = (0, _react.useState)(''),
      _useState50 = (0, _slicedToArray2.default)(_useState49, 2),
      selectedGuardianDocumentName = _useState50[0],
      setSelectedGuardianDocumentName = _useState50[1];
    var _useState51 = (0, _react.useState)(''),
      _useState52 = (0, _slicedToArray2.default)(_useState51, 2),
      guardianDocumentIdError = _useState52[0],
      setGuardianDocumentIdError = _useState52[1];
    var _useState53 = (0, _react.useState)(''),
      _useState54 = (0, _slicedToArray2.default)(_useState53, 2),
      guardianDocumentName = _useState54[0],
      setGuardianDocumentName = _useState54[1];
    var _useState55 = (0, _react.useState)(''),
      _useState56 = (0, _slicedToArray2.default)(_useState55, 2),
      guardianDocumentNameError = _useState56[0],
      setGuardianDocumentNameError = _useState56[1];
    var _useState57 = (0, _react.useState)(null),
      _useState58 = (0, _slicedToArray2.default)(_useState57, 2),
      documentId = _useState58[0],
      setDocumentId = _useState58[1];
    var _useState59 = (0, _react.useState)(''),
      _useState60 = (0, _slicedToArray2.default)(_useState59, 2),
      documentIdError = _useState60[0],
      setDocumentIdError = _useState60[1];
    var _useState61 = (0, _react.useState)(''),
      _useState62 = (0, _slicedToArray2.default)(_useState61, 2),
      documentName = _useState62[0],
      setDocumentName = _useState62[1];
    var _useState63 = (0, _react.useState)(''),
      _useState64 = (0, _slicedToArray2.default)(_useState63, 2),
      documentNameError = _useState64[0],
      setDocumentNameError = _useState64[1];
    var _useState65 = (0, _react.useState)(''),
      _useState66 = (0, _slicedToArray2.default)(_useState65, 2),
      phone = _useState66[0],
      setPhone = _useState66[1];
    var _useState67 = (0, _react.useState)(''),
      _useState68 = (0, _slicedToArray2.default)(_useState67, 2),
      phoneError = _useState68[0],
      setPhoneError = _useState68[1];
    var _useState69 = (0, _react.useState)(''),
      _useState70 = (0, _slicedToArray2.default)(_useState69, 2),
      email = _useState70[0],
      setEmail = _useState70[1];
    var _useState71 = (0, _react.useState)(''),
      _useState72 = (0, _slicedToArray2.default)(_useState71, 2),
      emailError = _useState72[0],
      setEmailError = _useState72[1];
    var _useState73 = (0, _react.useState)(''),
      _useState74 = (0, _slicedToArray2.default)(_useState73, 2),
      guardianPhone = _useState74[0],
      setGuardianPhone = _useState74[1];
    var _useState75 = (0, _react.useState)(''),
      _useState76 = (0, _slicedToArray2.default)(_useState75, 2),
      guardianPhoneError = _useState76[0],
      setGuardianPhoneError = _useState76[1];
    var _useState77 = (0, _react.useState)(''),
      _useState78 = (0, _slicedToArray2.default)(_useState77, 2),
      guardianEmail = _useState78[0],
      setGuardianEmail = _useState78[1];
    var _useState79 = (0, _react.useState)(''),
      _useState80 = (0, _slicedToArray2.default)(_useState79, 2),
      guardianEmailError = _useState80[0],
      setGuardianEmailError = _useState80[1];
    var _useState81 = (0, _react.useState)(null),
      _useState82 = (0, _slicedToArray2.default)(_useState81, 2),
      countryId = _useState82[0],
      setCountryId = _useState82[1];
    var _useState83 = (0, _react.useState)(''),
      _useState84 = (0, _slicedToArray2.default)(_useState83, 2),
      countryIdError = _useState84[0],
      setCountryIdError = _useState84[1];
    var _useState85 = (0, _react.useState)(''),
      _useState86 = (0, _slicedToArray2.default)(_useState85, 2),
      addressline1 = _useState86[0],
      setAddressline1 = _useState86[1];
    var _useState87 = (0, _react.useState)(''),
      _useState88 = (0, _slicedToArray2.default)(_useState87, 2),
      addressline1Error = _useState88[0],
      setAddressline1Error = _useState88[1];
    var _useState89 = (0, _react.useState)(null),
      _useState90 = (0, _slicedToArray2.default)(_useState89, 2),
      stateId = _useState90[0],
      setStateId = _useState90[1];
    var _useState91 = (0, _react.useState)(''),
      _useState92 = (0, _slicedToArray2.default)(_useState91, 2),
      stateName = _useState92[0],
      setStateName = _useState92[1];
    var _useState93 = (0, _react.useState)(''),
      _useState94 = (0, _slicedToArray2.default)(_useState93, 2),
      stateNameError = _useState94[0],
      setStateNameError = _useState94[1];
    var _useState95 = (0, _react.useState)(''),
      _useState96 = (0, _slicedToArray2.default)(_useState95, 2),
      stateIdError = _useState96[0],
      setStateIdError = _useState96[1];
    var _useState97 = (0, _react.useState)([]),
      _useState98 = (0, _slicedToArray2.default)(_useState97, 2),
      cityData = _useState98[0],
      setCityData = _useState98[1];
    var _useState99 = (0, _react.useState)(null),
      _useState100 = (0, _slicedToArray2.default)(_useState99, 2),
      cityId = _useState100[0],
      setCityId = _useState100[1];
    var _useState101 = (0, _react.useState)(''),
      _useState102 = (0, _slicedToArray2.default)(_useState101, 2),
      cityName = _useState102[0],
      setCityName = _useState102[1];
    var _useState103 = (0, _react.useState)(''),
      _useState104 = (0, _slicedToArray2.default)(_useState103, 2),
      cityNameError = _useState104[0],
      setCityNameError = _useState104[1];
    var _useState105 = (0, _react.useState)(''),
      _useState106 = (0, _slicedToArray2.default)(_useState105, 2),
      cityIdError = _useState106[0],
      setCityIdError = _useState106[1];
    var _useState107 = (0, _react.useState)(''),
      _useState108 = (0, _slicedToArray2.default)(_useState107, 2),
      pincode = _useState108[0],
      setPincode = _useState108[1];
    var _useState109 = (0, _react.useState)(''),
      _useState110 = (0, _slicedToArray2.default)(_useState109, 2),
      pincodeError = _useState110[0],
      setPincodeError = _useState110[1];
    var _useState111 = (0, _react.useState)(''),
      _useState112 = (0, _slicedToArray2.default)(_useState111, 2),
      guardianCountryId = _useState112[0],
      setGuardianCountryId = _useState112[1];
    var _useState113 = (0, _react.useState)(''),
      _useState114 = (0, _slicedToArray2.default)(_useState113, 2),
      guardianCountryIdName = _useState114[0],
      setGuardianCountryIdName = _useState114[1];
    var _useState115 = (0, _react.useState)(''),
      _useState116 = (0, _slicedToArray2.default)(_useState115, 2),
      guardianCountryIdError = _useState116[0],
      setGuardianCountryIdError = _useState116[1];
    var _useState117 = (0, _react.useState)(''),
      _useState118 = (0, _slicedToArray2.default)(_useState117, 2),
      guardianAddressline1 = _useState118[0],
      setGuardianAddressline1 = _useState118[1];
    var _useState119 = (0, _react.useState)(''),
      _useState120 = (0, _slicedToArray2.default)(_useState119, 2),
      guardianAddressline1Error = _useState120[0],
      setGuardianAddressline1Error = _useState120[1];
    var _useState121 = (0, _react.useState)(null),
      _useState122 = (0, _slicedToArray2.default)(_useState121, 2),
      guardianStateId = _useState122[0],
      setGuardianStateId = _useState122[1];
    var _useState123 = (0, _react.useState)(''),
      _useState124 = (0, _slicedToArray2.default)(_useState123, 2),
      guardianStateIdError = _useState124[0],
      setGuardianStateIdError = _useState124[1];
    var _useState125 = (0, _react.useState)(''),
      _useState126 = (0, _slicedToArray2.default)(_useState125, 2),
      guardianStateName = _useState126[0],
      setGuardianStateName = _useState126[1];
    var _useState127 = (0, _react.useState)(''),
      _useState128 = (0, _slicedToArray2.default)(_useState127, 2),
      guardianStateNameError = _useState128[0],
      setGuardianStateNameError = _useState128[1];
    var _useState129 = (0, _react.useState)(null),
      _useState130 = (0, _slicedToArray2.default)(_useState129, 2),
      guardianCityId = _useState130[0],
      setGuardianCityId = _useState130[1];
    var _useState131 = (0, _react.useState)(''),
      _useState132 = (0, _slicedToArray2.default)(_useState131, 2),
      guardianCityIdError = _useState132[0],
      setGuardianCityIdError = _useState132[1];
    var _useState133 = (0, _react.useState)(''),
      _useState134 = (0, _slicedToArray2.default)(_useState133, 2),
      guardianCityName = _useState134[0],
      setGuardianCityName = _useState134[1];
    var _useState135 = (0, _react.useState)(''),
      _useState136 = (0, _slicedToArray2.default)(_useState135, 2),
      guardianCityNameError = _useState136[0],
      setGuardianCityNameError = _useState136[1];
    var _useState137 = (0, _react.useState)(''),
      _useState138 = (0, _slicedToArray2.default)(_useState137, 2),
      guardianPincode = _useState138[0],
      setGuardianPincode = _useState138[1];
    var _useState139 = (0, _react.useState)(''),
      _useState140 = (0, _slicedToArray2.default)(_useState139, 2),
      guardianPincodeError = _useState140[0],
      setGuardianPincodeError = _useState140[1];
    (0, _react.useEffect)(function () {
      var _data$contact_detail, _data$guardian_contac, _data$guardian_contac2, _data$contact_detail2, _data$guardian_contac3, _data$guardian_contac4, _data$address, _data$address2, _data$guardian_addres, _data$guardian_addres2, _data$guardian_addres3, _data$address3, _data$address4, _data$address5, _data$address6, _data$address7, _data$address8, _data$guardian_addres4, _data$guardian_addres5, _data$address9, _data$address0, _data$address1, _data$guardian_addres6, _data$guardian_addres7, _data$guardian_addres8, _data$address10, _data$guardian_addres9;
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
      setGuardianDocumentId(data != null && data.guardian_proof_type ? data.guardian_proof_type : null);
      setSelectedGuardianDocumentName(data.guardian_id_proof_number ? data.guardian_id_proof_number : null);
      setDocumentId(data.identity_proof_type ? data.identity_proof_type : null);
      setDocumentName(data.id_proof_number ? data.id_proof_number : null);
      setPhone(data != null && (_data$contact_detail = data.contact_detail) != null && _data$contact_detail.mobile ? data.contact_detail.mobile : '');
      setGuardianPhone(data != null && (_data$guardian_contac = data.guardian_contact_details) != null && _data$guardian_contac.mobile ? data == null ? undefined : (_data$guardian_contac2 = data.guardian_contact_details) == null ? undefined : _data$guardian_contac2.mobile : '');
      setEmail(data != null && (_data$contact_detail2 = data.contact_detail) != null && _data$contact_detail2.email ? data == null ? undefined : data.contact_detail.email : '');
      setGuardianEmail(data != null && (_data$guardian_contac3 = data.guardian_contact_details) != null && _data$guardian_contac3.email ? data == null ? undefined : (_data$guardian_contac4 = data.guardian_contact_details) == null ? undefined : _data$guardian_contac4.email : '');
      setCountryId(data != null && (_data$address = data.address) != null && _data$address.country_id ? data == null ? undefined : (_data$address2 = data.address) == null ? undefined : _data$address2.country_id : null);
      setGuardianCountryId(data != null && (_data$guardian_addres = data.guardian_address) != null && _data$guardian_addres.country_id ? (_data$guardian_addres2 = data.guardian_address) == null ? undefined : _data$guardian_addres2.country_id : null);
      setGuardianCountryIdName(data.guardian_countryId_name ? data.guardian_countryId_name : '');
      setGuardianAddressline1(data != null && (_data$guardian_addres3 = data.guardian_address) != null && _data$guardian_addres3.line1 ? data.guardian_address.line1 : null), setAddressline1(data != null && (_data$address3 = data.address) != null && _data$address3.line_1 ? data == null ? undefined : (_data$address4 = data.address) == null ? undefined : _data$address4.line_1 : null);
      setStateId(data != null && (_data$address5 = data.address) != null && _data$address5.state_id ? data == null ? undefined : (_data$address6 = data.address) == null ? undefined : _data$address6.state_id : null);
      setStateName(data != null && (_data$address7 = data.address) != null && _data$address7.state ? data == null ? undefined : (_data$address8 = data.address) == null ? undefined : _data$address8.state : '');
      setGuardianStateId(data != null && (_data$guardian_addres4 = data.guardian_address) != null && _data$guardian_addres4.state_id ? data.guardian_address.state_id : null);
      setGuardianStateName(data != null && (_data$guardian_addres5 = data.guardian_address) != null && _data$guardian_addres5.state ? data.guardian_address.state : '');
      setCityId(data != null && (_data$address9 = data.address) != null && _data$address9.city_id ? data.address.city_id : null);
      setCityName(data != null && (_data$address0 = data.address) != null && _data$address0.city ? data == null ? undefined : (_data$address1 = data.address) == null ? undefined : _data$address1.city : '');
      setGuardianCityId(data != null && (_data$guardian_addres6 = data.guardian_address) != null && _data$guardian_addres6.city_id ? (_data$guardian_addres7 = data.guardian_address) == null ? undefined : _data$guardian_addres7.city_id : null);
      setGuardianCityName(data != null && (_data$guardian_addres8 = data.guardian_address) != null && _data$guardian_addres8.city ? data.guardian_address.city : '');
      setPincode(data != null && (_data$address10 = data.address) != null && _data$address10.pincode ? data.address.pincode : '');
      setGuardianPincode(data != null && (_data$guardian_addres9 = data.guardian_address) != null && _data$guardian_addres9.pincode ? data == null ? undefined : data.guardian_address.pincode : '');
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
      if (stateId != null && countryId == 12 || guardianStateId != null && guardianCountryId == 12) {
        _getCityList(1);
      }
    }, [stateId, guardianStateId]);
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
        setDocumentIdError('');
        setGuardianDocumentIdError('');
        setDocumentNameError('');
        setGuardianDocumentNameError('');
        setPhoneError('');
        setGuardianPhoneError('');
        setEmailError('');
        setGuardianEmailError('');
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
          nameRef == null ? undefined : nameRef.current.focus();
        } else if (nomineeErrors.relationId) {
          setRelationIdError(nomineeErrors.relationId);
        } else if (nomineeErrors.allocation) {
          setAllocationError(nomineeErrors.allocation);
          allocationRef == null ? undefined : allocationRef.current.focus();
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
          } else if (nomineeErrors != null && nomineeErrors.guardianphone) {
            setGuardianPhoneError(nomineeErrors.guardianphone);
            guardianPhoneRef.current.blur();
          } else if (nomineeErrors != null && nomineeErrors.guardianemail) {
            setGuardianEmailError(nomineeErrors.guardianemail);
            guardianEmailRef.current.blur();
          } else if (nomineeErrors != null && nomineeErrors.guardiancountryid) {
            setGuardianCountryIdError(nomineeErrors.guardiancountryid);
          } else if (nomineeErrors != null && nomineeErrors.guardianaddressline) {
            setGuardianAddressline1Error(nomineeErrors.guardianaddressline);
            guardianAddressline1Ref.current.blur();
          } else if (nomineeErrors != null && nomineeErrors.guardianstateid) {
            setGuardianStateIdError(nomineeErrors.guardianstateid);
          } else if (nomineeErrors != null && nomineeErrors.graudianstatename) {
            setGuardianStateNameError(nomineeErrors.graudianstatename);
          } else if (nomineeErrors != null && nomineeErrors.guardiancityid) {
            setGuardianCityIdError(nomineeErrors.guardiancityid);
          } else if (nomineeErrors != null && nomineeErrors.guardiancityname) {
            setGuardianCityNameError(nomineeErrors.guardiancityname);
          } else if (nomineeErrors != null && nomineeErrors.guardianpincode) {
            setGuardianPincodeError(nomineeErrors.guardianpincode);
          }
        } else {
          if (nomineeErrors.documentid) {
            setDocumentIdError(nomineeErrors.documentid);
          } else if (nomineeErrors.documentname) {
            var _documentNameRef$curr;
            setDocumentNameError(nomineeErrors.documentname);
            documentNameRef == null ? undefined : (_documentNameRef$curr = documentNameRef.current) == null ? undefined : _documentNameRef$curr.focus();
          } else if (nomineeErrors != null && nomineeErrors.phonenumber) {
            setPhoneError(nomineeErrors.phonenumber);
            phoneRef.current.blur();
          } else if (nomineeErrors != null && nomineeErrors.emailid) {
            setEmailError(nomineeErrors.emailid);
            emailRef.current.blur();
          } else if (nomineeErrors != null && nomineeErrors.countryid) {
            setCountryIdError(nomineeErrors.countryid);
          } else if (nomineeErrors != null && nomineeErrors.addressline) {
            setAddressline1Error(nomineeErrors.addressline);
          } else if (nomineeErrors != null && nomineeErrors.stateid) {
            setStateIdError(nomineeErrors.stateid);
          } else if (nomineeErrors != null && nomineeErrors.statename) {
            setStateNameError(nomineeErrors == null ? undefined : nomineeErrors.statename);
          } else if (nomineeErrors != null && nomineeErrors.cityid) {
            setCityIdError(nomineeErrors == null ? undefined : nomineeErrors.cityid);
          } else if (nomineeErrors != null && nomineeErrors.cityname) {
            setCityNameError(nomineeErrors == null ? undefined : nomineeErrors.cityname);
          } else if (nomineeErrors != null && nomineeErrors.nomineepincode) {
            setPincodeError(nomineeErrors.nomineepincode);
          }
        }
      }
    }, [nomineeErrors]);
    function _updateNominee() {
      var data = {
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
        contact_detail: {
          phonenumber: phone,
          countrycode: '+91',
          emailid: email
        },
        nominee_address: {
          countryid: countryId,
          addressline: addressline1,
          stateid: stateId,
          statename: stateName,
          cityid: cityId,
          cityname: cityName,
          nomineepincode: pincode
        },
        guardian_contact_detail: {
          guardianphone: guardianPhone,
          countrycode: '+91',
          guardianemail: guardianEmail
        },
        guardian_address: {
          guardiancountryid: guardianCountryId,
          guardianaddressline: guardianAddressline1,
          guardianstateid: guardianStateId,
          graudianstatename: guardianStateName,
          guardiancityid: guardianCityId,
          guardiancityname: guardianCityName,
          guardianpincode: guardianPincode
        }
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
    (0, _react.useEffect)(function () {
      setGuardianDocumentIdError('');
      _updateNominee();
    }, [guardianDocumentId]);
    (0, _react.useEffect)(function () {
      setDocumentIdError('');
      _updateNominee();
    }, [documentId]);
    (0, _react.useEffect)(function () {
      setDocumentNameError('');
      _updateNominee();
    }, [documentName]);
    (0, _react.useEffect)(function () {
      setGuardianDocumentNameError('');
      _updateNominee();
    }, [selectedGuardianDocumentName]);
    (0, _react.useEffect)(function () {
      setGuardianPhoneError('');
      _updateNominee();
    }, [guardianPhone]);
    (0, _react.useEffect)(function () {
      setPhoneError('');
      _updateNominee();
    }, [phone]);
    (0, _react.useEffect)(function () {
      setEmailError('');
      _updateNominee();
    }, [email]);
    (0, _react.useEffect)(function () {
      setGuardianEmailError('');
      _updateNominee();
    }, [guardianEmail]);
    (0, _react.useEffect)(function () {
      setGuardianCountryIdError('');
      _updateNominee();
    }, [guardianCountryId]);
    (0, _react.useEffect)(function () {
      setCountryIdError('');
      _updateNominee();
    }, [countryId]);
    (0, _react.useEffect)(function () {
      setAddressline1Error('');
      _updateNominee();
    }, [addressline1]);
    (0, _react.useEffect)(function () {
      setGuardianAddressline1Error('');
      _updateNominee();
    }, [guardianAddressline1]);
    (0, _react.useEffect)(function () {
      setStateIdError('');
      _updateNominee();
    }, [stateId]);
    (0, _react.useEffect)(function () {
      setStateNameError('');
      _updateNominee();
    }, [stateName]);
    (0, _react.useEffect)(function () {
      setGuardianStateIdError('');
      _updateNominee();
    }, [guardianStateId]);
    (0, _react.useEffect)(function () {
      setGuardianStateNameError('');
      _updateNominee();
    }, [guardianStateName]);
    (0, _react.useEffect)(function () {
      setCityIdError('');
      _updateNominee();
    }, [cityId]);
    (0, _react.useEffect)(function () {
      setCityNameError('');
      _updateNominee();
    }, [cityName]);
    (0, _react.useEffect)(function () {
      setGuardianCityIdError('');
      _updateNominee();
    }, [guardianCityId]);
    (0, _react.useEffect)(function () {
      setGuardianCityNameError('');
      _updateNominee();
    }, [guardianCityName]);
    (0, _react.useEffect)(function () {
      setPincodeError('');
      _updateNominee();
    }, [pincode]);
    (0, _react.useEffect)(function () {
      setGuardianPincodeError('');
      _updateNominee();
    }, [guardianPincode]);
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
    var _handleDropdown = function _handleDropdown(id, status, type) {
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
          setCountryIdError('');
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
    };
    var _handlePhone = function _handlePhone(value, type) {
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
    var _getCityList = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* (type) {
        var api = 'general/cities';
        var isGet = false;
        var params = {
          state_id: type == 1 ? isMinor == true ? guardianStateId : stateId : null
        };
        try {
          if (type == 1) {
            setCityData([]);
          }
          var response = yield (0, _Service.Service)(isGet, api, params);
          if (response.status_code == 200) {
            var data = response.data;
            var cities_data = data.map(function (_ref2) {
              var name = _ref2.name,
                rest = (0, _objectWithoutProperties2.default)(_ref2, _excluded);
              return Object.assign({
                display_name: name
              }, rest);
            });
            if (type == 1) {
              setCityData(cities_data);
            }
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
          }
          ;
        } catch (error) {}
      });
      return function _getCityList(_x) {
        return _ref.apply(this, arguments);
      };
    }();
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
            return _handleDropdown(id, status, 1);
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
        }), isMinor == true ? (0, _jsxRuntime.jsxs)(_reactNative.View, {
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
              return _handleDropdown(id, status, 2);
            }
          }), (0, _jsxRuntime.jsx)(_FormElement.DropdownList, {
            name: 'Guardian select Identity document',
            label: 'Choose the document',
            error: guardianDocumentIdError,
            isMandatory: true,
            data: props == null ? undefined : (_props$general_data = props.general_data) == null ? undefined : _props$general_data.nominee_identity_type,
            selectedId: guardianDocumentId,
            onSelect: function onSelect(id, status) {
              _handleDropdown(id, status, 3);
            }
          }), guardianDocumentId != null && (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
            label: "Guardian identity document number",
            value: selectedGuardianDocumentName,
            error: guardianDocumentNameError,
            inputRef: guardianDocumentNameRef,
            isMandatory: true,
            keyboardType: 'default',
            returnKeyType: 'done',
            placeHolder: "John Honai",
            autoCapitalize: 'words',
            onSubmitEditing: function onSubmitEditing() {
              return guardianPhoneRef.current.blur();
            },
            onChangeText: function onChangeText(val) {
              return setGuardianDocumentName(val);
            }
          }), (0, _jsxRuntime.jsx)(_FormElement.PhoneTextInput, {
            label: 'Guardian mobile number',
            value: guardianPhone,
            isMandatory: true,
            editable: true,
            phone_country_code: false,
            inputRef: guardianPhoneRef,
            placeholder: '9876543210',
            error: guardianPhoneError,
            onChangeStatus: true,
            onChangeValue: function onChangeValue(value) {
              return _handlePhone(value, 1);
            }
          }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
            label: "Guardian email ID",
            value: guardianEmail,
            error: guardianEmailError,
            inputRef: guardianEmailRef,
            isMandatory: true,
            keyboardType: 'email-address',
            returnKeyType: 'done',
            autoCapitalize: 'none',
            placeHolder: "johndoe@gmail.com",
            onSubmitEditing: function onSubmitEditing() {
              return guardianEmailRef.current.blur();
            },
            onChangeText: function onChangeText(val) {
              setGuardianEmail(val);
            }
          }), (0, _jsxRuntime.jsx)(_countriesDropdown.default, {
            name: 'Guardian country',
            label: 'Choose country',
            error: guardianCountryIdError,
            isMandatory: true,
            data: props == null ? undefined : props.country_data,
            selectedId: guardianCountryId,
            onSelect: function onSelect(id, status) {
              return _handleDropdown(id, status, 4);
            }
          }), guardianCountryId != null && (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
            children: [(0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
              label: "Guardian address line 1",
              value: guardianAddressline1,
              error: guardianAddressline1Error,
              inputRef: guardianAddressline1Ref,
              isMandatory: true,
              keyboardType: 'default',
              returnKeyType: 'next',
              autoCapitalize: 'sentences',
              placeHolder: "Enter the address",
              onSubmitEditing: function onSubmitEditing() {
                return guardianAddressline1Ref.current.focus();
              },
              onChangeText: function onChangeText(val) {
                setGuardianAddressline1(val);
              }
            }), guardianCountryId == 12 ? (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
              children: [(0, _jsxRuntime.jsx)(_FormElement.DropdownList, {
                name: 'Guardian state',
                label: 'Select state',
                error: guardianStateIdError,
                isMandatory: true,
                data: props.state_data,
                selectedId: guardianStateId,
                onSelect: function onSelect(id, status, name) {
                  return _handleDropdown(id, status, 5, name);
                }
              }), (0, _jsxRuntime.jsx)(_FormElement.DropdownList, {
                name: 'Guardian city',
                label: 'Select your city',
                error: guardianCityIdError,
                isMandatory: true,
                searchInput: true,
                disabled: guardianStateId == null || (cityData == null ? undefined : cityData.length) == 0,
                data: cityData,
                type: 1,
                selectedId: {
                  'id': guardianCityId,
                  name: guardianCityName
                },
                onSelect: function onSelect(id, status, name) {
                  return _handleDropdown(id, status, 6, name);
                }
              })]
            }) : (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
              children: [(0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
                label: "Guardian state",
                value: guardianStateName,
                error: guardianStateNameError,
                inputRef: guardianStateRef,
                isMandatory: true,
                keyboardType: 'default',
                returnKeyType: 'next',
                autoCapitalize: 'sentences',
                placeHolder: "Enter the state",
                onSubmitEditing: function onSubmitEditing() {
                  return guardianCityRef.current.focus();
                },
                onChangeText: function onChangeText(val) {
                  setGuardianStateName(val);
                }
              }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
                label: "Guardian city",
                value: guardianCityName,
                error: guardianCityNameError,
                inputRef: guardianCityRef,
                isMandatory: true,
                keyboardType: 'default',
                returnKeyType: 'next',
                autoCapitalize: 'sentences',
                placeHolder: "Enter the city",
                onSubmitEditing: function onSubmitEditing() {
                  return guardianPincodeRef.current.focus();
                },
                onChangeText: function onChangeText(val) {
                  setGuardianCityName(val);
                }
              })]
            }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
              label: guardianCountryId == 12 ? 'Guardian pincode' : 'Zipcode',
              value: guardianPincode,
              error: guardianPincodeError,
              inputRef: guardianPincodeRef,
              isMandatory: true,
              maxLength: 6,
              keyboardType: "numeric",
              returnKeyType: 'done',
              placeHolder: guardianCountryId == 12 ? 'Enter your Pincode' : 'Enter your Zipcode',
              onSubmitEditing: function onSubmitEditing() {
                return guardianPincodeRef.current.blur();
              },
              onChangeText: function onChangeText(val) {
                setGuardianPincode(val);
              }
            })]
          })]
        }) : (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
          children: [(0, _jsxRuntime.jsx)(_FormElement.DropdownList, {
            name: 'Select Identity document*',
            label: 'Choose the document',
            error: documentIdError,
            isMandatory: true,
            data: props == null ? undefined : (_props$general_data2 = props.general_data) == null ? undefined : _props$general_data2.nominee_identity_type,
            selectedId: documentId,
            onSelect: function onSelect(id, status) {
              _handleDropdown(id, status, 7);
            }
          }), documentId != null && (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
            label: "Identity document number*",
            value: documentName,
            error: documentNameError,
            inputRef: documentNameRef,
            isMandatory: true,
            keyboardType: 'default',
            returnKeyType: 'done',
            placeHolder: "John Honai",
            autoCapitalize: 'words',
            onSubmitEditing: function onSubmitEditing() {
              return documentNameRef.current.blur();
            },
            onChangeText: function onChangeText(val) {
              return setDocumentName(val);
            }
          }), (0, _jsxRuntime.jsx)(_FormElement.PhoneTextInput, {
            label: 'Mobile number',
            value: phone,
            isMandatory: true,
            editable: true,
            phone_country_code: false,
            inputRef: phoneRef,
            placeholder: '9876543210',
            error: phoneError,
            onChangeStatus: true,
            onChangeValue: function onChangeValue(value) {
              return _handlePhone(value, 2);
            }
          }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
            label: "Email ID",
            value: email,
            error: emailError,
            inputRef: emailRef,
            isMandatory: true,
            keyboardType: 'email-address',
            returnKeyType: 'done',
            autoCapitalize: 'none',
            placeHolder: "johndoe@gmail.com",
            onSubmitEditing: function onSubmitEditing() {
              return emailRef.current.blur();
            },
            onChangeText: function onChangeText(val) {
              setEmail(val);
            }
          }), (0, _jsxRuntime.jsx)(_countriesDropdown.default, {
            name: 'Country',
            label: 'Choose country',
            error: countryIdError,
            isMandatory: true,
            data: props.country_data,
            selectedId: countryId,
            onSelect: function onSelect(id, status) {
              return _handleDropdown(id, status, 8);
            }
          }), countryId != null && (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
            children: [(0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
              label: "Address line 1",
              value: addressline1,
              error: addressline1Error,
              inputRef: addressline1Ref,
              isMandatory: true,
              keyboardType: 'default',
              returnKeyType: 'next',
              autoCapitalize: 'sentences',
              placeHolder: "Enter the address",
              onSubmitEditing: function onSubmitEditing() {
                return addressline1Ref.current.focus();
              },
              onChangeText: function onChangeText(val) {
                setAddressline1(val);
              }
            }), countryId == 12 ? (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
              children: [(0, _jsxRuntime.jsx)(_FormElement.DropdownList, {
                name: 'State',
                label: 'Select state',
                error: stateIdError,
                isMandatory: true,
                data: props.state_data,
                selectedId: stateId,
                onSelect: function onSelect(id, status, name) {
                  return _handleDropdown(id, status, 9, name);
                }
              }), (0, _jsxRuntime.jsx)(_FormElement.DropdownList, {
                name: 'City',
                label: 'Select your city',
                error: cityIdError,
                isMandatory: true,
                searchInput: true,
                disabled: stateId == null || cityData.length == 0,
                data: cityData,
                type: 1,
                selectedId: {
                  'id': cityId,
                  name: cityName
                },
                onSelect: function onSelect(id, status, name) {
                  return _handleDropdown(id, status, 10, name);
                }
              })]
            }) : (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
              children: [(0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
                label: "State",
                value: stateName,
                error: stateNameError,
                inputRef: stateRef,
                isMandatory: true,
                keyboardType: 'default',
                returnKeyType: 'next',
                autoCapitalize: 'sentences',
                placeHolder: "Enter the state",
                onSubmitEditing: function onSubmitEditing() {
                  return cityRef.current.focus();
                },
                onChangeText: function onChangeText(val) {
                  setStateName(val);
                }
              }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
                label: "City",
                value: cityName,
                error: cityNameError,
                inputRef: cityRef,
                isMandatory: true,
                keyboardType: 'default',
                returnKeyType: 'next',
                autoCapitalize: 'sentences',
                placeHolder: "Enter the city",
                onSubmitEditing: function onSubmitEditing() {
                  return pincodeRef.current.focus();
                },
                onChangeText: function onChangeText(val) {
                  setCityName(val);
                }
              })]
            }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
              label: countryId == 12 ? 'Pincode' : 'Zipcode',
              value: pincode,
              error: pincodeError,
              inputRef: pincodeRef,
              isMandatory: true,
              maxLength: 6,
              keyboardType: "numeric",
              returnKeyType: 'done',
              placeHolder: countryId == 12 ? 'Enter your Pincode' : 'Enter your Zipcode',
              onSubmitEditing: function onSubmitEditing() {
                return pincodeRef.current.blur();
              },
              onChangeText: function onChangeText(val) {
                setPincode(val);
              }
            })]
          })]
        })]
      })]
    });
  }
