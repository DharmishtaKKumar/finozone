  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = AddressDetail;
  var _objectWithoutProperties2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[3]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[4]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[5]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[6]);
  var _native = _$$_REQUIRE(_dependencyMap[7]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[8]));
  var _Theme = _$$_REQUIRE(_dependencyMap[9]);
  var _Button = _$$_REQUIRE(_dependencyMap[10]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[11]);
  var _Header = _$$_REQUIRE(_dependencyMap[12]);
  var _Card = _$$_REQUIRE(_dependencyMap[13]);
  var _Store = _$$_REQUIRE(_dependencyMap[14]);
  var _Service = _$$_REQUIRE(_dependencyMap[15]);
  var _Helper = _$$_REQUIRE(_dependencyMap[16]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[17]);
  var _excluded = ["name"],
    _excluded2 = ["name"];
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  var YES_NO_DATA = [{
    id: 1,
    display_name: 'Yes'
  }, {
    id: 2,
    display_name: 'No'
  }];
  var POLITICALLY_EXPOSED = [{
    id: 1,
    display_name: 'Yes'
  }, {
    id: 2,
    display_name: 'No'
  }];
  function AddressDetail() {
    var _PROGRESS_DATA$is_kyc, _Store$getState$Reduc, _Store$getState$Reduc2, _Store$getState$Reduc3;
    var PROGRESS_DATA = _Store.Store.getState().Reducer.SIGNUP_PROGRESS;
    var firstRun = (0, _react.useRef)(true);
    var fatherNameRef = (0, _react.useRef)();
    var motherNameRef = (0, _react.useRef)();
    var addressline1Ref = (0, _react.useRef)();
    var addressline2Ref = (0, _react.useRef)();
    var stateRef = (0, _react.useRef)();
    var cityRef = (0, _react.useRef)();
    var pincodeRef = (0, _react.useRef)();
    var corresAddressline1Ref = (0, _react.useRef)();
    var corresAddressline2Ref = (0, _react.useRef)();
    var corresStateRef = (0, _react.useRef)();
    var corresCityRef = (0, _react.useRef)();
    var corresPincodeRef = (0, _react.useRef)();
    var dateOfBirthRef = (0, _react.useRef)();
    var birthPlaceRef = (0, _react.useRef)();
    var taxProofNumberRef = (0, _react.useRef)();
    var userNameRef = (0, _react.useRef)();
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(false),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      apiLoader = _useState2[0],
      setApiLoader = _useState2[1];
    var _useState3 = (0, _react.useState)(true),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      screenLoader = _useState4[0],
      setScreenLoader = _useState4[1];
    var _useState5 = (0, _react.useState)(false),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      citiesLoader = _useState6[0],
      setCitiesLoader = _useState6[1];
    var _useState7 = (0, _react.useState)(false),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      corresCitiesLoader = _useState8[0],
      setCorresCitiesLoader = _useState8[1];
    var _useState9 = (0, _react.useState)((_PROGRESS_DATA$is_kyc = PROGRESS_DATA == null ? undefined : PROGRESS_DATA.is_kyc_compliant) != null ? _PROGRESS_DATA$is_kyc : false),
      _useState0 = (0, _slicedToArray2.default)(_useState9, 2),
      isKycCompleted = _useState0[0],
      setIsKycCompleted = _useState0[1];
    var _useState1 = (0, _react.useState)(''),
      _useState10 = (0, _slicedToArray2.default)(_useState1, 2),
      userName = _useState10[0],
      setUserName = _useState10[1];
    var _useState11 = (0, _react.useState)(''),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      userNameError = _useState12[0],
      setUserNameError = _useState12[1];
    var _useState13 = (0, _react.useState)(YES_NO_DATA[0].id),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      citizenId = _useState14[0],
      setCitizenId = _useState14[1];
    var _useState15 = (0, _react.useState)(''),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      citizenIdError = _useState16[0],
      setCitizenIdError = _useState16[1];
    var _useState17 = (0, _react.useState)(''),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 2),
      maxDate = _useState18[0],
      setMaxDate = _useState18[1];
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
      minorStatus = _useState24[0],
      setMinorStatus = _useState24[1];
    var _useState25 = (0, _react.useState)(null),
      _useState26 = (0, _slicedToArray2.default)(_useState25, 2),
      personsTitleId = _useState26[0],
      setPersonsTitleId = _useState26[1];
    var _useState27 = (0, _react.useState)(''),
      _useState28 = (0, _slicedToArray2.default)(_useState27, 2),
      personsTitleIdError = _useState28[0],
      setPersonTitleIdError = _useState28[1];
    var _useState29 = (0, _react.useState)(POLITICALLY_EXPOSED[1].id),
      _useState30 = (0, _slicedToArray2.default)(_useState29, 2),
      politicallyExposed = _useState30[0],
      setPoliticallyExposed = _useState30[1];
    var _useState31 = (0, _react.useState)(''),
      _useState32 = (0, _slicedToArray2.default)(_useState31, 2),
      politicallyExposedError = _useState32[0],
      setPoliticallyExposedError = _useState32[1];
    var _useState33 = (0, _react.useState)(null),
      _useState34 = (0, _slicedToArray2.default)(_useState33, 2),
      citizenCountry = _useState34[0],
      setCitizenCountry = _useState34[1];
    var _useState35 = (0, _react.useState)(''),
      _useState36 = (0, _slicedToArray2.default)(_useState35, 2),
      citizenCountryError = _useState36[0],
      setCitizenCountryError = _useState36[1];
    var _useState37 = (0, _react.useState)(null),
      _useState38 = (0, _slicedToArray2.default)(_useState37, 2),
      nationalityId = _useState38[0],
      setNationalityId = _useState38[1];
    var _useState39 = (0, _react.useState)(''),
      _useState40 = (0, _slicedToArray2.default)(_useState39, 2),
      nationalityIdError = _useState40[0],
      setNationalityIdError = _useState40[1];
    var _useState41 = (0, _react.useState)(YES_NO_DATA[1].id),
      _useState42 = (0, _slicedToArray2.default)(_useState41, 2),
      taxId = _useState42[0],
      setTaxId = _useState42[1];
    var _useState43 = (0, _react.useState)(''),
      _useState44 = (0, _slicedToArray2.default)(_useState43, 2),
      taxIdError = _useState44[0],
      setTaxIdError = _useState44[1];
    var _useState45 = (0, _react.useState)(null),
      _useState46 = (0, _slicedToArray2.default)(_useState45, 2),
      taxCountryId = _useState46[0],
      setTaxCountryId = _useState46[1];
    var _useState47 = (0, _react.useState)(''),
      _useState48 = (0, _slicedToArray2.default)(_useState47, 2),
      taxCountryIdError = _useState48[0],
      setTaxCountryIdError = _useState48[1];
    var _useState49 = (0, _react.useState)(_Store.Store.getState().Reducer.GENERAL_DATA.marital_statuses),
      _useState50 = (0, _slicedToArray2.default)(_useState49, 2),
      maritalStatusList = _useState50[0],
      setMaritalStatusList = _useState50[1];
    var _useState51 = (0, _react.useState)((_Store$getState$Reduc = (_Store$getState$Reduc2 = _Store.Store.getState().Reducer.GENERAL_DATA.marital_statuses) == null ? undefined : (_Store$getState$Reduc3 = _Store$getState$Reduc2[1]) == null ? undefined : _Store$getState$Reduc3.id) != null ? _Store$getState$Reduc : null),
      _useState52 = (0, _slicedToArray2.default)(_useState51, 2),
      maritalStatus = _useState52[0],
      setMaritalStatus = _useState52[1];
    var _useState53 = (0, _react.useState)(''),
      _useState54 = (0, _slicedToArray2.default)(_useState53, 2),
      maritalStatusError = _useState54[0],
      _setMaritalStatusError = _useState54[1];
    var _useState55 = (0, _react.useState)(_Store.Store.getState().Reducer.GENERAL_DATA.individual_identity_proof),
      _useState56 = (0, _slicedToArray2.default)(_useState55, 2),
      taxProof = _useState56[0],
      setTaxProof = _useState56[1];
    var _useState57 = (0, _react.useState)(null),
      _useState58 = (0, _slicedToArray2.default)(_useState57, 2),
      taxProofId = _useState58[0],
      setTaxProofId = _useState58[1];
    var _useState59 = (0, _react.useState)(''),
      _useState60 = (0, _slicedToArray2.default)(_useState59, 2),
      taxProofIdError = _useState60[0],
      setTaxProofIdError = _useState60[1];
    var _useState61 = (0, _react.useState)(''),
      _useState62 = (0, _slicedToArray2.default)(_useState61, 2),
      taxProofNumber = _useState62[0],
      setTaxProofNumber = _useState62[1];
    var _useState63 = (0, _react.useState)(''),
      _useState64 = (0, _slicedToArray2.default)(_useState63, 2),
      taxProofNumberError = _useState64[0],
      setTaxProofNumberError = _useState64[1];
    var _useState65 = (0, _react.useState)(''),
      _useState66 = (0, _slicedToArray2.default)(_useState65, 2),
      fatherName = _useState66[0],
      setFatherName = _useState66[1];
    var _useState67 = (0, _react.useState)(''),
      _useState68 = (0, _slicedToArray2.default)(_useState67, 2),
      fatherNameError = _useState68[0],
      setFatherNameError = _useState68[1];
    var _useState69 = (0, _react.useState)(''),
      _useState70 = (0, _slicedToArray2.default)(_useState69, 2),
      motherName = _useState70[0],
      setMotherName = _useState70[1];
    var _useState71 = (0, _react.useState)(''),
      _useState72 = (0, _slicedToArray2.default)(_useState71, 2),
      motherNameError = _useState72[0],
      setMotherNameError = _useState72[1];
    var _useState73 = (0, _react.useState)(''),
      _useState74 = (0, _slicedToArray2.default)(_useState73, 2),
      birthPlace = _useState74[0],
      setBirthPlace = _useState74[1];
    var _useState75 = (0, _react.useState)(''),
      _useState76 = (0, _slicedToArray2.default)(_useState75, 2),
      birthPlaceError = _useState76[0],
      setBirthPlaceError = _useState76[1];
    var _useState77 = (0, _react.useState)(null),
      _useState78 = (0, _slicedToArray2.default)(_useState77, 2),
      birthCountry = _useState78[0],
      setBirthCountry = _useState78[1];
    var _useState79 = (0, _react.useState)(''),
      _useState80 = (0, _slicedToArray2.default)(_useState79, 2),
      birthCountryError = _useState80[0],
      setBirthCountryError = _useState80[1];
    var _useState81 = (0, _react.useState)(''),
      _useState82 = (0, _slicedToArray2.default)(_useState81, 2),
      addressline1 = _useState82[0],
      setAddressline1 = _useState82[1];
    var _useState83 = (0, _react.useState)(''),
      _useState84 = (0, _slicedToArray2.default)(_useState83, 2),
      addressline1Error = _useState84[0],
      setAddressline1Error = _useState84[1];
    var _useState85 = (0, _react.useState)(''),
      _useState86 = (0, _slicedToArray2.default)(_useState85, 2),
      addressline2 = _useState86[0],
      setAddressline2 = _useState86[1];
    var _useState87 = (0, _react.useState)(''),
      _useState88 = (0, _slicedToArray2.default)(_useState87, 2),
      addressline2Error = _useState88[0],
      setAddressline2Error = _useState88[1];
    var _useState89 = (0, _react.useState)([]),
      _useState90 = (0, _slicedToArray2.default)(_useState89, 2),
      countries = _useState90[0],
      setCountries = _useState90[1];
    var _useState91 = (0, _react.useState)(null),
      _useState92 = (0, _slicedToArray2.default)(_useState91, 2),
      countryId = _useState92[0],
      setCountryId = _useState92[1];
    var _useState93 = (0, _react.useState)(''),
      _useState94 = (0, _slicedToArray2.default)(_useState93, 2),
      countryError = _useState94[0],
      setCountryError = _useState94[1];
    var _useState95 = (0, _react.useState)([]),
      _useState96 = (0, _slicedToArray2.default)(_useState95, 2),
      states = _useState96[0],
      setStates = _useState96[1];
    var _useState97 = (0, _react.useState)(null),
      _useState98 = (0, _slicedToArray2.default)(_useState97, 2),
      stateId = _useState98[0],
      setStateId = _useState98[1];
    var _useState99 = (0, _react.useState)(''),
      _useState100 = (0, _slicedToArray2.default)(_useState99, 2),
      stateIdError = _useState100[0],
      setStateIdError = _useState100[1];
    var _useState101 = (0, _react.useState)(''),
      _useState102 = (0, _slicedToArray2.default)(_useState101, 2),
      state = _useState102[0],
      setState = _useState102[1];
    var _useState103 = (0, _react.useState)(''),
      _useState104 = (0, _slicedToArray2.default)(_useState103, 2),
      stateError = _useState104[0],
      setStateError = _useState104[1];
    var _useState105 = (0, _react.useState)([]),
      _useState106 = (0, _slicedToArray2.default)(_useState105, 2),
      cities = _useState106[0],
      setCities = _useState106[1];
    var _useState107 = (0, _react.useState)(null),
      _useState108 = (0, _slicedToArray2.default)(_useState107, 2),
      cityId = _useState108[0],
      setCityId = _useState108[1];
    var _useState109 = (0, _react.useState)(''),
      _useState110 = (0, _slicedToArray2.default)(_useState109, 2),
      cityIdError = _useState110[0],
      setCityIdError = _useState110[1];
    var _useState111 = (0, _react.useState)(''),
      _useState112 = (0, _slicedToArray2.default)(_useState111, 2),
      city = _useState112[0],
      setCity = _useState112[1];
    var _useState113 = (0, _react.useState)(''),
      _useState114 = (0, _slicedToArray2.default)(_useState113, 2),
      cityError = _useState114[0],
      setCityError = _useState114[1];
    var _useState115 = (0, _react.useState)(''),
      _useState116 = (0, _slicedToArray2.default)(_useState115, 2),
      pincode = _useState116[0],
      setPincode = _useState116[1];
    var _useState117 = (0, _react.useState)(''),
      _useState118 = (0, _slicedToArray2.default)(_useState117, 2),
      pincodeError = _useState118[0],
      setPincodeError = _useState118[1];
    var _useState119 = (0, _react.useState)(_Store.Store.getState().Reducer.GENERAL_DATA.source_of_wealths),
      _useState120 = (0, _slicedToArray2.default)(_useState119, 2),
      incomeSourceData = _useState120[0],
      setIncomeSourceData = _useState120[1];
    var _useState121 = (0, _react.useState)(null),
      _useState122 = (0, _slicedToArray2.default)(_useState121, 2),
      incomeSource = _useState122[0],
      setIncomeSource = _useState122[1];
    var _useState123 = (0, _react.useState)(''),
      _useState124 = (0, _slicedToArray2.default)(_useState123, 2),
      incomeSourceError = _useState124[0],
      setIncomeSourceError = _useState124[1];
    var _useState125 = (0, _react.useState)(_Store.Store.getState().Reducer.GENERAL_DATA.annual_income),
      _useState126 = (0, _slicedToArray2.default)(_useState125, 2),
      annualIncome = _useState126[0],
      setAnnualIncome = _useState126[1];
    var _useState127 = (0, _react.useState)(null),
      _useState128 = (0, _slicedToArray2.default)(_useState127, 2),
      annualIncomeId = _useState128[0],
      setAnnualIncomeId = _useState128[1];
    var _useState129 = (0, _react.useState)(''),
      _useState130 = (0, _slicedToArray2.default)(_useState129, 2),
      annualIncomeError = _useState130[0],
      setAnnualIncomeError = _useState130[1];
    var _useState131 = (0, _react.useState)(_Store.Store.getState().Reducer.GENERAL_DATA.annual_income),
      _useState132 = (0, _slicedToArray2.default)(_useState131, 2),
      netWorthData = _useState132[0],
      setNetWorthData = _useState132[1];
    var _useState133 = (0, _react.useState)(null),
      _useState134 = (0, _slicedToArray2.default)(_useState133, 2),
      netWorthId = _useState134[0],
      setNetWorthId = _useState134[1];
    var _useState135 = (0, _react.useState)(''),
      _useState136 = (0, _slicedToArray2.default)(_useState135, 2),
      netWorthError = _useState136[0],
      setNetWorthError = _useState136[1];
    var _useState137 = (0, _react.useState)(_Store.Store.getState().Reducer.GENERAL_DATA.occupation),
      _useState138 = (0, _slicedToArray2.default)(_useState137, 2),
      occupationData = _useState138[0],
      setOccupationData = _useState138[1];
    var _useState139 = (0, _react.useState)(null),
      _useState140 = (0, _slicedToArray2.default)(_useState139, 2),
      occupation = _useState140[0],
      setOccupation = _useState140[1];
    var _useState141 = (0, _react.useState)(''),
      _useState142 = (0, _slicedToArray2.default)(_useState141, 2),
      occupationError = _useState142[0],
      setOccupationError = _useState142[1];
    var _useState143 = (0, _react.useState)(false),
      _useState144 = (0, _slicedToArray2.default)(_useState143, 2),
      differentAddress = _useState144[0],
      setDifferentAddress = _useState144[1];
    var _useState145 = (0, _react.useState)(''),
      _useState146 = (0, _slicedToArray2.default)(_useState145, 2),
      corresAddressline1 = _useState146[0],
      setCorresAddressline1 = _useState146[1];
    var _useState147 = (0, _react.useState)(''),
      _useState148 = (0, _slicedToArray2.default)(_useState147, 2),
      corresAddressline1Error = _useState148[0],
      setCorresAddressline1Error = _useState148[1];
    var _useState149 = (0, _react.useState)(''),
      _useState150 = (0, _slicedToArray2.default)(_useState149, 2),
      corresAddressline2 = _useState150[0],
      setCorresAddressline2 = _useState150[1];
    var _useState151 = (0, _react.useState)(''),
      _useState152 = (0, _slicedToArray2.default)(_useState151, 2),
      corresAddressline2Error = _useState152[0],
      setCorresAddressline2Error = _useState152[1];
    var _useState153 = (0, _react.useState)([]),
      _useState154 = (0, _slicedToArray2.default)(_useState153, 2),
      corresCountries = _useState154[0],
      setCorresCountries = _useState154[1];
    var _useState155 = (0, _react.useState)(null),
      _useState156 = (0, _slicedToArray2.default)(_useState155, 2),
      corresCountryId = _useState156[0],
      setCorresCountryId = _useState156[1];
    var _useState157 = (0, _react.useState)(''),
      _useState158 = (0, _slicedToArray2.default)(_useState157, 2),
      corresCountryError = _useState158[0],
      setCorresCountryError = _useState158[1];
    var _useState159 = (0, _react.useState)(null),
      _useState160 = (0, _slicedToArray2.default)(_useState159, 2),
      corresStateId = _useState160[0],
      setCorresStateId = _useState160[1];
    var _useState161 = (0, _react.useState)(''),
      _useState162 = (0, _slicedToArray2.default)(_useState161, 2),
      corresStateIdError = _useState162[0],
      setCorresStateIdError = _useState162[1];
    var _useState163 = (0, _react.useState)(''),
      _useState164 = (0, _slicedToArray2.default)(_useState163, 2),
      corresState = _useState164[0],
      setCorresState = _useState164[1];
    var _useState165 = (0, _react.useState)(''),
      _useState166 = (0, _slicedToArray2.default)(_useState165, 2),
      corresStateError = _useState166[0],
      setCorresStateError = _useState166[1];
    var _useState167 = (0, _react.useState)([]),
      _useState168 = (0, _slicedToArray2.default)(_useState167, 2),
      corresCities = _useState168[0],
      setCorresCities = _useState168[1];
    var _useState169 = (0, _react.useState)(null),
      _useState170 = (0, _slicedToArray2.default)(_useState169, 2),
      corresCityId = _useState170[0],
      setCorresCityId = _useState170[1];
    var _useState171 = (0, _react.useState)(''),
      _useState172 = (0, _slicedToArray2.default)(_useState171, 2),
      corresCityIdError = _useState172[0],
      setCorresCityIdError = _useState172[1];
    var _useState173 = (0, _react.useState)(null),
      _useState174 = (0, _slicedToArray2.default)(_useState173, 2),
      corresCity = _useState174[0],
      setCorresCity = _useState174[1];
    var _useState175 = (0, _react.useState)(''),
      _useState176 = (0, _slicedToArray2.default)(_useState175, 2),
      corresCityError = _useState176[0],
      setCorresCityError = _useState176[1];
    var _useState177 = (0, _react.useState)(''),
      _useState178 = (0, _slicedToArray2.default)(_useState177, 2),
      corresPincode = _useState178[0],
      setCorresPincode = _useState178[1];
    var _useState179 = (0, _react.useState)(''),
      _useState180 = (0, _slicedToArray2.default)(_useState179, 2),
      corresPincodeError = _useState180[0],
      setCorresPincodeError = _useState180[1];
    var _useState181 = (0, _react.useState)(''),
      _useState182 = (0, _slicedToArray2.default)(_useState181, 2),
      taxResidencyFromDate = _useState182[0],
      setTaxResidencyFromDate = _useState182[1];
    var _useState183 = (0, _react.useState)(''),
      _useState184 = (0, _slicedToArray2.default)(_useState183, 2),
      taxResidencyFromDateError = _useState184[0],
      setTaxResidencyFromDateError = _useState184[1];
    var _useState185 = (0, _react.useState)(''),
      _useState186 = (0, _slicedToArray2.default)(_useState185, 2),
      taxResidencyToDate = _useState186[0],
      setTaxResidencyToDate = _useState186[1];
    var _useState187 = (0, _react.useState)(''),
      _useState188 = (0, _slicedToArray2.default)(_useState187, 2),
      taxResidencyToDateError = _useState188[0],
      setTaxResidencyToDateError = _useState188[1];
    var _useState189 = (0, _react.useState)(YES_NO_DATA[0].id),
      _useState190 = (0, _slicedToArray2.default)(_useState189, 2),
      taxResidencyOngoing = _useState190[0],
      setTaxResidencyOngoing = _useState190[1];
    var taxResidencyFromDateRef = (0, _react.useRef)();
    var taxResidencyToDateRef = (0, _react.useRef)();
    (0, _react.useEffect)(function () {
      if (PROGRESS_DATA != null) {
        if (PROGRESS_DATA.status == 'PERSONAL_DETAIL_ADDED' || PROGRESS_DATA.status == 'PAN_ADDED' || PROGRESS_DATA.status == 'BANK_DETAIL_ADDED' || PROGRESS_DATA.status == 'NOMINEE_ADDED' || PROGRESS_DATA.status == 'KYC_REJECTED' || PROGRESS_DATA.status == 'NOMINEE_UPDATE' || PROGRESS_DATA.status == 'KYC_PROOFS_UPLOADED' || PROGRESS_DATA.status == 'KYC_ESIGN_REQUIRED') {
          var _PROGRESS_DATA$name, _PROGRESS_DATA$father, _PROGRESS_DATA$mother, _PROGRESS_DATA$dob, _PROGRESS_DATA$countr, _PROGRESS_DATA$place_, _PROGRESS_DATA$addres, _PROGRESS_DATA$addres2, _permanent_address$ad, _permanent_address$ad2, _permanent_address$co, _permanent_address$pi, _PROGRESS_DATA$addres3, _PROGRESS_DATA$occupa, _PROGRESS_DATA$income, _PROGRESS_DATA$annual, _PROGRESS_DATA$marita, _Store$getState$Reduc4, _Store$getState$Reduc5, _ref, _PROGRESS_DATA$nation, _PROGRESS_DATA$tax_re2, _PROGRESS_DATA$tax_re3;
          setUserName((_PROGRESS_DATA$name = PROGRESS_DATA == null ? undefined : PROGRESS_DATA.name) != null ? _PROGRESS_DATA$name : '');
          setFatherName((_PROGRESS_DATA$father = PROGRESS_DATA == null ? undefined : PROGRESS_DATA.father_name) != null ? _PROGRESS_DATA$father : '');
          setMotherName((_PROGRESS_DATA$mother = PROGRESS_DATA == null ? undefined : PROGRESS_DATA.mother_name) != null ? _PROGRESS_DATA$mother : '');
          setDateOfBirth((_PROGRESS_DATA$dob = PROGRESS_DATA == null ? undefined : PROGRESS_DATA.dob) != null ? _PROGRESS_DATA$dob : '');
          setBirthCountry((_PROGRESS_DATA$countr = PROGRESS_DATA == null ? undefined : PROGRESS_DATA.country_code) != null ? _PROGRESS_DATA$countr : null);
          setBirthPlace((_PROGRESS_DATA$place_ = PROGRESS_DATA == null ? undefined : PROGRESS_DATA.place_of_birth) != null ? _PROGRESS_DATA$place_ : '');
          setTaxId((PROGRESS_DATA == null ? undefined : PROGRESS_DATA.is_indian_tax_payer) == false ? 1 : 2);
          if ((PROGRESS_DATA == null ? undefined : PROGRESS_DATA.is_indian_tax_payer) == false) {
            var _PROGRESS_DATA$tax_co, _PROGRESS_DATA$refere, _PROGRESS_DATA$tax_re;
            setTaxCountryId((_PROGRESS_DATA$tax_co = PROGRESS_DATA == null ? undefined : PROGRESS_DATA.tax_country_id) != null ? _PROGRESS_DATA$tax_co : null);
            setTaxProofId((_PROGRESS_DATA$refere = PROGRESS_DATA == null ? undefined : PROGRESS_DATA.reference_proof_id) != null ? _PROGRESS_DATA$refere : null);
            setTaxProofNumber((_PROGRESS_DATA$tax_re = PROGRESS_DATA == null ? undefined : PROGRESS_DATA.tax_reference_number) != null ? _PROGRESS_DATA$tax_re : '');
          }
          var permanent_address = (_PROGRESS_DATA$addres = PROGRESS_DATA == null ? undefined : (_PROGRESS_DATA$addres2 = PROGRESS_DATA.address) == null ? undefined : _PROGRESS_DATA$addres2.permanent_address) != null ? _PROGRESS_DATA$addres : {};
          setAddressline1((_permanent_address$ad = permanent_address == null ? undefined : permanent_address.address_line1) != null ? _permanent_address$ad : '');
          setAddressline2((_permanent_address$ad2 = permanent_address == null ? undefined : permanent_address.address_line2) != null ? _permanent_address$ad2 : '');
          setCountryId((_permanent_address$co = permanent_address == null ? undefined : permanent_address.country_id) != null ? _permanent_address$co : null);
          if ((permanent_address == null ? undefined : permanent_address.country_id) == 12) {
            var _permanent_address$st, _permanent_address$ci, _permanent_address$ci2;
            setStateId((_permanent_address$st = permanent_address == null ? undefined : permanent_address.state_id) != null ? _permanent_address$st : null);
            setCityId((_permanent_address$ci = permanent_address == null ? undefined : permanent_address.city_id) != null ? _permanent_address$ci : null);
            setCity((_permanent_address$ci2 = permanent_address == null ? undefined : permanent_address.city) != null ? _permanent_address$ci2 : '');
          } else {
            var _permanent_address$st2, _permanent_address$ci3;
            setState((_permanent_address$st2 = permanent_address == null ? undefined : permanent_address.state) != null ? _permanent_address$st2 : '');
            setCity((_permanent_address$ci3 = permanent_address == null ? undefined : permanent_address.city) != null ? _permanent_address$ci3 : '');
          }
          setPincode((_permanent_address$pi = permanent_address == null ? undefined : permanent_address.pincode) != null ? _permanent_address$pi : '');
          var overseas_address = (_PROGRESS_DATA$addres3 = PROGRESS_DATA == null ? undefined : PROGRESS_DATA.address.overseas_address) != null ? _PROGRESS_DATA$addres3 : null;
          if (overseas_address != null) {
            var _overseas_address$add, _overseas_address$add2, _overseas_address$cou, _overseas_address$sta, _overseas_address$cit, _overseas_address$pin;
            setCorresAddressline1((_overseas_address$add = overseas_address == null ? undefined : overseas_address.address_line1) != null ? _overseas_address$add : '');
            setCorresAddressline2((_overseas_address$add2 = overseas_address == null ? undefined : overseas_address.address_line2) != null ? _overseas_address$add2 : '');
            setCorresCountryId((_overseas_address$cou = overseas_address == null ? undefined : overseas_address.country_id) != null ? _overseas_address$cou : null);
            setCorresState((_overseas_address$sta = overseas_address == null ? undefined : overseas_address.state) != null ? _overseas_address$sta : '');
            setCorresCity((_overseas_address$cit = overseas_address == null ? undefined : overseas_address.city) != null ? _overseas_address$cit : null);
            setCorresPincode((_overseas_address$pin = overseas_address == null ? undefined : overseas_address.pincode) != null ? _overseas_address$pin : '');
          }
          setCitizenId((PROGRESS_DATA == null ? undefined : PROGRESS_DATA.is_indian_citizen) == true ? 1 : 2);
          setTaxId((PROGRESS_DATA == null ? undefined : PROGRESS_DATA.is_indian_tax_payer) == true ? 2 : 1);
          setOccupation((_PROGRESS_DATA$occupa = PROGRESS_DATA == null ? undefined : PROGRESS_DATA.occupation_id) != null ? _PROGRESS_DATA$occupa : null);
          setIncomeSource((_PROGRESS_DATA$income = PROGRESS_DATA == null ? undefined : PROGRESS_DATA.income_source_id) != null ? _PROGRESS_DATA$income : null);
          setAnnualIncomeId((_PROGRESS_DATA$annual = PROGRESS_DATA == null ? undefined : PROGRESS_DATA.annual_income_id) != null ? _PROGRESS_DATA$annual : null);
          setMaritalStatus((_PROGRESS_DATA$marita = PROGRESS_DATA == null ? undefined : PROGRESS_DATA.marital_status_id) != null ? _PROGRESS_DATA$marita : (_Store$getState$Reduc4 = _Store.Store.getState().Reducer.GENERAL_DATA.marital_statuses) == null ? undefined : (_Store$getState$Reduc5 = _Store$getState$Reduc4[1]) == null ? undefined : _Store$getState$Reduc5.i);
          setNationalityId((_ref = (_PROGRESS_DATA$nation = PROGRESS_DATA == null ? undefined : PROGRESS_DATA.nationality_id) != null ? _PROGRESS_DATA$nation : PROGRESS_DATA == null ? undefined : PROGRESS_DATA.nationality) != null ? _ref : null);
          setTaxResidencyFromDate((_PROGRESS_DATA$tax_re2 = PROGRESS_DATA == null ? undefined : PROGRESS_DATA.tax_residency_from_date) != null ? _PROGRESS_DATA$tax_re2 : '');
          setTaxResidencyToDate((_PROGRESS_DATA$tax_re3 = PROGRESS_DATA == null ? undefined : PROGRESS_DATA.tax_residency_to_date) != null ? _PROGRESS_DATA$tax_re3 : '');
          setTaxResidencyOngoing(PROGRESS_DATA != null && PROGRESS_DATA.tax_residency_to_date ? YES_NO_DATA[1].id : YES_NO_DATA[0].id);
        }
      }
    }, [PROGRESS_DATA]);
    (0, _react.useEffect)(function () {
      if (stateId != null && countryId == 12) {
        _getCities(1);
      }
    }, [stateId]);
    (0, _react.useEffect)(function () {
      if (corresStateId != null && corresCountryId == 12) {
        _getCities(2);
      }
    }, [corresStateId]);
    (0, _react.useEffect)(function () {
      var today = new Date();
      var year = today.getFullYear() - 18;
      var month = today.getMonth();
      var day = today.getDate();
      var hours = today.getHours() - 6;
      var min = today.getMinutes() - 30;
      var sec = today.getSeconds();
      var max_date = new Date(year, month, day, ' ', hours, min, sec);
      setMaxDate(max_date);
    }, []);
    (0, _react.useEffect)(function () {
      if (firstRun.current == true) {
        firstRun.current = false;
        return;
      }
      if (differentAddress == false) {
        _clearCorresAddress();
      }
    }, [differentAddress]);
    (0, _react.useEffect)(function () {
      var subscribe = navigation.addListener('focus', (0, _asyncToGenerator2.default)(function* () {
        yield _getCountries();
        _updateDetails();
      }));
      return subscribe;
    }, [navigation]);
    (0, _react.useEffect)(function () {
      setUserNameError('');
    }, [userName]);
    (0, _react.useEffect)(function () {
      setFatherNameError('');
    }, [fatherName]);
    (0, _react.useEffect)(function () {
      setMotherNameError('');
    }, [motherName]);
    (0, _react.useEffect)(function () {
      setTaxProofIdError('');
    }, [taxProofId]);
    (0, _react.useEffect)(function () {
      setTaxProofNumberError('');
    }, [taxProofNumber]);
    (0, _react.useEffect)(function () {
      setBirthCountryError('');
    }, [birthCountry]);
    (0, _react.useEffect)(function () {
      setCitizenCountryError('');
    }, [citizenCountry]);
    (0, _react.useEffect)(function () {
      setNationalityIdError('');
    }, [nationalityId]);
    (0, _react.useEffect)(function () {
      setBirthPlaceError('');
    }, [birthPlace]);
    (0, _react.useEffect)(function () {
      setAddressline1Error('');
    }, [addressline1]);
    (0, _react.useEffect)(function () {
      setAddressline2Error('');
    }, [addressline2]);
    (0, _react.useEffect)(function () {
      setStateError('');
    }, [state]);
    (0, _react.useEffect)(function () {
      setCityError('');
    }, [city]);
    (0, _react.useEffect)(function () {
      setPincodeError('');
    }, [pincode]);
    (0, _react.useEffect)(function () {
      setCorresAddressline1Error('');
    }, [corresAddressline1]);
    (0, _react.useEffect)(function () {
      setCorresAddressline2Error('');
    }, [corresAddressline2]);
    (0, _react.useEffect)(function () {
      setCorresStateError('');
    }, [corresState]);
    (0, _react.useEffect)(function () {
      setCorresCityError('');
    }, [corresCity]);
    (0, _react.useEffect)(function () {
      setCorresPincodeError('');
    }, [corresPincode]);
    (0, _react.useEffect)(function () {
      setAnnualIncomeError('');
    }, [annualIncomeId]);
    (0, _react.useEffect)(function () {
      setNetWorthError('');
    }, [netWorthId]);
    (0, _react.useEffect)(function () {
      setTaxResidencyFromDateError('');
    }, [taxResidencyFromDate]);
    (0, _react.useEffect)(function () {
      setTaxResidencyToDateError('');
    }, [taxResidencyToDate]);
    (0, _react.useEffect)(function () {
      if (taxResidencyOngoing == YES_NO_DATA[0].id) {
        setTaxResidencyToDate('');
        setTaxResidencyToDateError('');
      }
    }, [taxResidencyOngoing]);
    var _updateDetails = function () {
      var _ref3 = (0, _asyncToGenerator2.default)(function* () {
        setScreenLoader(true);
        var general_data = yield (0, _Helper._getGeneralData)();
        setTaxProof(_Store.Store.getState().Reducer.GENERAL_DATA.individual_identity_proof);
        setMaritalStatusList(_Store.Store.getState().Reducer.GENERAL_DATA.marital_statuses);
        setOccupationData(_Store.Store.getState().Reducer.GENERAL_DATA.occupation);
        setAnnualIncome(_Store.Store.getState().Reducer.GENERAL_DATA.annual_income);
        setIncomeSourceData(_Store.Store.getState().Reducer.GENERAL_DATA.source_of_wealths);
        setScreenLoader(false);
      });
      return function _updateDetails() {
        return _ref3.apply(this, arguments);
      };
    }();
    function _clearCorresAddress() {
      setCorresAddressline1('');
      setCorresAddressline2('');
      setCorresCountryId(null);
      setCorresState('');
      setCorresStateId(null);
      setCorresCity('');
      setCorresCityId(null);
      setCorresPincode('');
    }
    var _handleUpdateDOB = function _handleUpdateDOB(type, data) {
      setDateOfBirthError('');
      setDateOfBirth(data.string);
      var age = (0, _Helper._getAge)(data.date);
      if (age < 18) {
        setMinorStatus(true);
      } else {
        setMinorStatus(false);
      }
    };
    var _handleTaxResidencyFromDate = function _handleTaxResidencyFromDate(type, data) {
      setTaxResidencyFromDateError('');
      setTaxResidencyFromDate(data.string);
    };
    var _handleTaxResidencyToDate = function _handleTaxResidencyToDate(type, data) {
      setTaxResidencyToDateError('');
      setTaxResidencyToDate(data.string);
    };
    var _handleDropdowns = function _handleDropdowns(id, status, type, name) {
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
        } else if (type == 9) {
          setBirthCountry(id);
          setBirthCountryError('');
        } else if (type == 10) {
          setAnnualIncomeId(id);
          setAnnualIncomeError('');
        } else if (type == 11) {
          setTaxProofId(id);
          setTaxProofIdError('');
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
    var _validateFields = function _validateFields() {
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
        _reactNative.Keyboard.dismiss();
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
          _reactNative.Keyboard.dismiss();
          return false;
        }
        if (taxProofNumber.length == 0) {
          setTaxProofNumberError('Please enter the tax proof number');
          taxProofNumberRef.current.focus();
          return false;
        }
        if (taxCountryId == null) {
          setTaxCountryIdError('Please select the tax country');
          _reactNative.Keyboard.dismiss();
          return false;
        }
        if (taxResidencyFromDate.length == 0) {
          setTaxResidencyFromDateError('Tax residency start date is required');
          _reactNative.Keyboard.dismiss();
          return false;
        }
        if (taxResidencyOngoing == YES_NO_DATA[1].id && taxResidencyToDate.length == 0) {
          setTaxResidencyToDateError('Tax residency end date is required');
          _reactNative.Keyboard.dismiss();
          return false;
        }
      }
      if (birthCountry == null) {
        setBirthCountryError('Birth country name is required');
        _reactNative.Keyboard.dismiss();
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
        _reactNative.Keyboard.dismiss();
        return false;
      }
      if (countryId == 12) {
        if (stateId == null) {
          _reactNative.Keyboard.isVisible() && _reactNative.Keyboard.dismiss();
          setStateIdError('State name is required');
          _reactNative.Keyboard.dismiss();
          return false;
        }
        if (cityId == null && city.length == 0) {
          _reactNative.Keyboard.isVisible() && _reactNative.Keyboard.dismiss();
          setCityIdError('City name is required');
          _reactNative.Keyboard.dismiss();
          return false;
        }
        if (cityId != null && city.length == 0) {
          _reactNative.Keyboard.isVisible() && _reactNative.Keyboard.dismiss();
          setCityIdError('City name is required');
          _reactNative.Keyboard.dismiss();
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
          _reactNative.Keyboard.dismiss();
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
        if (corresPincode.length == 0) {
          setCorresPincodeError('Enter a valid zipcode');
          corresPincodeRef.current.focus();
          return false;
        }
      }
      if (occupation == null) {
        _reactNative.Keyboard.isVisible() && _reactNative.Keyboard.dismiss();
        _reactNative.Keyboard.dismiss();
        setOccupationError('Occupation is required');
        return false;
      }
      if (incomeSource == null) {
        _reactNative.Keyboard.isVisible() && _reactNative.Keyboard.dismiss();
        _reactNative.Keyboard.dismiss();
        setIncomeSourceError('Source of income is required');
        return false;
      }
      if (annualIncomeId == null) {
        setAnnualIncomeError('Annual income cannot be empty');
        _reactNative.Keyboard.dismiss();
        return false;
      }
      return true;
    };
    var _handlePrimaryButton = function () {
      var _ref4 = (0, _asyncToGenerator2.default)(function* () {
        var is_valid = _validateFields();
        if (is_valid == true) {
          var permanent_address = {};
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
          var overseas_address = {};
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
          var api = 'kyc/v2/verify-personal-data';
          var isGet = false;
          var params = {
            title: null,
            father_name: fatherName,
            mother_name: motherName,
            dob: dateOfBirth,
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
            tax_country_id: taxId == 1 ? taxCountryId : null,
            place_of_birth: birthPlace,
            place_of_birth_city: birthPlace,
            country_of_birth: birthCountry,
            marital_status_id: maritalStatus,
            nationality: nationalityId,
            tax_residency_from_date: taxId == 1 ? taxResidencyFromDate : null,
            tax_residency_to_date: taxId == 1 && taxResidencyOngoing == YES_NO_DATA[1].id ? taxResidencyToDate : null
          };
          try {
            _reactNative.Keyboard.dismiss();
            setApiLoader(true);
            var response = yield (0, _Service.Service)(isGet, api, params);
            if (response.status_code == 200) {
              yield (0, _Helper._getSignupProgress)();
              navigation.navigate('bankDetail');
            } else {
              _reactNativeToastMessage.default.show({
                type: 'failure',
                text1: response.message
              });
            }
            setApiLoader(false);
          } catch (error) {
            setApiLoader(false);
          }
        }
      });
      return function _handlePrimaryButton() {
        return _ref4.apply(this, arguments);
      };
    }();
    var _getCountries = function () {
      var _ref5 = (0, _asyncToGenerator2.default)(function* () {
        var isGet = true;
        var api = 'general/countries';
        var params = null;
        try {
          setScreenLoader(true);
          var response = yield (0, _Service.Service)(isGet, api, params);
          if (response.status_code == 200) {
            var data = response.data.countries;
            var exclude_india_data = data.filter(function (item) {
              return item.id != 12;
            });
            setCountries(data);
            setCorresCountries(exclude_india_data);
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
          }
          _getStates();
        } catch (error) {
          setScreenLoader(false);
        }
      });
      return function _getCountries() {
        return _ref5.apply(this, arguments);
      };
    }();
    var _getStates = function () {
      var _ref6 = (0, _asyncToGenerator2.default)(function* () {
        var api = 'general/states';
        var isGet = true;
        var params = null;
        try {
          setScreenLoader(true);
          var response = yield (0, _Service.Service)(isGet, api, params);
          if (response.status_code == 200) {
            var data = response.data;
            var states_data = data.map(function (_ref7) {
              var name = _ref7.name,
                rest = (0, _objectWithoutProperties2.default)(_ref7, _excluded);
              return Object.assign({
                display_name: name
              }, rest);
            });
            setStates(states_data);
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
          }
          setScreenLoader(false);
        } catch (error) {
          setScreenLoader(false);
        }
      });
      return function _getStates() {
        return _ref6.apply(this, arguments);
      };
    }();
    var _getCities = function () {
      var _ref8 = (0, _asyncToGenerator2.default)(function* (type) {
        var api = 'general/cities';
        var isGet = false;
        var params = {
          state_id: type == 1 ? stateId : corresStateId
        };
        try {
          if (type == 1) {
            setCities([]);
            setCitiesLoader(true);
          } else {
            setCorresCities([]);
            setCorresCitiesLoader(true);
          }
          var response = yield (0, _Service.Service)(isGet, api, params);
          if (response.status_code == 200) {
            var data = response.data;
            var cities_data = data.map(function (_ref9) {
              var name = _ref9.name,
                rest = (0, _objectWithoutProperties2.default)(_ref9, _excluded2);
              return Object.assign({
                display_name: name
              }, rest);
            });
            if (type == 1) {
              setCities(cities_data);
              setCitiesLoader(false);
            } else {
              setCorresCities(cities_data);
              setCorresCitiesLoader(false);
            }
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
          }
        } catch (error) {}
      });
      return function _getCities(_x) {
        return _ref8.apply(this, arguments);
      };
    }();
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaContext.SafeAreaView, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
      edges: _Theme.CONSTANTS.edges,
      children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.WHITE
      }), (0, _jsxRuntime.jsxs)(_reactNative.KeyboardAvoidingView, {
        behavior: _reactNative.Platform.OS === 'ios' ? 'padding' : 'height',
        keyboardVerticalOffset: _reactNative.Platform.OS === "ios" ? 20 : 20,
        enabled: true,
        style: [_Theme.Styles.flexOne],
        children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.paddingHorizontal16],
          children: (0, _jsxRuntime.jsx)(_Header.CustomNavBar, {
            navigationEnabled: true,
            title: 'Account setup',
            rightIcon: null
          })
        }), screenLoader == true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.flexOne, _Theme.Styles.center],
          children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
            size: 'small',
            color: _Theme.COLORS.PRIMARY_COLOR
          })
        }) : (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.flexOne],
          children: [(0, _jsxRuntime.jsxs)(_reactNative.ScrollView, {
            style: [_Theme.Styles.flexOne, _Theme.Styles.paddingHorizontal16],
            keyboardShouldPersistTaps: 'always',
            bounces: false,
            showsVerticalScrollIndicator: false,
            contentContainerStyle: [_Theme.Styles.flexGrowOne],
            overScrollMode: 'never',
            children: [(0, _jsxRuntime.jsx)(_Card.KYCStepsCard, {
              step: 2,
              isKycCompleted: isKycCompleted
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.paddingBottom12],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24],
                children: "Income details"
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginTop4, _Theme.Styles.marginBottom16],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24],
                children: "As per SEBI norms, your income details are mandatory."
              })
            }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
              label: "Name (Must be same as the PAN)",
              value: userName,
              error: userNameError,
              inputRef: userNameRef,
              isMandatory: true,
              keyboardType: 'default',
              returnKeyType: 'done',
              autoCapitalize: 'words',
              placeHolder: "Enter your name ",
              onSubmitEditing: function onSubmitEditing() {
                return userNameRef.current.blur();
              },
              onChangeText: function onChangeText(val) {
                setUserName(val);
              }
            }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
              label: "Father's full name",
              value: fatherName,
              error: fatherNameError,
              inputRef: fatherNameRef,
              isMandatory: true,
              keyboardType: 'default',
              returnKeyType: 'next',
              autoCapitalize: 'words',
              placeHolder: "Enter father's name",
              onSubmitEditing: function onSubmitEditing() {
                return motherNameRef.current.focus();
              },
              onChangeText: function onChangeText(val) {
                setFatherName(val);
              }
            }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
              label: "Mother's full name",
              value: motherName,
              error: motherNameError,
              inputRef: motherNameRef,
              isMandatory: true,
              keyboardType: 'default',
              returnKeyType: 'done',
              autoCapitalize: 'words',
              placeHolder: "Enter mother's name",
              onSubmitEditing: function onSubmitEditing() {
                return motherNameRef.current.blur();
              },
              onChangeText: function onChangeText(val) {
                setMotherName(val);
              }
            }), (0, _jsxRuntime.jsx)(_FormElement.CustomDatePicker, {
              label: "Date of birth",
              type: 1,
              value: dateOfBirth,
              error: dateOfBirthError,
              inputRef: dateOfBirthRef,
              isMandatory: true,
              editable: false,
              icon: 'calendar',
              placeHolder: "DD-MM-YYYY",
              maxDate: maxDate,
              onConfirm: _handleUpdateDOB
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.paddingTop2],
              children: (0, _jsxRuntime.jsx)(_FormElement.RadioGroup, {
                data: maritalStatusList,
                isMandatory: true,
                label: 'Marital status',
                selectedId: maritalStatus,
                error: maritalStatusError,
                onChange: function onChange(id) {
                  return setMaritalStatus(id);
                }
              })
            }), (0, _jsxRuntime.jsx)(_FormElement.RadioGroup, {
              data: YES_NO_DATA,
              isMandatory: true,
              label: 'Are you a tax-paying resident in any other country?',
              selectedId: taxId,
              error: taxIdError,
              onChange: function onChange(id) {
                setTaxId(id);
              }
            }), taxId == 1 && (0, _jsxRuntime.jsx)(_FormElement.CountriesDropdown, {
              name: 'Tax Country',
              label: 'Select tax country',
              error: taxCountryIdError,
              isMandatory: true,
              data: countries,
              selectedId: taxCountryId,
              onSelect: function onSelect(id) {
                setTaxCountryId(id);
                setTaxCountryIdError('');
              }
            }), taxId == 1 && (0, _jsxRuntime.jsx)(_FormElement.DropdownList, {
              name: 'Tax reference',
              label: 'Select your id proof',
              error: taxProofIdError,
              isMandatory: true,
              data: taxProof,
              selectedId: taxProofId,
              onSelect: function onSelect(id, status) {
                return _handleDropdowns(id, status, 11);
              }
            }), taxProofId != null && taxId == 1 && (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
              label: "Tax proof number",
              value: taxProofNumber,
              error: taxProofNumberError,
              inputRef: taxProofNumberRef,
              isMandatory: true,
              keyboardType: 'default',
              returnKeyType: 'next',
              autoCapitalize: 'sentences',
              placeHolder: "Enter the tax proof number",
              onSubmitEditing: function onSubmitEditing() {
                return birthPlaceRef.current.focus();
              },
              onChangeText: function onChangeText(val) {
                setTaxProofNumber(val);
              }
            }), taxId == 1 && (0, _jsxRuntime.jsxs)(_react.Fragment, {
              children: [(0, _jsxRuntime.jsx)(_FormElement.CustomDatePicker, {
                label: "Tax residency from",
                type: 1,
                value: taxResidencyFromDate,
                error: taxResidencyFromDateError,
                inputRef: taxResidencyFromDateRef,
                isMandatory: true,
                editable: false,
                icon: 'calendar',
                placeHolder: "DD-MM-YYYY",
                onConfirm: _handleTaxResidencyFromDate
              }), (0, _jsxRuntime.jsx)(_FormElement.RadioGroup, {
                data: YES_NO_DATA,
                isMandatory: true,
                label: 'Is your tax residency ongoing?',
                selectedId: taxResidencyOngoing,
                error: '',
                onChange: function onChange(id) {
                  return setTaxResidencyOngoing(id);
                }
              }), taxResidencyOngoing == YES_NO_DATA[1].id && (0, _jsxRuntime.jsx)(_FormElement.CustomDatePicker, {
                label: "Tax residency to",
                type: 1,
                value: taxResidencyToDate,
                error: taxResidencyToDateError,
                inputRef: taxResidencyToDateRef,
                isMandatory: true,
                editable: false,
                icon: 'calendar',
                placeHolder: "DD-MM-YYYY",
                onConfirm: _handleTaxResidencyToDate
              })]
            }), (0, _jsxRuntime.jsx)(_FormElement.CountriesDropdown, {
              name: 'Country of Birth',
              label: 'Select your birth country',
              error: birthCountryError,
              isMandatory: true,
              data: countries,
              selectedId: birthCountry,
              onSelect: function onSelect(id, status) {
                return _handleDropdowns(id, status, 9);
              }
            }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
              label: "Birth place",
              value: birthPlace,
              error: birthPlaceError,
              inputRef: birthPlaceRef,
              isMandatory: true,
              keyboardType: 'default',
              returnKeyType: 'next',
              autoCapitalize: 'sentences',
              placeHolder: "Enter your place of birth",
              onSubmitEditing: function onSubmitEditing() {
                return addressline1Ref.current.focus();
              },
              onChangeText: function onChangeText(val) {
                setBirthPlace(val);
              }
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.paddingTop2],
              children: (0, _jsxRuntime.jsx)(_FormElement.RadioGroup, {
                data: YES_NO_DATA,
                isMandatory: true,
                label: 'Are you an Indian citizen',
                selectedId: citizenId,
                error: citizenIdError,
                onChange: function onChange(id) {
                  return setCitizenId(id);
                }
              })
            }), (0, _jsxRuntime.jsx)(_FormElement.CountriesDropdown, {
              name: 'Nationality',
              label: 'Select your nationality',
              error: nationalityIdError,
              isMandatory: false,
              data: countries,
              selectedId: nationalityId,
              onSelect: function onSelect(id, status) {
                return _handleDropdowns(id, status, 15);
              }
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize16, _Theme.Styles.lineHeight24, _Theme.Styles.manropeBold, _Theme.Styles.colorBlackTheme],
                children: "Permanent Address"
              })
            }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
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
                return addressline2Ref.current.focus();
              },
              onChangeText: function onChangeText(val) {
                setAddressline1(val);
              }
            }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
              label: "Address line 2",
              value: addressline2,
              error: addressline2Error,
              inputRef: addressline2Ref,
              isMandatory: true,
              keyboardType: 'default',
              returnKeyType: 'done',
              autoCapitalize: 'sentences',
              placeHolder: "Enter the address",
              onSubmitEditing: function onSubmitEditing() {
                return addressline2Ref.current.blur();
              },
              onChangeText: function onChangeText(val) {
                setAddressline2(val);
              }
            }), (0, _jsxRuntime.jsx)(_FormElement.CountriesDropdown, {
              name: 'Country',
              label: 'Select your country',
              error: countryError,
              isMandatory: true,
              data: countries,
              selectedId: countryId,
              onSelect: function onSelect(id, status) {
                return _handleDropdowns(id, status, 1);
              }
            }), countryId != null && (countryId == 12 ? (0, _jsxRuntime.jsx)(_reactNative.View, {
              children: (0, _jsxRuntime.jsx)(_FormElement.DropdownList, {
                name: 'State',
                label: 'Select your state',
                error: stateIdError,
                isMandatory: true,
                data: states,
                selectedId: stateId,
                onSelect: function onSelect(id, status) {
                  return _handleDropdowns(id, status, 2);
                }
              })
            }) : (0, _jsxRuntime.jsx)(_reactNative.View, {
              children: (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
                label: "State",
                value: state,
                error: stateError,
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
                  setState(val);
                }
              })
            })), countryId != null && (countryId == 12 ? (0, _jsxRuntime.jsx)(_reactNative.View, {
              children: (0, _jsxRuntime.jsx)(_FormElement.DropdownList, {
                name: 'City',
                label: 'Select your city',
                error: cityIdError,
                isMandatory: true,
                loader: citiesLoader,
                searchInput: true,
                disabled: stateId == null || cities.length == 0,
                data: cities,
                type: 1,
                selectedId: {
                  id: cityId,
                  name: city
                },
                onSelect: function onSelect(id, status, name) {
                  return _handleDropdowns(id, status, 3, name);
                }
              })
            }) : (0, _jsxRuntime.jsx)(_reactNative.View, {
              children: (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
                label: "City",
                value: city,
                error: cityError,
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
                  setCity(val);
                }
              })
            })), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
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
            }), taxId == 1 && (0, _jsxRuntime.jsxs)(_reactNative.View, {
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize16, _Theme.Styles.lineHeight24, _Theme.Styles.manropeBold, _Theme.Styles.colorBlackTheme],
                children: "Overseas Address"
              }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
                label: "Address line 1",
                value: corresAddressline1,
                error: corresAddressline1Error,
                inputRef: corresAddressline1Ref,
                isMandatory: true,
                keyboardType: 'default',
                returnKeyType: 'next',
                placeHolder: "Enter the address",
                onSubmitEditing: function onSubmitEditing() {
                  return corresAddressline2Ref.current.focus();
                },
                onChangeText: function onChangeText(val) {
                  setCorresAddressline1(val);
                }
              }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
                label: "Address line 2",
                value: corresAddressline2,
                error: corresAddressline2Error,
                inputRef: corresAddressline2Ref,
                isMandatory: true,
                keyboardType: 'default',
                returnKeyType: 'done',
                placeHolder: "Enter the address",
                onSubmitEditing: function onSubmitEditing() {
                  return corresAddressline2Ref.current.blur();
                },
                onChangeText: function onChangeText(val) {
                  setCorresAddressline2(val);
                }
              }), (0, _jsxRuntime.jsx)(_FormElement.CountriesDropdown, {
                name: 'Country',
                label: 'Select your country',
                error: corresCountryError,
                isMandatory: true,
                data: corresCountries,
                selectedId: corresCountryId,
                onSelect: function onSelect(id, status) {
                  return _handleDropdowns(id, status, 4);
                }
              }), corresCountryId != null && (corresCountryId == 12 ? (0, _jsxRuntime.jsxs)(_reactNative.View, {
                children: [(0, _jsxRuntime.jsx)(_FormElement.DropdownList, {
                  name: 'State',
                  label: 'Select your state',
                  error: corresStateIdError,
                  isMandatory: true,
                  data: states,
                  selectedId: corresStateId,
                  onSelect: function onSelect(id, status) {
                    return _handleDropdowns(id, status, 5);
                  }
                }), (0, _jsxRuntime.jsx)(_FormElement.DropdownList, {
                  name: 'City',
                  label: 'Select your city',
                  error: corresCityIdError,
                  isMandatory: true,
                  loader: corresCitiesLoader,
                  disabled: corresStateId == null || corresCities.length == 0,
                  data: corresCities,
                  selectedId: corresCityId,
                  onSelect: function onSelect(id, status) {
                    return _handleDropdowns(id, status, 6);
                  }
                })]
              }) : (0, _jsxRuntime.jsxs)(_reactNative.View, {
                children: [(0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
                  label: "State",
                  value: corresState,
                  error: corresStateError,
                  inputRef: corresStateRef,
                  isMandatory: true,
                  keyboardType: 'default',
                  returnKeyType: 'next',
                  autoCapitalize: 'sentences',
                  placeHolder: "Enter the state",
                  onSubmitEditing: function onSubmitEditing() {
                    return corresCityRef.current.focus();
                  },
                  onChangeText: function onChangeText(val) {
                    setCorresState(val);
                  }
                }), corresState != null && (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
                  label: "City",
                  value: corresCity,
                  error: corresCityError,
                  inputRef: corresCityRef,
                  isMandatory: true,
                  keyboardType: 'default',
                  returnKeyType: 'next',
                  autoCapitalize: 'sentences',
                  placeHolder: "Enter the city",
                  onSubmitEditing: function onSubmitEditing() {
                    return corresPincodeRef.current.focus();
                  },
                  onChangeText: function onChangeText(val) {
                    setCorresCity(val);
                  }
                })]
              })), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
                label: 'Zipcode',
                value: corresPincode,
                error: corresPincodeError,
                inputRef: corresPincodeRef,
                isMandatory: true,
                keyboardType: "numeric",
                returnKeyType: 'done',
                placeHolder: 'Enter your Zipcode',
                onSubmitEditing: function onSubmitEditing() {
                  return corresPincodeRef.current.blur();
                },
                onChangeText: function onChangeText(val) {
                  setCorresPincode(val);
                }
              })]
            }), (0, _jsxRuntime.jsx)(_FormElement.DropdownList, {
              name: 'Occupation',
              label: 'Select your occupation',
              error: occupationError,
              isMandatory: true,
              data: occupationData,
              selectedId: occupation,
              onSelect: function onSelect(id, status) {
                return _handleDropdowns(id, status, 7);
              }
            }), (0, _jsxRuntime.jsx)(_FormElement.DropdownList, {
              name: 'Source of income',
              label: 'Select your source of income',
              error: incomeSourceError,
              isMandatory: true,
              data: incomeSourceData,
              selectedId: incomeSource,
              onSelect: function onSelect(id, status) {
                return _handleDropdowns(id, status, 8);
              }
            }), (0, _jsxRuntime.jsx)(_FormElement.DropdownList, {
              name: 'Gross income',
              label: 'Annual icome',
              error: annualIncomeError,
              isMandatory: true,
              data: annualIncome,
              selectedId: annualIncomeId,
              onSelect: function onSelect(id, status) {
                return _handleDropdowns(id, status, 10);
              }
            })]
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.padding16],
            children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
              label: 'Continue',
              type: 2,
              loading: apiLoader,
              onPress: _handlePrimaryButton
            })
          })]
        })]
      })]
    });
  }
