  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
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
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[12]);
  var _excluded = ["name"];
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  var _default = exports.default = (0, _react.memo)(NomineeDetailCard);
  function NomineeDetailCard(props) {
    var _props$general_data, _props$general_data2, _props$general_data3, _props$general_data4;
    var nameRef = (0, _react.useRef)();
    var allocationRef = (0, _react.useRef)();
    var dateOfBirthRef = (0, _react.useRef)();
    var guardianNameRef = (0, _react.useRef)();
    var panRef = (0, _react.useRef)();
    var documentNameRef = (0, _react.useRef)();
    var guardianDocumentNameRef = (0, _react.useRef)();
    var phoneRef = (0, _react.useRef)();
    var guardianPhoneRef = (0, _react.useRef)();
    var emailRef = (0, _react.useRef)();
    var guardianEmailRef = (0, _react.useRef)();
    var stateRef = (0, _react.useRef)();
    var cityRef = (0, _react.useRef)();
    var guardianStateRef = (0, _react.useRef)();
    var guardianCityRef = (0, _react.useRef)();
    var guardianAddressline1Ref = (0, _react.useRef)();
    var addressline1Ref = (0, _react.useRef)();
    var pincodeRef = (0, _react.useRef)();
    var guardianPincodeRef = (0, _react.useRef)();
    var _useState = (0, _react.useState)(''),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      maxDate = _useState2[0],
      setMaxDate = _useState2[1];
    var _useState3 = (0, _react.useState)([props.general_data]),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      generalData = _useState4[0],
      setGeneralData = _useState4[1];
    var _useState5 = (0, _react.useState)(''),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      name = _useState6[0],
      setName = _useState6[1];
    var _useState7 = (0, _react.useState)(''),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      nameError = _useState8[0],
      setNameError = _useState8[1];
    var _useState9 = (0, _react.useState)(null),
      _useState0 = (0, _slicedToArray2.default)(_useState9, 2),
      relationId = _useState0[0],
      setRelationId = _useState0[1];
    var _useState1 = (0, _react.useState)(''),
      _useState10 = (0, _slicedToArray2.default)(_useState1, 2),
      relationIdError = _useState10[0],
      setRelationIdError = _useState10[1];
    var _useState11 = (0, _react.useState)(''),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      allocation = _useState12[0],
      setAllocation = _useState12[1];
    var _useState13 = (0, _react.useState)(''),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      allocationError = _useState14[0],
      setAllocationError = _useState14[1];
    var _useState15 = (0, _react.useState)(''),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      dateOfBirth = _useState16[0],
      setDateOfBirth = _useState16[1];
    var _useState17 = (0, _react.useState)(''),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 2),
      dateOfBirthError = _useState18[0],
      setDateOfBirthError = _useState18[1];
    var _useState19 = (0, _react.useState)(null),
      _useState20 = (0, _slicedToArray2.default)(_useState19, 2),
      documentId = _useState20[0],
      setDocumentId = _useState20[1];
    var _useState21 = (0, _react.useState)(''),
      _useState22 = (0, _slicedToArray2.default)(_useState21, 2),
      documentIdError = _useState22[0],
      setDocumentIdError = _useState22[1];
    var _useState23 = (0, _react.useState)(''),
      _useState24 = (0, _slicedToArray2.default)(_useState23, 2),
      documentName = _useState24[0],
      setDocumentName = _useState24[1];
    var _useState25 = (0, _react.useState)(''),
      _useState26 = (0, _slicedToArray2.default)(_useState25, 2),
      documentNameError = _useState26[0],
      setDocumentNameError = _useState26[1];
    var _useState27 = (0, _react.useState)([]),
      _useState28 = (0, _slicedToArray2.default)(_useState27, 2),
      cityData = _useState28[0],
      setCityData = _useState28[1];
    var _useState29 = (0, _react.useState)(''),
      _useState30 = (0, _slicedToArray2.default)(_useState29, 2),
      phone = _useState30[0],
      setPhone = _useState30[1];
    var _useState31 = (0, _react.useState)(''),
      _useState32 = (0, _slicedToArray2.default)(_useState31, 2),
      phoneError = _useState32[0],
      setPhoneError = _useState32[1];
    var _useState33 = (0, _react.useState)(''),
      _useState34 = (0, _slicedToArray2.default)(_useState33, 2),
      email = _useState34[0],
      setEmail = _useState34[1];
    var _useState35 = (0, _react.useState)(''),
      _useState36 = (0, _slicedToArray2.default)(_useState35, 2),
      emailError = _useState36[0],
      setEmailError = _useState36[1];
    var _useState37 = (0, _react.useState)(''),
      _useState38 = (0, _slicedToArray2.default)(_useState37, 2),
      guardianPhone = _useState38[0],
      setGuardianPhone = _useState38[1];
    var _useState39 = (0, _react.useState)(''),
      _useState40 = (0, _slicedToArray2.default)(_useState39, 2),
      guardianPhoneError = _useState40[0],
      setGuardianPhoneError = _useState40[1];
    var _useState41 = (0, _react.useState)(''),
      _useState42 = (0, _slicedToArray2.default)(_useState41, 2),
      guardianEmail = _useState42[0],
      setGuardianEmail = _useState42[1];
    var _useState43 = (0, _react.useState)(''),
      _useState44 = (0, _slicedToArray2.default)(_useState43, 2),
      guardianEmailError = _useState44[0],
      setGuardianEmailError = _useState44[1];
    var _useState45 = (0, _react.useState)(null),
      _useState46 = (0, _slicedToArray2.default)(_useState45, 2),
      countryId = _useState46[0],
      setCountryId = _useState46[1];
    var _useState47 = (0, _react.useState)(''),
      _useState48 = (0, _slicedToArray2.default)(_useState47, 2),
      countryIdError = _useState48[0],
      setCountryIdError = _useState48[1];
    var _useState49 = (0, _react.useState)(''),
      _useState50 = (0, _slicedToArray2.default)(_useState49, 2),
      addressline1 = _useState50[0],
      setAddressline1 = _useState50[1];
    var _useState51 = (0, _react.useState)(''),
      _useState52 = (0, _slicedToArray2.default)(_useState51, 2),
      addressline1Error = _useState52[0],
      setAddressline1Error = _useState52[1];
    var _useState53 = (0, _react.useState)(null),
      _useState54 = (0, _slicedToArray2.default)(_useState53, 2),
      stateId = _useState54[0],
      setStateId = _useState54[1];
    var _useState55 = (0, _react.useState)(''),
      _useState56 = (0, _slicedToArray2.default)(_useState55, 2),
      stateName = _useState56[0],
      setStateName = _useState56[1];
    var _useState57 = (0, _react.useState)(''),
      _useState58 = (0, _slicedToArray2.default)(_useState57, 2),
      stateNameError = _useState58[0],
      setStateNameError = _useState58[1];
    var _useState59 = (0, _react.useState)(''),
      _useState60 = (0, _slicedToArray2.default)(_useState59, 2),
      stateIdError = _useState60[0],
      setStateIdError = _useState60[1];
    var _useState61 = (0, _react.useState)(null),
      _useState62 = (0, _slicedToArray2.default)(_useState61, 2),
      cityId = _useState62[0],
      setCityId = _useState62[1];
    var _useState63 = (0, _react.useState)(''),
      _useState64 = (0, _slicedToArray2.default)(_useState63, 2),
      cityName = _useState64[0],
      setCityName = _useState64[1];
    var _useState65 = (0, _react.useState)(''),
      _useState66 = (0, _slicedToArray2.default)(_useState65, 2),
      cityNameError = _useState66[0],
      setCityNameError = _useState66[1];
    var _useState67 = (0, _react.useState)(''),
      _useState68 = (0, _slicedToArray2.default)(_useState67, 2),
      cityIdError = _useState68[0],
      setCityIdError = _useState68[1];
    var _useState69 = (0, _react.useState)(''),
      _useState70 = (0, _slicedToArray2.default)(_useState69, 2),
      pincode = _useState70[0],
      setPincode = _useState70[1];
    var _useState71 = (0, _react.useState)(''),
      _useState72 = (0, _slicedToArray2.default)(_useState71, 2),
      pincodeError = _useState72[0],
      setPincodeError = _useState72[1];
    var _useState73 = (0, _react.useState)(false),
      _useState74 = (0, _slicedToArray2.default)(_useState73, 2),
      isMinor = _useState74[0],
      setIsMinor = _useState74[1];
    var _useState75 = (0, _react.useState)(''),
      _useState76 = (0, _slicedToArray2.default)(_useState75, 2),
      guardianName = _useState76[0],
      setGuardianName = _useState76[1];
    var _useState77 = (0, _react.useState)(''),
      _useState78 = (0, _slicedToArray2.default)(_useState77, 2),
      guardianNameError = _useState78[0],
      setGuardianNameError = _useState78[1];
    var _useState79 = (0, _react.useState)(null),
      _useState80 = (0, _slicedToArray2.default)(_useState79, 2),
      guardianRelationId = _useState80[0],
      setGuardianRelationId = _useState80[1];
    var _useState81 = (0, _react.useState)(''),
      _useState82 = (0, _slicedToArray2.default)(_useState81, 2),
      guardianRelationIdError = _useState82[0],
      setGuardianRelationIdError = _useState82[1];
    var _useState83 = (0, _react.useState)(null),
      _useState84 = (0, _slicedToArray2.default)(_useState83, 2),
      guardianDocumentId = _useState84[0],
      setGuardianDocumentId = _useState84[1];
    var _useState85 = (0, _react.useState)(''),
      _useState86 = (0, _slicedToArray2.default)(_useState85, 2),
      guardianDocumentIdError = _useState86[0],
      setGuardianDocumentIdError = _useState86[1];
    var _useState87 = (0, _react.useState)(''),
      _useState88 = (0, _slicedToArray2.default)(_useState87, 2),
      guardianDocumentName = _useState88[0],
      setGuardianDocumentName = _useState88[1];
    var _useState89 = (0, _react.useState)(''),
      _useState90 = (0, _slicedToArray2.default)(_useState89, 2),
      guardianDocumentNameError = _useState90[0],
      setGuardianDocumentNameError = _useState90[1];
    var _useState91 = (0, _react.useState)(null),
      _useState92 = (0, _slicedToArray2.default)(_useState91, 2),
      guardianCountryId = _useState92[0],
      setGuardianCountryId = _useState92[1];
    var _useState93 = (0, _react.useState)(''),
      _useState94 = (0, _slicedToArray2.default)(_useState93, 2),
      guardianCountryIdError = _useState94[0],
      setGuardianCountryIdError = _useState94[1];
    var _useState95 = (0, _react.useState)(''),
      _useState96 = (0, _slicedToArray2.default)(_useState95, 2),
      guardianAddressline1 = _useState96[0],
      setGuardianAddressline1 = _useState96[1];
    var _useState97 = (0, _react.useState)(''),
      _useState98 = (0, _slicedToArray2.default)(_useState97, 2),
      guardianAddressline1Error = _useState98[0],
      setGuardianAddressline1Error = _useState98[1];
    var _useState99 = (0, _react.useState)(null),
      _useState100 = (0, _slicedToArray2.default)(_useState99, 2),
      guardianStateId = _useState100[0],
      setGuardianStateId = _useState100[1];
    var _useState101 = (0, _react.useState)(''),
      _useState102 = (0, _slicedToArray2.default)(_useState101, 2),
      guardianStateIdError = _useState102[0],
      setGuardianStateIdError = _useState102[1];
    var _useState103 = (0, _react.useState)(''),
      _useState104 = (0, _slicedToArray2.default)(_useState103, 2),
      guardianStateName = _useState104[0],
      setGuardianStateName = _useState104[1];
    var _useState105 = (0, _react.useState)(''),
      _useState106 = (0, _slicedToArray2.default)(_useState105, 2),
      guardianStateNameError = _useState106[0],
      setGuardianStateNameError = _useState106[1];
    var _useState107 = (0, _react.useState)(null),
      _useState108 = (0, _slicedToArray2.default)(_useState107, 2),
      guardianCityId = _useState108[0],
      setGuardianCityId = _useState108[1];
    var _useState109 = (0, _react.useState)(''),
      _useState110 = (0, _slicedToArray2.default)(_useState109, 2),
      guardianCityIdError = _useState110[0],
      setGuardianCityIdError = _useState110[1];
    var _useState111 = (0, _react.useState)(''),
      _useState112 = (0, _slicedToArray2.default)(_useState111, 2),
      guardianCityName = _useState112[0],
      setGuardianCityName = _useState112[1];
    var _useState113 = (0, _react.useState)(''),
      _useState114 = (0, _slicedToArray2.default)(_useState113, 2),
      guardianCityNameError = _useState114[0],
      setGuardianCityNameError = _useState114[1];
    var _useState115 = (0, _react.useState)(''),
      _useState116 = (0, _slicedToArray2.default)(_useState115, 2),
      guardianPincode = _useState116[0],
      setGuardianPincode = _useState116[1];
    var _useState117 = (0, _react.useState)(''),
      _useState118 = (0, _slicedToArray2.default)(_useState117, 2),
      guardianPincodeError = _useState118[0],
      setGuardianPincodeError = _useState118[1];
    var _useState119 = (0, _react.useState)(props.isAllocationMismatched),
      _useState120 = (0, _slicedToArray2.default)(_useState119, 2),
      allocationMismatch = _useState120[0],
      setAllocationMismatch = _useState120[1];
    var _useState121 = (0, _react.useState)({}),
      _useState122 = (0, _slicedToArray2.default)(_useState121, 2),
      nomineeErrors = _useState122[0],
      setNomineeErrors = _useState122[1];
    var _useState123 = (0, _react.useState)(''),
      _useState124 = (0, _slicedToArray2.default)(_useState123, 2),
      panNumber = _useState124[0],
      setPanNumber = _useState124[1];
    var _useState125 = (0, _react.useState)(''),
      _useState126 = (0, _slicedToArray2.default)(_useState125, 2),
      panNumberError = _useState126[0],
      setPanNumberError = _useState126[1];
    (0, _react.useEffect)(function () {
      var today = new Date();
      var year = today.getFullYear();
      var month = today.getMonth();
      var day = today.getDate() - 1;
      var max_date = new Date(year, month, day);
      setMaxDate(max_date);
    }, []);
    (0, _react.useEffect)(function () {
      var _data$contact_detail, _data$contact_detail2, _data$guardian_contac, _data$guardian_contac2, _data$contact_detail3, _data$contact_detail4, _data$guardian_contac3, _data$guardian_contac4, _data$address, _data$address2, _data$guardian_addres, _data$guardian_addres2, _data$address3, _data$address4, _data$guardian_addres3, _data$address5, _data$address6, _data$guardian_addres4, _data$guardian_addres5, _data$address7, _data$address8, _data$guardian_addres6, _data$guardian_addres7, _data$guardian_addres8, _data$guardian_addres9, _data$address9, _data$guardian_addres0;
      var data = props.data;
      setName(data.name != null ? data.name : '');
      setRelationId(data.relationId && data.relationId);
      setAllocation(data.allocation != null ? "" + data.allocation : '');
      setDateOfBirth(data.dateofbirth != null ? data.dateofbirth : '');
      setIsMinor(data.guardian_proof_type != null ? true : false);
      setDocumentId(data != null && data.identity_proof_type ? data.identity_proof_type : null);
      setDocumentName(data != null && data.id_proof_number ? data == null ? undefined : data.id_proof_number : null);
      setGuardianDocumentId(data != null && data.guardian_proof_type ? data.guardian_proof_type : null);
      setGuardianDocumentName(data != null && data.guardian_id_proof_number ? data.guardian_id_proof_number : '');
      setPhone(data != null && (_data$contact_detail = data.contact_detail) != null && _data$contact_detail.mobile ? (_data$contact_detail2 = data.contact_detail) == null ? undefined : _data$contact_detail2.mobile : '');
      setGuardianPhone(data != null && (_data$guardian_contac = data.guardian_contact_details) != null && _data$guardian_contac.mobile ? data == null ? undefined : (_data$guardian_contac2 = data.guardian_contact_details) == null ? undefined : _data$guardian_contac2.mobile : '');
      setEmail(data != null && (_data$contact_detail3 = data.contact_detail) != null && _data$contact_detail3.email ? (_data$contact_detail4 = data.contact_detail) == null ? undefined : _data$contact_detail4.email : '');
      setGuardianEmail(data != null && (_data$guardian_contac3 = data.guardian_contact_details) != null && _data$guardian_contac3.email ? data == null ? undefined : (_data$guardian_contac4 = data.guardian_contact_details) == null ? undefined : _data$guardian_contac4.email : "");
      setCountryId(data != null && (_data$address = data.address) != null && _data$address.country_id ? data == null ? undefined : (_data$address2 = data.address) == null ? undefined : _data$address2.country_id : null);
      setGuardianCountryId(data != null && (_data$guardian_addres = data.guardian_address) != null && _data$guardian_addres.country_id ? data == null ? undefined : (_data$guardian_addres2 = data.guardian_address) == null ? undefined : _data$guardian_addres2.country_id : null);
      setAddressline1(data != null && (_data$address3 = data.address) != null && _data$address3.line_1 ? data == null ? undefined : (_data$address4 = data.address) == null ? undefined : _data$address4.line_1 : '');
      setGuardianAddressline1(data != null && (_data$guardian_addres3 = data.guardian_address) != null && _data$guardian_addres3.line1 ? data.guardian_address.line1 : '');
      setStateId(data != null && (_data$address5 = data.address) != null && _data$address5.state_id ? data.address.state_id : null);
      setStateName(data != null && (_data$address6 = data.address) != null && _data$address6.state ? data.address.state : '');
      setGuardianStateId(data != null && (_data$guardian_addres4 = data.guardian_address) != null && _data$guardian_addres4.state_id ? data.guardian_address.state_id : null);
      setGuardianStateName(data != null && (_data$guardian_addres5 = data.guardian_address) != null && _data$guardian_addres5.state ? data.guardian_address.state : '');
      setCityId(data != null && (_data$address7 = data.address) != null && _data$address7.city_id ? data.address.city_id : null);
      setCityName(data != null && (_data$address8 = data.address) != null && _data$address8.city ? data.address.city : '');
      setGuardianCityId(data != null && (_data$guardian_addres6 = data.guardian_address) != null && _data$guardian_addres6.city_id ? data == null ? undefined : (_data$guardian_addres7 = data.guardian_address) == null ? undefined : _data$guardian_addres7.city_id : null);
      setGuardianCityName(data != null && (_data$guardian_addres8 = data.guardian_address) != null && _data$guardian_addres8.city ? data == null ? undefined : (_data$guardian_addres9 = data.guardian_address) == null ? undefined : _data$guardian_addres9.city : '');
      setPincode(data != null && (_data$address9 = data.address) != null && _data$address9.pincode ? data.address.pincode : '');
      setGuardianPincode(data != null && (_data$guardian_addres0 = data.guardian_address) != null && _data$guardian_addres0.pincode ? data.guardian_address.pincode : '');
      setGuardianName((data == null ? undefined : data.guardianName) != null ? data.guardianName : '');
      setGuardianRelationId((data == null ? undefined : data.guardianRelationId) && data.guardianRelationId);
      setPanNumber((data == null ? undefined : data.panNumber) != null ? data.panNumber : null);
    }, [props.data]);
    (0, _react.useEffect)(function () {
      setAllocationMismatch(props.isAllocationMismatched);
      if (props.isAllocationMismatched == true) {
        allocationRef.current.focus();
      }
    }, [props.isAllocationMismatched]);
    (0, _react.useEffect)(function () {
      if (stateId != null && countryId == 12 || guardianStateId != null && guardianCountryId == 12) {
        _getCityList(1);
      }
    }, [stateId, guardianStateId]);
    (0, _react.useEffect)(function () {
      setNameError('');
      _updateNominee();
    }, [name]);
    (0, _react.useEffect)(function () {
      setRelationIdError('');
      _updateNominee();
    }, [relationId]);
    (0, _react.useEffect)(function () {
      setDocumentIdError('');
      _updateNominee();
    }, [documentId]);
    (0, _react.useEffect)(function () {
      setGuardianCountryIdError('');
      _updateNominee();
    }, [guardianCountryId]);
    (0, _react.useEffect)(function () {
      setAllocationError('');
      _updateNominee();
    }, [allocation]);
    (0, _react.useEffect)(function () {
      setGuardianDocumentIdError('');
      _updateNominee();
    }, [guardianDocumentId]);
    (0, _react.useEffect)(function () {
      setDocumentNameError('');
      _updateNominee();
    }, [documentName]);
    (0, _react.useEffect)(function () {
      setGuardianDocumentNameError('');
      _updateNominee();
    }, [guardianDocumentName]);
    (0, _react.useEffect)(function () {
      setEmailError('');
      _updateNominee();
    }, [email]);
    (0, _react.useEffect)(function () {
      setGuardianEmailError('');
      _updateNominee();
    }, [guardianEmail]);
    (0, _react.useEffect)(function () {
      setPhoneError('');
      _updateNominee();
    }, [phone]);
    (0, _react.useEffect)(function () {
      setGuardianPhoneError('');
      _updateNominee();
    }, [guardianPhone]);
    (0, _react.useEffect)(function () {
      setDateOfBirthError('');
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
      setCountryIdError('');
      _updateNominee();
    }, [countryId]);
    (0, _react.useEffect)(function () {
      setGuardianCountryIdError('');
      _updateNominee();
    }, [guardianCountryId]);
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
      setGuardianCityIdError('');
      _updateNominee();
    }, [guardianCityId]);
    (0, _react.useEffect)(function () {
      setGuardianCityNameError('');
      _updateNominee();
    }, [guardianCityName]);
    (0, _react.useEffect)(function () {
      setGuardianPincodeError('');
      _updateNominee();
    }, [guardianPincode]);
    (0, _react.useEffect)(function () {
      setPincodeError('');
      _updateNominee();
    }, [pincode]);
    (0, _react.useEffect)(function () {
      setNomineeErrors(props.error[props.index] == undefined ? {} : props.error[props.index]);
    }, [props.error]);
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
    (0, _react.useEffect)(function () {
      var _dateOfBirth$split$ma = dateOfBirth.split('-').map(Number),
        _dateOfBirth$split$ma2 = (0, _slicedToArray2.default)(_dateOfBirth$split$ma, 3),
        day = _dateOfBirth$split$ma2[0],
        month = _dateOfBirth$split$ma2[1],
        year = _dateOfBirth$split$ma2[2];
      var dob = new Date(year, month - 1, day);
      var today = new Date();
      var adultDate = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
      if (dob > adultDate) {
        setIsMinor(true);
      } else {
        setIsMinor(false);
      }
    }, [dateOfBirth]);
    (0, _react.useEffect)(function () {
      var pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}/;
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
          } else if (nomineeErrors.guardianphone) {
            setGuardianPhoneError(nomineeErrors.guardianphone);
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
            documentNameRef == null ? undefined : documentNameRef.current.focus();
          } else if (nomineeErrors.phonenumber) {
            setPhoneError(nomineeErrors.phonenumber);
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
    var _updateNominee = function _updateNominee() {
      var data = {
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
        contact_detail: {
          phonenumber: phone,
          country_code: '+91',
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
          country_code: '+91',
          guardianemailid: guardianEmail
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
    var _handleDropdown = function _handleDropdown(id, status, type, name) {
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
    var _handleDelete = function _handleDelete(index) {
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
    };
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
            Toast.show({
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
          data: props == null ? undefined : (_props$general_data = props.general_data) == null ? undefined : _props$general_data.kyc_relationship,
          selectedId: relationId,
          onSelect: function onSelect(id, status) {
            _handleDropdown(id, status, 1);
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
        }), isMinor == true ? (0, _jsxRuntime.jsxs)(_react.Fragment, {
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
            data: props == null ? undefined : (_props$general_data2 = props.general_data) == null ? undefined : _props$general_data2.nominee_minor_relation,
            selectedId: guardianRelationId,
            onSelect: function onSelect(id, status) {
              _handleDropdown(id, status, 2);
            }
          }), (0, _jsxRuntime.jsx)(_FormElement.DropdownList, {
            name: 'Select Identity document',
            label: 'Choose the document',
            error: guardianDocumentIdError,
            isMandatory: true,
            data: props == null ? undefined : (_props$general_data3 = props.general_data) == null ? undefined : _props$general_data3.nominee_identity_type,
            selectedId: guardianDocumentId,
            onSelect: function onSelect(id, status) {
              _handleDropdown(id, status, 3);
            }
          }), guardianDocumentId != null && (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
            label: "Identity document number",
            value: guardianDocumentName,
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
                disabled: guardianStateId == null || cityData.length == 0,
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
              maxLength: guardianCountryId == 12 ? 6 : 20,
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
        }) : (0, _jsxRuntime.jsxs)(_react.Fragment, {
          children: [(0, _jsxRuntime.jsx)(_FormElement.DropdownList, {
            name: 'Select Identity document',
            label: 'Choose the document',
            error: documentIdError,
            isMandatory: true,
            data: props == null ? undefined : (_props$general_data4 = props.general_data) == null ? undefined : _props$general_data4.nominee_identity_type,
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
            inputRef: phoneRef,
            phone_country_code: false,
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
              maxLength: countryId == 12 ? 6 : 20,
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
