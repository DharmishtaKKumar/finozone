  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = ManageNominee;
  var _objectWithoutProperties2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _toConsumableArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[3]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[4]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[5]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[6]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[7]);
  var _native = _$$_REQUIRE(_dependencyMap[8]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[9]));
  var _Theme = _$$_REQUIRE(_dependencyMap[10]);
  var _Button = _$$_REQUIRE(_dependencyMap[11]);
  var _ListEmptyComponent = _$$_REQUIRE(_dependencyMap[12]);
  var _converter = _$$_REQUIRE(_dependencyMap[13]);
  var _nominee = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[14]));
  var _Helper = _$$_REQUIRE(_dependencyMap[15]);
  var _Service = _$$_REQUIRE(_dependencyMap[16]);
  var _Modal = _$$_REQUIRE(_dependencyMap[17]);
  var _Store = _$$_REQUIRE(_dependencyMap[18]);
  var _radioGroup = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[19]));
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[20]);
  var _excluded = ["name"];
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  var EMPTY_NOMINEE = {
    allocation: null,
    dob: null,
    guardian_name: null,
    guardian_relationship_id: null,
    guardian_document_id: null,
    guardian_document_name: null,
    guardian_phone: null,
    guardian_email_id: null,
    guardian_country_id: null,
    guardian_addressline1: null,
    guardian_state_id: null,
    guardian_state_name: null,
    guardian_city_id: null,
    guardian_city_name: null,
    guardian_pincode: null,
    name: null,
    nominee_id: null,
    relation_id: null,
    document_id: null,
    document_name: null,
    phone_number: null,
    email_id: null,
    country_id: null,
    address_line1: null,
    state_id: null,
    state_name: null,
    city_id: null,
    city_name: null,
    nominee_pincode: null,
    is_minor: false,
    is_valid: null
  };
  function ManageNominee(props) {
    var scrollRef = (0, _react.useRef)(null);
    var nomineeRef = (0, _react.useRef)([]);
    var navigation = (0, _native.useNavigation)();
    var SIGNUP_PROGRESS_DATA = _Store.Store.getState().Reducer.SIGNUP_PROGRESS;
    var _useState = (0, _react.useState)(false),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      apiLoading = _useState2[0],
      setApiLoading = _useState2[1];
    var _useState3 = (0, _react.useState)([]),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      nomineeData = _useState4[0],
      setNomineeData = _useState4[1];
    var _useState5 = (0, _react.useState)(false),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      allocationsMismatching = _useState6[0],
      setAllocationsMismatching = _useState6[1];
    var _useState7 = (0, _react.useState)([]),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      nomineeErrors = _useState8[0],
      setNomineeErrors = _useState8[1];
    var _useState9 = (0, _react.useState)([0]),
      _useState0 = (0, _slicedToArray2.default)(_useState9, 2),
      nomineeActiveSections = _useState0[0],
      setNomineeActiveSections = _useState0[1];
    var _useState1 = (0, _react.useState)(false),
      _useState10 = (0, _slicedToArray2.default)(_useState1, 2),
      otpModalVisible = _useState10[0],
      setOtpModalVisible = _useState10[1];
    var _useState11 = (0, _react.useState)(30),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      timer = _useState12[0],
      setTimer = _useState12[1];
    var _useState13 = (0, _react.useState)(false),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      modalLoader = _useState14[0],
      setModalLoader = _useState14[1];
    var _useState15 = (0, _react.useState)([]),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      updateNominee = _useState16[0],
      setUpdateNominee = _useState16[1];
    var _useState17 = (0, _react.useState)(_Store.Store.getState().Reducer.GENERAL_DATA),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 2),
      generalData = _useState18[0],
      setGeneralData = _useState18[1];
    var _useState19 = (0, _react.useState)([]),
      _useState20 = (0, _slicedToArray2.default)(_useState19, 2),
      countryData = _useState20[0],
      setCountryData = _useState20[1];
    var _useState21 = (0, _react.useState)([]),
      _useState22 = (0, _slicedToArray2.default)(_useState21, 2),
      stateData = _useState22[0],
      setStateData = _useState22[1];
    var _useState23 = (0, _react.useState)(_Store.Store.getState().Reducer.GENERAL_DATA.nominee_visibility_status[0].id),
      _useState24 = (0, _slicedToArray2.default)(_useState23, 2),
      statementSelectedId = _useState24[0],
      setStatementSelectedId = _useState24[1];
    var _useState25 = (0, _react.useState)(''),
      _useState26 = (0, _slicedToArray2.default)(_useState25, 2),
      statementSelectedError = _useState26[0],
      setStatementSelectedError = _useState26[1];
    (0, _react.useEffect)(function () {
      var data = props.route.params.data.map(function (item) {
        return Object.assign({}, item, {
          is_minor: item.guardian_name == null ? false : true
        });
      });
      setNomineeData(data);
    }, [props.route.params.data]);
    (0, _react.useEffect)(function () {
      _getCountries();
    }, []);
    function FocusAwareStatusBar(props) {
      var isFocused = (0, _native.useIsFocused)();
      return isFocused ? (0, _jsxRuntime.jsx)(_reactNative.StatusBar, Object.assign({}, props)) : null;
    }
    function _addNewNominee() {
      var nominee_length = nomineeRef.current.length;
      setNomineeActiveSections([nominee_length]);
      var temp_array = (0, _toConsumableArray2.default)(nomineeRef.current);
      temp_array.push(EMPTY_NOMINEE);
      setNomineeData((0, _toConsumableArray2.default)(temp_array));
      nomineeRef.current = (0, _toConsumableArray2.default)(temp_array);
    }
    var _handleNomineeActiveSections = function _handleNomineeActiveSections(index) {
      var temp_array = (0, _toConsumableArray2.default)(nomineeActiveSections);
      var active_index = temp_array.findIndex(function (item) {
        return item == index;
      });
      if (active_index == -1) {
        setNomineeActiveSections([index]);
      } else {
        setNomineeActiveSections([]);
      }
    };
    var _onHandleDataCallback = function _onHandleDataCallback(data, index) {
      var update_nominee = data;
      setUpdateNominee([update_nominee]);
      var temp_data = nomineeRef.current;
      temp_data[index] = data;
      nomineeRef.current = (0, _toConsumableArray2.default)(temp_data);
    };
    function _handleDeleteNominee(slected_nominee_index) {
      var temp_array = (0, _toConsumableArray2.default)(nomineeData);
      var index = temp_array.findIndex(function (item, index) {
        return index == slected_nominee_index;
      });
      if (index != -1) {
        temp_array.splice(index, 1);
        setNomineeData((0, _toConsumableArray2.default)(temp_array));
        nomineeRef.current = (0, _toConsumableArray2.default)(temp_array);
      }
    }
    function _handleSaveButton() {
      return _handleSaveButton2.apply(this, arguments);
    }
    function _handleSaveButton2() {
      _handleSaveButton2 = (0, _asyncToGenerator2.default)(function* () {
        var local_nominees = (0, _toConsumableArray2.default)(nomineeRef.current);
        setNomineeErrors([]);
        var nominee_validation = [];
        var nominee_errors = {};
        for (var i = 0; i < local_nominees.length; i++) {
          var phone_regex = /^[6-9]\d{9}$/gi;
          var email_regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/;
          var pincode_regex = /^[1-9][0-9]{5}$/;
          nominee_errors = {};
          if (local_nominees[i]['name'].length == 0) {
            nominee_errors = {
              name: 'Name is required'
            };
          } else if (/^(?! )[A-Za-z\s]+$/.test(local_nominees[i]['name']) == false) {
            nominee_errors = {
              name: 'Enter a valid name'
            };
          } else if (local_nominees[i]['relationId'] == null || local_nominees[i]['relationId'] == undefined) {
            nominee_errors = {
              relationId: 'Relation is required'
            };
          } else if (local_nominees[i]['allocation'].length == 0) {
            nominee_errors = {
              allocation: 'Allocation is required'
            };
          } else if (/[^0-9]/g.test(local_nominees[i]['allocation'])) {
            nominee_errors = {
              allocation: 'Allocation must be number'
            };
          } else if (local_nominees[i]['dateofbirth'] == null || local_nominees[i]['dateofbirth'].length == 0) {
            nominee_errors = {
              dateofbirth: 'Date of birth is required'
            };
          } else if (local_nominees[i]['isMinor'] == true) {
            var _local_nominees$i, _local_nominees$i2, _local_nominees$i3, _local_nominees$i4, _local_nominees$i5, _local_nominees$i6, _local_nominees$i6$gu, _local_nominees$i7, _local_nominees$i7$gu, _local_nominees$i8, _local_nominees$i9, _local_nominees$i0, _local_nominees$i1, _local_nominees$i10, _local_nominees$i11, _local_nominees$i11$g, _local_nominees$i12, _local_nominees$i13, _local_nominees$i14, _local_nominees$i15, _local_nominees$i16, _local_nominees$i17, _local_nominees$i17$g, _local_nominees$i18, _local_nominees$i18$g, _local_nominees$i19;
            if (local_nominees[i]['guardianname'].length == 0) {
              nominee_errors = {
                guardianname: 'Guardian name is required'
              };
            } else if (/^(?! )[A-Za-z\s]+$/.test(local_nominees[i]['guardianname']) == false) {
              nominee_errors = {
                guardianname: 'Enter a valid guardian name'
              };
            } else if (local_nominees[i]['guardianrelationid'] == null) {
              nominee_errors = {
                guardianrelationid: 'Relation is required'
              };
            } else if (local_nominees[i]['guardiandocumentid'] == null || local_nominees[i]['guardiandocumentid'].length == 0) {
              nominee_errors = {
                guardiandocumentid: 'Document id required'
              };
            } else if (local_nominees[i].guardiandocumentid != null && local_nominees[i]['guardiandocumentname'].length == 0) {
              nominee_errors = {
                guardiandocumentname: 'Please enter a document number'
              };
            } else if (local_nominees[i].guardiandocumentid == 97 && local_nominees[i]['guardiandocumentname'].length != 4) {
              nominee_errors = {
                guardiandocumentname: 'Please enter last 4 digit number'
              };
            } else if (((_local_nominees$i = local_nominees[i]) == null ? undefined : _local_nominees$i.guardian_contact_detail.guardianphone.length) == 0) {
              nominee_errors = {
                guardianphone: 'Please enter your phone number'
              };
            } else if (((_local_nominees$i2 = local_nominees[i]) == null ? undefined : _local_nominees$i2.guardian_contact_detail.guardianphone.length) != 10) {
              nominee_errors = {
                guardianphone: 'Please enter a valid phone number'
              };
            } else if (!phone_regex.test((_local_nominees$i3 = local_nominees[i]) == null ? undefined : _local_nominees$i3.guardian_contact_detail.guardianphone)) {
              nominee_errors = {
                guardianphone: 'Given phone number is invalid'
              };
            } else if (local_nominees[i].guardian_contact_detail.guardianemail == null || local_nominees[i].guardian_contact_detail.guardianemail.length == 0) {
              nominee_errors = {
                guardianemail: 'Please enter your Email Id'
              };
            } else if (!email_regex.test(local_nominees[i].guardian_contact_detail.guardianemail)) {
              nominee_errors = {
                guardianemail: 'Please enter a valid email id'
              };
            } else if (((_local_nominees$i4 = local_nominees[i]) == null ? undefined : _local_nominees$i4.guardian_address.guardiancountryid) == null || ((_local_nominees$i5 = local_nominees[i]) == null ? undefined : _local_nominees$i5.guardian_address.guardiancountryid.length) == 0) {
              nominee_errors = {
                guardiancountryid: 'Country is required'
              };
            } else if (((_local_nominees$i6 = local_nominees[i]) == null ? undefined : (_local_nominees$i6$gu = _local_nominees$i6.guardian_address) == null ? undefined : _local_nominees$i6$gu.guardianaddressline) == null || ((_local_nominees$i7 = local_nominees[i]) == null ? undefined : (_local_nominees$i7$gu = _local_nominees$i7.guardian_address) == null ? undefined : _local_nominees$i7$gu.guardianaddressline.length) == 0) {
              nominee_errors = {
                guardianaddressline: 'Please enter the address'
              };
            } else if (((_local_nominees$i8 = local_nominees[i]) == null ? undefined : _local_nominees$i8.guardian_address.guardiancountryid) == 12 && (((_local_nominees$i9 = local_nominees[i]) == null ? undefined : _local_nominees$i9.guardian_address.guardianstateid) == null || ((_local_nominees$i0 = local_nominees[i]) == null ? undefined : _local_nominees$i0.guardian_address.guardianstateid.length) == 0)) {
              nominee_errors = {
                guardianstateid: 'State is required'
              };
            } else if (((_local_nominees$i1 = local_nominees[i]) == null ? undefined : _local_nominees$i1.guardian_address.guardiancountryid) !== 12 && (((_local_nominees$i10 = local_nominees[i]) == null ? undefined : _local_nominees$i10.guardian_address.graudianstatename) == null || ((_local_nominees$i11 = local_nominees[i]) == null ? undefined : (_local_nominees$i11$g = _local_nominees$i11.guardian_address.graudianstatename) == null ? undefined : _local_nominees$i11$g.length) == 0)) {
              nominee_errors = {
                graudianstatename: 'State is required'
              };
            } else if (((_local_nominees$i12 = local_nominees[i]) == null ? undefined : _local_nominees$i12.guardian_address.guardiancountryid) == 12 && (((_local_nominees$i13 = local_nominees[i]) == null ? undefined : _local_nominees$i13.guardian_address.guardiancityid) == null || ((_local_nominees$i14 = local_nominees[i]) == null ? undefined : _local_nominees$i14.guardian_address.guardiancityid.length) == 0)) {
              nominee_errors = {
                guardiancityid: 'City is required'
              };
            } else if (((_local_nominees$i15 = local_nominees[i]) == null ? undefined : _local_nominees$i15.guardian_address.guardiancityname.length) == 0 || ((_local_nominees$i16 = local_nominees[i]) == null ? undefined : _local_nominees$i16.guardian_address.guardiancityname) == null) {
              nominee_errors = {
                guardiancityname: 'City is required'
              };
            } else if (((_local_nominees$i17 = local_nominees[i]) == null ? undefined : (_local_nominees$i17$g = _local_nominees$i17.guardian_address) == null ? undefined : _local_nominees$i17$g.guardianpincode.length) == 0) {
              nominee_errors = {
                guardianpincode: 'Please enter your pincode'
              };
            } else if (!pincode_regex.test((_local_nominees$i18 = local_nominees[i]) == null ? undefined : (_local_nominees$i18$g = _local_nominees$i18.guardian_address) == null ? undefined : _local_nominees$i18$g.guardianpincode) && ((_local_nominees$i19 = local_nominees[i]) == null ? undefined : _local_nominees$i19.guardian_address.guardiancountryid) == 12) {
              nominee_errors = {
                guardianpincode: 'Please enter a valid pincode'
              };
            }
          } else {
            var _local_nominees$i20, _local_nominees$i21, _local_nominees$i22, _local_nominees$i23, _local_nominees$i24, _local_nominees$i25, _local_nominees$i25$n, _local_nominees$i26, _local_nominees$i26$n, _local_nominees$i27, _local_nominees$i27$n, _local_nominees$i28, _local_nominees$i28$n, _local_nominees$i29, _local_nominees$i29$n, _local_nominees$i30, _local_nominees$i30$n, _local_nominees$i31, _local_nominees$i31$n, _local_nominees$i32, _local_nominees$i32$n, _local_nominees$i33, _local_nominees$i33$n, _local_nominees$i34, _local_nominees$i34$n, _local_nominees$i35, _local_nominees$i35$n, _local_nominees$i36, _local_nominees$i36$n, _local_nominees$i37, _local_nominees$i37$n, _local_nominees$i38, _local_nominees$i38$n, _local_nominees$i39, _local_nominees$i39$n, _local_nominees$i40, _local_nominees$i40$n;
            if (local_nominees[i]['documentid'] == null) {
              nominee_errors = {
                documentid: 'Document is required'
              };
            } else if (local_nominees[i].documentid != null && local_nominees[i]['documentname'].length == 0) {
              nominee_errors = {
                documentname: 'Please enter a document number'
              };
            } else if (local_nominees[i].documentid == 97 && local_nominees[i]['documentname'].length != 4) {
              nominee_errors = {
                documentname: 'Please enter last 4 digit number'
              };
            } else if (((_local_nominees$i20 = local_nominees[i]) == null ? undefined : _local_nominees$i20.contact_detail.phonenumber.length) == 0) {
              nominee_errors = {
                phonenumber: 'Please enter your phone number'
              };
            } else if (((_local_nominees$i21 = local_nominees[i]) == null ? undefined : _local_nominees$i21.contact_detail.phonenumber.length) != 10) {
              nominee_errors = {
                phonenumber: 'Please enter a valid phone number'
              };
            } else if (!phone_regex.test((_local_nominees$i22 = local_nominees[i]) == null ? undefined : _local_nominees$i22.contact_detail.phonenumber)) {
              nominee_errors = {
                phonenumber: 'Given phone number is invalid'
              };
            } else if (((_local_nominees$i23 = local_nominees[i]) == null ? undefined : _local_nominees$i23.contact_detail.emailid.length) == 0) {
              nominee_errors = {
                emailid: 'Please enter your Email Id'
              };
            } else if (!email_regex.test((_local_nominees$i24 = local_nominees[i]) == null ? undefined : _local_nominees$i24.contact_detail.emailid)) {
              nominee_errors = {
                emailid: 'Please enter a valid email id'
              };
            } else if (((_local_nominees$i25 = local_nominees[i]) == null ? undefined : (_local_nominees$i25$n = _local_nominees$i25.nominee_address) == null ? undefined : _local_nominees$i25$n.countryid) == null) {
              nominee_errors = {
                countryid: 'Country is required'
              };
            } else if (((_local_nominees$i26 = local_nominees[i]) == null ? undefined : (_local_nominees$i26$n = _local_nominees$i26.nominee_address) == null ? undefined : _local_nominees$i26$n.addressline) == null || ((_local_nominees$i27 = local_nominees[i]) == null ? undefined : (_local_nominees$i27$n = _local_nominees$i27.nominee_address) == null ? undefined : _local_nominees$i27$n.addressline.length) == 0) {
              nominee_errors = {
                addressline: 'Please enter the address'
              };
            } else if ((((_local_nominees$i28 = local_nominees[i]) == null ? undefined : (_local_nominees$i28$n = _local_nominees$i28.nominee_address) == null ? undefined : _local_nominees$i28$n.stateid) == null || ((_local_nominees$i29 = local_nominees[i]) == null ? undefined : (_local_nominees$i29$n = _local_nominees$i29.nominee_address) == null ? undefined : _local_nominees$i29$n.stateid.length) == 0) && ((_local_nominees$i30 = local_nominees[i]) == null ? undefined : (_local_nominees$i30$n = _local_nominees$i30.nominee_address) == null ? undefined : _local_nominees$i30$n.countryid) == 12) {
              nominee_errors = {
                stateid: 'State is required'
              };
            } else if (((_local_nominees$i31 = local_nominees[i]) == null ? undefined : (_local_nominees$i31$n = _local_nominees$i31.nominee_address) == null ? undefined : _local_nominees$i31$n.statename) == '' || ((_local_nominees$i32 = local_nominees[i]) == null ? undefined : (_local_nominees$i32$n = _local_nominees$i32.nominee_address) == null ? undefined : _local_nominees$i32$n.statename.length) == 0) {
              nominee_errors = {
                statename: 'State is required'
              };
            } else if (((_local_nominees$i33 = local_nominees[i]) == null ? undefined : (_local_nominees$i33$n = _local_nominees$i33.nominee_address) == null ? undefined : _local_nominees$i33$n.countryid) == 12 && (((_local_nominees$i34 = local_nominees[i]) == null ? undefined : (_local_nominees$i34$n = _local_nominees$i34.nominee_address) == null ? undefined : _local_nominees$i34$n.cityid) == null || ((_local_nominees$i35 = local_nominees[i]) == null ? undefined : (_local_nominees$i35$n = _local_nominees$i35.nominee_address) == null ? undefined : _local_nominees$i35$n.cityid.length) == 0)) {
              nominee_errors = {
                cityid: 'City is required'
              };
            } else if (((_local_nominees$i36 = local_nominees[i]) == null ? undefined : (_local_nominees$i36$n = _local_nominees$i36.nominee_address) == null ? undefined : _local_nominees$i36$n.cityname) == '' || ((_local_nominees$i37 = local_nominees[i]) == null ? undefined : (_local_nominees$i37$n = _local_nominees$i37.nominee_address) == null ? undefined : _local_nominees$i37$n.cityname.length) == 0) {
              nominee_errors = {
                cityname: 'City is required'
              };
            } else if (((_local_nominees$i38 = local_nominees[i]) == null ? undefined : (_local_nominees$i38$n = _local_nominees$i38.nominee_address) == null ? undefined : _local_nominees$i38$n.nomineepincode.length) == 0) {
              nominee_errors = {
                nomineepincode: 'Please enter your pincode'
              };
            } else if (!pincode_regex.test((_local_nominees$i39 = local_nominees[i]) == null ? undefined : (_local_nominees$i39$n = _local_nominees$i39.nominee_address) == null ? undefined : _local_nominees$i39$n.nomineepincode) && ((_local_nominees$i40 = local_nominees[i]) == null ? undefined : (_local_nominees$i40$n = _local_nominees$i40.nominee_address) == null ? undefined : _local_nominees$i40$n.countryid) == 12) {
              nominee_errors = {
                nomineepincode: 'Please enter a valid pincode'
              };
            }
          }
          nominee_validation.push(nominee_errors);
          setNomineeErrors(nominee_validation);
          if (Object.keys(nominee_errors).length > 0) {
            setNomineeActiveSections([i]);
            break;
          }
        }
        if (Object.keys(nominee_errors).length == 0) {
          var allocations = local_nominees.map(function (item) {
            return item.allocation;
          });
          var allocation_percentage;
          if (allocations.length > 0) {
            allocation_percentage = allocations.reduce(function (a, b) {
              return Number(a) + Number(b);
            });
            if (Number(allocation_percentage) != 100) {
              setAllocationsMismatching(true);
            }
          }
        }
        var has_errors = nominee_validation.map(function (item) {
          return Object.keys(item).length;
        });
        var non_zero_index = has_errors.findIndex(function (item) {
          return item != 0;
        });
        if (non_zero_index === -1 && Number(allocation_percentage) === 100) {
          var actual_data = props.route.params.data;
          var compareData = function compareData(actual_data, updateNominee) {
            if ((actual_data == null ? undefined : actual_data.length) === 0 && (updateNominee == null ? undefined : updateNominee.length) > 0) {
              return true;
            }
            if ((actual_data == null ? undefined : actual_data.length) !== (updateNominee == null ? undefined : updateNominee.length)) {
              return true;
            }
            for (var _i = 0; _i < actual_data.length; _i++) {
              var original = actual_data[_i];
              var updated = updateNominee[_i];
              var allKeys = new Set([].concat((0, _toConsumableArray2.default)(Object.keys(original)), (0, _toConsumableArray2.default)(Object.keys(updated))));
              for (var key of allKeys) {
                var val1 = original[key];
                var val2 = updated[key];
                if (String(val1) !== String(val2)) {
                  return true;
                }
              }
            }
            return false;
          };
          if (compareData(actual_data, updateNominee)) {
            setOtpModalVisible(true);
          } else {
            navigation.goBack();
          }
        }
      });
      return _handleSaveButton2.apply(this, arguments);
    }
    function _handleCancelButton() {
      navigation.goBack();
    }
    var _handleCloseOtpModal = function _handleCloseOtpModal(status) {
      setOtpModalVisible(status);
    };
    var _handleRadioButton = function _handleRadioButton(id) {
      setStatementSelectedId(id);
    };
    var _getCountries = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        var isGet = true;
        var api = 'general/countries';
        var params = null;
        try {
          var response = yield (0, _Service.Service)(isGet, api, params);
          if (response.status_code == 200) {
            var data = response.data.countries;
            setCountryData(data);
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
          }
          _getStates();
        } catch (error) {}
      });
      return function _getCountries() {
        return _ref.apply(this, arguments);
      };
    }();
    var _getStates = function () {
      var _ref2 = (0, _asyncToGenerator2.default)(function* () {
        var api = 'general/states';
        var isGet = true;
        var params = null;
        try {
          var response = yield (0, _Service.Service)(isGet, api, params);
          if (response.status_code == 200) {
            var data = response.data;
            var states_data = data.map(function (_ref3) {
              var name = _ref3.name,
                rest = (0, _objectWithoutProperties2.default)(_ref3, _excluded);
              return Object.assign({
                display_name: name
              }, rest);
            });
            setStateData(states_data);
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
          }
        } catch (error) {}
      });
      return function _getStates() {
        return _ref2.apply(this, arguments);
      };
    }();
    function _updateNominee(_x) {
      return _updateNominee2.apply(this, arguments);
    }
    function _updateNominee2() {
      _updateNominee2 = (0, _asyncToGenerator2.default)(function* (otp) {
        setModalLoader(true);
        var api = 'profile/v2/upsert-nominee';
        var get = false;
        var params = {
          is_nominee_available: nomineeData.length > 0,
          nominee_visibility_status: statementSelectedId,
          otp: otp,
          nominee: []
        };
        var nominees = nomineeRef.current.map(function (item) {
          var _item$contact_detail, _item$contact_detail$, _item$nominee_address, _item$guardian_addres, _item$guardian_contac, _item$guardian_contac2;
          return {
            name: item.name,
            nominee_id: item.nominee_id,
            relation_id: item.relationId,
            dob: item.dateofbirth,
            allocation: Number(item.allocation),
            guardian_name: (item == null ? undefined : item.guardianname) || null,
            guardian_relationship_id: item != null && item.guardianrelationid ? item.guardianrelationid : null,
            guardian_pan: item != null && item.guardian_pan ? item.guardian_pan : null,
            identity_proof_type: item != null && item.documentid ? item == null ? undefined : item.documentid : null,
            identity_proof_number: item.documentname ? item.documentname : null,
            contact_detail: (_item$contact_detail = item.contact_detail) != null && (_item$contact_detail$ = _item$contact_detail.phonenumber) != null && _item$contact_detail$.trim() ? {
              phone_number: item.contact_detail.phonenumber,
              country_code: '+91',
              email: item.contact_detail.emailid
            } : null,
            nominee_address: (_item$nominee_address = item.nominee_address) != null && _item$nominee_address.countryid ? {
              country_id: item.nominee_address.countryid || null,
              address_line1: item.nominee_address.addressline || null,
              state_id: item.nominee_address.stateid || null,
              state_name: item.nominee_address.statename || null,
              city_id: item.nominee_address.cityid || null,
              city: item.nominee_address.cityname || null,
              pincode: item.nominee_address.nomineepincode || null
            } : null,
            guardian_id_proof_type: (item == null ? undefined : item.guardiandocumentid) || null,
            guardian_id_proof_number: (item == null ? undefined : item.guardiandocumentname) || null,
            guardian_address: (_item$guardian_addres = item.guardian_address) != null && _item$guardian_addres.guardiancountryid ? {
              country_id: item.guardian_address.guardiancountryid || null,
              address_line1: item.guardian_address.guardianaddressline || null,
              state_id: item.guardian_address.guardianstateid || null,
              state_name: item.guardian_address.graudianstatename || null,
              city_id: item.guardian_address.guardiancityid || null,
              city: item.guardian_address.guardiancityname || null,
              pincode: item.guardian_address.guardianpincode || null
            } : null,
            guardian_contact_detail: (_item$guardian_contac = item.guardian_contact_detail) != null && (_item$guardian_contac2 = _item$guardian_contac.phone) != null && _item$guardian_contac2.trim() ? {
              phone_number: item.guardian_contact_detail.guardianphone,
              country_code: '+91',
              email: item.guardian_contact_detail.guardianemail
            } : null
          };
        });
        params.nominee = nominees;
        try {
          setApiLoading(true);
          var response = yield (0, _Service.Service)(get, api, JSON.stringify(params));
          if (response.status_code == 200) {
            _reactNativeToastMessage.default.show({
              type: 'success',
              text1: response.message
            });
            navigation.navigate('webview', {
              url: response.data.confirmation_link,
              title: 'Nominee',
              type: 7
            });
            setModalLoader(false);
            setOtpModalVisible(false);
          } else {
            setOtpModalVisible(false);
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
            setModalLoader(false);
          }
          setApiLoading(false);
        } catch (err) {
          setApiLoading(false);
          setModalLoader(false);
        }
      });
      return _updateNominee2.apply(this, arguments);
    }
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaContext.SafeAreaView, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.justifyFlexEnd, {
        backgroundColor: 'transparent'
      }],
      edges: ['top'],
      children: [(0, _jsxRuntime.jsx)(FocusAwareStatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.MODAL
      }), (0, _jsxRuntime.jsx)(_reactNative.KeyboardAvoidingView, {
        behavior: 'height',
        keyboardVerticalOffset: 20,
        enabled: true,
        style: [_Theme.Styles.flexGrowOne],
        children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.borderTopRightRadius16, _Theme.Styles.flexGrowOne, _Theme.Styles.paddingBottom16, _Theme.Styles.borderTopLeftRadius16, _Theme.Styles.paddingHorizontal16, _Theme.Styles.marginTop62],
          children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.paddingTop16, _Theme.Styles.marginBottom16],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.fontSize18, _Theme.Styles.lineHeight23, _Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme],
              children: "Nominee details"
            }), nomineeData.length < 3 && (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
              activeOpacity: _Theme.CONSTANTS.activeOpacity,
              disabled: apiLoading,
              onPress: function onPress() {
                return _addNewNominee();
              },
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.manropeBold, _Theme.Styles.colorPrimary],
                children: "+Add new"
              })
            })]
          }), (0, _jsxRuntime.jsxs)(_reactNative.ScrollView, {
            style: [_Theme.Styles.flexOne],
            keyboardShouldPersistTaps: 'always',
            bounces: false,
            showsVerticalScrollIndicator: false,
            overScrollMode: 'never',
            ref: scrollRef,
            onContentSizeChange: function onContentSizeChange() {
              if (nomineeErrors.length == 0) {
                scrollRef.current.scrollToEnd();
              }
            },
            children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.paddingBottom16],
              children: nomineeData.map(function (item, index) {
                return (0, _jsxRuntime.jsx)(_nominee.default, {
                  index: index,
                  data: item,
                  error: nomineeErrors,
                  general_data: generalData,
                  country_data: countryData,
                  state_data: stateData,
                  isAllocationMismatched: allocationsMismatching,
                  isActive: nomineeActiveSections.includes(index),
                  handleNomineeActiveSections: _handleNomineeActiveSections,
                  dataCallback: _onHandleDataCallback,
                  onDeleteNominee: _handleDeleteNominee,
                  handleAllocationMismatch: function handleAllocationMismatch() {
                    return setAllocationsMismatching(false);
                  }
                }, index);
              })
            }), nomineeData == 0 && (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.alignItemsCenter, _Theme.Styles.paddingTop32],
              children: (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.center],
                children: (0, _jsxRuntime.jsx)(_ListEmptyComponent.ListEmptyComponent, {
                  image: _$$_REQUIRE(_dependencyMap[21]),
                  text: "No nominee details"
                })
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginBottom18]
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              children: (0, _jsxRuntime.jsx)(_radioGroup.default, {
                data: _Store.Store.getState().Reducer.GENERAL_DATA.nominee_visibility_status,
                label: 'Nominee visibility on account statement*',
                selectedId: statementSelectedId,
                error: statementSelectedError,
                onChange: _handleRadioButton
              })
            })]
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.paddingTop16, _Theme.Styles.backgroundColorWhite, _Theme.Styles.spaceBetween, _Theme.Styles.justifyFlexEnd],
            children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.flexTwo, _Theme.Styles.marginRight16],
              children: (0, _jsxRuntime.jsx)(_Button.LineButton, {
                label: 'Cancel',
                color: _Theme.COLORS.ERR_RED,
                onPress: _handleCancelButton
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.flexTwo],
              children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
                type: 2,
                label: "Save",
                loading: apiLoading,
                onPress: _handleSaveButton
              })
            })]
          })]
        })
      }), otpModalVisible == true && (0, _jsxRuntime.jsx)(_Modal.VerifyOtpModal, {
        show: otpModalVisible,
        apiLoader: modalLoader,
        type: 'Nominee',
        onClose: function onClose() {
          return _handleCloseOtpModal(false);
        },
        onSubmit: _updateNominee
      })]
    });
  }
