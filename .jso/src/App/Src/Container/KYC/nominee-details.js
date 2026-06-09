  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = NomineeDetailKyc;
  var _toConsumableArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _objectWithoutProperties2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[3]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[4]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[5]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[6]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[7]);
  var _native = _$$_REQUIRE(_dependencyMap[8]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[9]));
  var _Theme = _$$_REQUIRE(_dependencyMap[10]);
  var _Button = _$$_REQUIRE(_dependencyMap[11]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[12]);
  var _Header = _$$_REQUIRE(_dependencyMap[13]);
  var _Card = _$$_REQUIRE(_dependencyMap[14]);
  var _Store = _$$_REQUIRE(_dependencyMap[15]);
  var _Service = _$$_REQUIRE(_dependencyMap[16]);
  var _Helper = _$$_REQUIRE(_dependencyMap[17]);
  var _Modal = _$$_REQUIRE(_dependencyMap[18]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[19]);
  var _excluded = ["relation_id", "dob", "guardian_name", "guardian_relationship_id", "guardian_pan"],
    _excluded2 = ["name"];
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  var YES_NO_DATA = [{
    id: 1,
    display_name: 'Yes'
  }, {
    id: 2,
    display_name: 'No'
  }];
  var EMPTY_NOMINEE = [{
    allocation: null,
    dob: null,
    guardian_name: null,
    guardian_relationship_id: null,
    is_valid: null,
    guardian_document_id: null,
    guardian_document_name: null,
    name: null,
    nominee_id: null,
    relation_id: null,
    document_id: null,
    document_name: null,
    is_minor: false,
    is_valid: null,
    guardian_address: {
      guardian_country_id: null,
      guardian_addressline1: null,
      guardian_state_id: null,
      guardian_state_name: null,
      guardian_city_id: null,
      guardian_city_name: null,
      guardian_pincode: null
    },
    nominee_address: {
      country_id: null,
      address_line1: null,
      state_id: null,
      state_name: null,
      city_id: null,
      city_name: null,
      nominee_pincode: null
    },
    contact_detail: {
      phone_number: null,
      country_code: null,
      email_id: null
    },
    guardian_contact_detail: {
      guardian_phone: null,
      country_code: null,
      guardian_email_id: null
    }
  }];
  function NomineeDetailKyc() {
    var nomineeRef = (0, _react.useRef)([]);
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(false),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      apiLoading = _useState2[0],
      setApiLoading = _useState2[1];
    var _useState3 = (0, _react.useState)(false),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      isKycCompleted = _useState4[0],
      setIsKycCompleted = _useState4[1];
    var _useState5 = (0, _react.useState)(false),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      kycModalVisible = _useState6[0],
      setKycModalVisible = _useState6[1];
    var _useState7 = (0, _react.useState)(YES_NO_DATA[0].id),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      optInId = _useState8[0],
      setOptInId = _useState8[1];
    var _useState9 = (0, _react.useState)(''),
      _useState0 = (0, _slicedToArray2.default)(_useState9, 2),
      optInIdError = _useState0[0],
      setOptInIdError = _useState0[1];
    var _useState1 = (0, _react.useState)(EMPTY_NOMINEE),
      _useState10 = (0, _slicedToArray2.default)(_useState1, 2),
      nomineeData = _useState10[0],
      setNomineeData = _useState10[1];
    var _useState11 = (0, _react.useState)(false),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      allocationsMismatching = _useState12[0],
      setAllocationsMismatching = _useState12[1];
    var _useState13 = (0, _react.useState)(YES_NO_DATA[0].id),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      statementSelectedId = _useState14[0],
      setStatementSelectedId = _useState14[1];
    var _useState15 = (0, _react.useState)(''),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      statementSelectedError = _useState16[0],
      setStatementSelectedError = _useState16[1];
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
    var _useState23 = (0, _react.useState)([]),
      _useState24 = (0, _slicedToArray2.default)(_useState23, 2),
      nomineeErrors = _useState24[0],
      setNomineeErrors = _useState24[1];
    (0, _react.useEffect)(function () {
      var subscribe = navigation.addListener('focus', (0, _asyncToGenerator2.default)(function* () {
        _updateDetails();
        yield (0, _Helper._getSignupProgress)();
      }));
      return subscribe;
    }, [navigation]);
    (0, _react.useEffect)(function () {
      setOptInIdError('');
    }, [optInId]);
    (0, _react.useEffect)(function () {
      _getCountries();
    }, []);
    var _updateDetails = function _updateDetails() {
      var _data$is_kyc_complian;
      var data = _Store.Store.getState().Reducer.SIGNUP_PROGRESS;
      if (data['status'] != 'PERSONAL_DETAIL_ADDED') {
        if (data.nominee.length != 0) {
          setOptInId(1);
          var nominees = data.nominee.map(function (_ref2) {
            var relationId = _ref2.relation_id,
              dateofbirth = _ref2.dob,
              guardianName = _ref2.guardian_name,
              guardianRelationId = _ref2.guardian_relationship_id,
              panNumber = _ref2.guardian_pan,
              rest = (0, _objectWithoutProperties2.default)(_ref2, _excluded);
            return Object.assign({
              relationId: relationId,
              dateofbirth: dateofbirth,
              guardianName: guardianName,
              guardianRelationId: guardianRelationId,
              panNumber: panNumber
            }, rest);
          });
          setNomineeData(nominees);
        } else {
          setOptInId(2);
        }
      }
      setIsKycCompleted((_data$is_kyc_complian = data == null ? undefined : data.is_kyc_compliant) != null ? _data$is_kyc_complian : false);
    };
    var _handleRadioButton = function _handleRadioButton(id) {
      setStatementSelectedId(id);
    };
    var _nomineeValidation = function _nomineeValidation() {
      if (optInId.length == 0) {
        setOptInIdError('Please select the nominee option');
        return false;
      }
      if (optInId == 1) {
        if (nomineeData.length == 0) {
          setOptInIdError('Please add nominees');
          return false;
        }
      }
      return true;
    };
    var _handleOptNomineeSelection = function _handleOptNomineeSelection(id) {
      setOptInId(id);
      if (id == 2) {
        var prev_data = (0, _toConsumableArray2.default)(nomineeData);
        setNomineeData(prev_data);
      }
    };
    var _addNominee = function _addNominee() {
      var prev_data = (0, _toConsumableArray2.default)(nomineeData);
      prev_data.push(EMPTY_NOMINEE);
      setNomineeData(prev_data);
      setOptInIdError('');
    };
    var _handleNomineeDelete = function _handleNomineeDelete(id) {
      var prev_data = (0, _toConsumableArray2.default)(nomineeData);
      var delete_index = prev_data.findIndex(function (item, index) {
        return index == id;
      });
      if (delete_index != -1) {
        prev_data.splice(delete_index, 1);
        setNomineeData((0, _toConsumableArray2.default)(prev_data));
        nomineeRef.current = (0, _toConsumableArray2.default)(prev_data);
      }
    };
    var _onHandleDataCallback = function _onHandleDataCallback(data, index) {
      var temp_data = nomineeRef.current;
      temp_data[index] = data;
      nomineeRef.current = (0, _toConsumableArray2.default)(temp_data);
    };
    var _handlePrimaryButton = function _handlePrimaryButton() {
      var is_nominee_valid = _nomineeValidation();
      if (is_nominee_valid == false) {
        return;
      }
      if (optInId == 2) {
        _proceedToApi();
        return;
      }
      var local_nominees = (0, _toConsumableArray2.default)(nomineeRef.current);
      setNomineeErrors([]);
      var nominee_validation = [];
      var nominee_errors = {};
      for (var i = 0; i < local_nominees.length; i++) {
        var pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}/;
        var phone_regex = /^[6-9]\d{9}$/gi;
        var email_regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/;
        var pincode_regex = /^[1-9][0-9]{5}$/;
        nominee_errors = {};
        if (local_nominees[i]['name'].length == 0) {
          nominee_errors = {
            name: 'Name is required'
          };
        } else if (/^[a-zA-Z ]+$/.test(local_nominees[i]['name']) == false) {
          nominee_errors = {
            name: 'Enter a valid name'
          };
        } else if (local_nominees[i]['relationId'] == null) {
          nominee_errors = {
            relationId: 'Relation is required'
          };
          _reactNative.Keyboard.dismiss();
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
          _reactNative.Keyboard.dismiss();
        } else if (local_nominees[i]['isMinor'] == true) {
          if (local_nominees[i]['guardianname'].length == 0) {
            nominee_errors = {
              guardianname: 'Guardian name is required'
            };
          } else if (/^[a-zA-Z ]+$/.test(local_nominees[i]['guardianname']) == false) {
            nominee_errors = {
              guardianname: 'Enter a valid guardian name'
            };
          } else if (local_nominees[i]['guardianrelationid'] == null) {
            nominee_errors = {
              guardianrelationid: 'Relation is required'
            };
            _reactNative.Keyboard.dismiss();
          } else if (local_nominees[i]['guardiandocumentid'] == null) {
            nominee_errors = {
              guardiandocumentid: 'Document is required'
            };
            _reactNative.Keyboard.dismiss();
          } else if (local_nominees[i]['guardiandocumentname'].length == 0) {
            nominee_errors = {
              guardiandocumentname: 'Please enter a document number'
            };
            local_nominees[i].guardiandocumentid;
          } else if (local_nominees[i].guardiandocumentid == 97 && local_nominees[i]['guardiandocumentname'].length != 4) {
            nominee_errors = {
              guardiandocumentname: 'Please enter last 4 digit number'
            };
          } else if (local_nominees[i].guardian_contact_detail.guardianphone == null) {
            nominee_errors = {
              guardianphone: 'Please enter your phone number'
            };
          } else if (local_nominees[i].guardian_contact_detail.guardianphone.length != 10) {
            nominee_errors = {
              guardianphone: 'Please enter a valid phone number'
            };
          } else if (!phone_regex.test(local_nominees[i].guardian_contact_detail.guardianphone)) {
            nominee_errors = {
              guardianphone: 'Given phone number is invalid'
            };
          } else if (local_nominees[i].guardian_contact_detail.guardianemailid == null) {
            nominee_errors = {
              guardianemailid: 'Please enter your Email Id'
            };
          } else if (!email_regex.test(local_nominees[i].guardian_contact_detail.guardianemailid)) {
            nominee_errors = {
              guardianemailid: 'Please enter a valid email id'
            };
          } else if (local_nominees[i].guardian_address.guardiancountryid == null) {
            nominee_errors = {
              guardiancountryid: 'Country is required'
            };
            _reactNative.Keyboard.dismiss();
          } else if (local_nominees[i].guardian_address.guardianaddressline.length == 0) {
            nominee_errors = {
              guardianaddressline: 'Please enter the address'
            };
          } else if ((local_nominees[i].guardian_address.guardianstateid == null || local_nominees[i].guardian_address.graudianstatename.length == 0) && local_nominees[i].guardian_address.guardiancountryid == 12) {
            nominee_errors = {
              guardianstateid: 'State is required'
            };
            _reactNative.Keyboard.dismiss();
          } else if ((local_nominees[i].guardian_address.graudianstatename == null || local_nominees[i].guardian_address.graudianstatename.length == 0) && local_nominees[i].guardian_address.guardiancountryid != 12) {
            nominee_errors = {
              graudianstatename: 'State is required'
            };
            _reactNative.Keyboard.dismiss();
          } else if ((local_nominees[i].guardian_address.guardiancityid == null || local_nominees[i].guardian_address.guardiancityid.length == 0) && local_nominees[i].guardian_address.guardiancountryid == 12) {
            nominee_errors = {
              guardiancityid: 'City is required'
            };
            _reactNative.Keyboard.dismiss();
          } else if ((local_nominees[i].guardian_address.guardiancityname.length == 0 || local_nominees[i].guardian_address.guardiancityname == null) && local_nominees[i].guardian_address.guardiancountryid != 12) {
            nominee_errors = {
              guardiancityname: 'City is required'
            };
            _reactNative.Keyboard.dismiss();
          } else if (local_nominees[i].guardian_address.guardianpincode.length == 0) {
            nominee_errors = {
              guardianpincode: 'Please enter your pincode'
            };
          } else if (!pincode_regex.test(local_nominees[i].guardian_address.guardianpincode) && local_nominees[i].guardian_address.guardiancountryid == 12) {
            nominee_errors = {
              guardianpincode: 'Please enter a valid pincode'
            };
          }
        } else {
          var _local_nominees$i, _local_nominees$i2, _local_nominees$i3, _local_nominees$i4, _local_nominees$i5;
          if (local_nominees[i]['documentid'] == null) {
            nominee_errors = {
              documentid: 'Document is required'
            };
            _reactNative.Keyboard.dismiss();
          } else if (local_nominees[i]['documentname'].length == 0) {
            nominee_errors = {
              documentname: 'Please enter a document number'
            };
          } else if (local_nominees[i].documentid == 97 && local_nominees[i]['documentname'].length != 4) {
            nominee_errors = {
              documentname: 'Please enter last 4 digit number'
            };
          } else if (((_local_nominees$i = local_nominees[i]) == null ? undefined : _local_nominees$i.contact_detail.phonenumber.length) == 0) {
            nominee_errors = {
              phonenumber: 'Please enter your phone number'
            };
          } else if (((_local_nominees$i2 = local_nominees[i]) == null ? undefined : _local_nominees$i2.contact_detail.phonenumber.length) != 10) {
            nominee_errors = {
              phonenumber: 'Please enter a valid phone number'
            };
          } else if (!phone_regex.test((_local_nominees$i3 = local_nominees[i]) == null ? undefined : _local_nominees$i3.contact_detail.phonenumber)) {
            nominee_errors = {
              phonenumber: 'Given phone number is invalid'
            };
          } else if (((_local_nominees$i4 = local_nominees[i]) == null ? undefined : _local_nominees$i4.contact_detail.emailid.length) == 0) {
            nominee_errors = {
              emailid: 'Please enter your Email Id'
            };
          } else if (!email_regex.test((_local_nominees$i5 = local_nominees[i]) == null ? undefined : _local_nominees$i5.contact_detail.emailid)) {
            nominee_errors = {
              emailid: 'Please enter a valid email id'
            };
          } else if (local_nominees[i].nominee_address.countryid == null) {
            nominee_errors = {
              countryid: 'Country is required'
            };
            _reactNative.Keyboard.dismiss();
          } else if (local_nominees[i].nominee_address.addressline.length == 0) {
            nominee_errors = {
              addressline: 'Please enter the address'
            };
          } else if (local_nominees[i].nominee_address.countryid == 12 && local_nominees[i].nominee_address.stateid == null) {
            nominee_errors = {
              stateid: 'State is required'
            };
            _reactNative.Keyboard.dismiss();
          } else if (local_nominees[i].nominee_address.countryid != 12 && (local_nominees[i].nominee_address.statename == '' || local_nominees[i].nominee_address.statename.length == 0)) {
            nominee_errors = {
              statename: 'State is required'
            };
            _reactNative.Keyboard.dismiss();
          } else if (local_nominees[i].nominee_address.countryid == 12 && (local_nominees[i].nominee_address.cityid == null || local_nominees[i].nominee_address.cityid == '')) {
            nominee_errors = {
              cityid: 'City is required'
            };
            _reactNative.Keyboard.dismiss();
          } else if (local_nominees[i].nominee_address.countryid != 12 && (local_nominees[i].nominee_address.cityname == '' || local_nominees[i].nominee_address.cityname.length == 0)) {
            nominee_errors = {
              cityname: 'City is required'
            };
            _reactNative.Keyboard.dismiss();
          } else if (local_nominees[i].nominee_address.nomineepincode.length == 0) {
            nominee_errors = {
              nomineepincode: 'Please enter your pincode'
            };
          } else if (!pincode_regex.test(local_nominees[i].nominee_address.nomineepincode) && local_nominees[i].nominee_address.countryid == 12) {
            nominee_errors = {
              nomineepincode: 'Please enter a valid pincode'
            };
          }
        }
        nominee_validation.push(nominee_errors);
        setNomineeErrors(nominee_validation);
        if (Object.keys(nominee_errors).length > 0) {
          break;
        }
      }
      if (Object.keys(nominee_errors).length == 0) {
        var allocations = local_nominees.map(function (item) {
          return item.allocation;
        });
        var allocations_percentage;
        if (allocations.length > 0) {
          allocations_percentage = allocations.reduce(function (a, b) {
            return Number(a) + Number(b);
          });
          if (Number(allocations_percentage) != 100) {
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
      if (non_zero_index == -1 && Number(allocations_percentage) == 100) {
        _proceedToApi();
      }
    };
    var _handleSubmit = function _handleSubmit() {
      setKycModalVisible(false);
      navigation.popToTop();
      navigation.navigate('home');
    };
    var _getCountries = function () {
      var _ref3 = (0, _asyncToGenerator2.default)(function* () {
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
        return _ref3.apply(this, arguments);
      };
    }();
    var _getStates = function () {
      var _ref4 = (0, _asyncToGenerator2.default)(function* () {
        var api = 'general/states';
        var isGet = true;
        var params = null;
        try {
          var response = yield (0, _Service.Service)(isGet, api, params);
          if (response.status_code == 200) {
            var data = response.data;
            var states_data = data.map(function (_ref5) {
              var name = _ref5.name,
                rest = (0, _objectWithoutProperties2.default)(_ref5, _excluded2);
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
        return _ref4.apply(this, arguments);
      };
    }();
    var _proceedToApi = function () {
      var _ref6 = (0, _asyncToGenerator2.default)(function* () {
        var api = 'kyc/v2/save-nominee';
        var isGet = false;
        var params = {
          skip_nominee: optInId == 2 ? true : false,
          nominee_visibility_status: statementSelectedId,
          nominee: []
        };
        if (optInId == 1) {
          var nominees = nomineeRef.current.map(function (item) {
            var _item$contact_detail, _item$contact_detail$, _item$nominee_address, _item$guardian_contac, _item$guardian_contac2, _item$guardian_addres;
            return {
              name: item.name,
              relation_id: item.relationId,
              dob: item.dateofbirth,
              allocation: Number(item.allocation),
              identity_proof_type: item.documentid,
              identity_proof_number: item.documentname,
              guardian_pan: null,
              is_minor: item == null ? undefined : item.isMinor,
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
              guardian_name: item.guardianname || null,
              guardian_relationship_id: (item == null ? undefined : item.guardianrelationid) || null,
              guardian_id_proof_type: (item == null ? undefined : item.guardiandocumentid) || null,
              guardian_id_proof_number: (item == null ? undefined : item.guardiandocumentname) || null,
              guardian_contact_detail: (_item$guardian_contac = item.guardian_contact_detail) != null && (_item$guardian_contac2 = _item$guardian_contac.guardianphone) != null && _item$guardian_contac2.trim() ? {
                phone_number: item.guardian_contact_detail.guardianphone,
                country_code: '+91',
                email: item.guardian_contact_detail.guardianemailid
              } : null,
              guardian_address: (_item$guardian_addres = item.guardian_address) != null && _item$guardian_addres.guardiancountryid ? {
                country_id: item.guardian_address.guardiancountryid || null,
                address_line1: item.guardian_address.guardianaddressline || null,
                state_id: item.guardian_address.guardianstateid || null,
                state_name: item.guardian_address.graudianstatename || null,
                city_id: item.guardian_address.guardiancityid || null,
                city: item.guardian_address.guardiancityname || null,
                pincode: item.guardian_address.guardianpincode || null
              } : null
            };
          });
          params.nominee = nominees;
        }
        try {
          _reactNative.Keyboard.dismiss();
          setApiLoading(true);
          var response = yield (0, _Service.Service)(isGet, api, params);
          if (response.status_code == 200) {
            yield (0, _Helper._getSignupProgress)();
            if (isKycCompleted) {
              setKycModalVisible(true);
            } else {
              navigation.navigate('documents');
            }
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
          }
          setApiLoading(false);
        } catch (error) {
          setApiLoading(false);
        }
      });
      return function _proceedToApi() {
        return _ref6.apply(this, arguments);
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
        keyboardVerticalOffset: _reactNative.Platform.OS === 'ios' ? 20 : 20,
        enabled: true,
        style: [_Theme.Styles.flexOne],
        children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.paddingHorizontal16],
          children: (0, _jsxRuntime.jsx)(_Header.CustomNavBar, {
            navigationEnabled: true,
            title: 'Account setup',
            rightIcon: null
          })
        }), (0, _jsxRuntime.jsxs)(_reactNative.ScrollView, {
          style: [_Theme.Styles.flexOne],
          keyboardShouldPersistTaps: 'always',
          bounces: false,
          showsVerticalScrollIndicator: false,
          contentContainerStyle: [_Theme.Styles.flexGrowOne, _Theme.Styles.paddingHorizontal16],
          overScrollMode: 'never',
          children: [(0, _jsxRuntime.jsx)(_Card.KYCStepsCard, {
            step: 4,
            isKycCompleted: isKycCompleted
          }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24],
            children: "Nominee details"
          }), (0, _jsxRuntime.jsx)(_FormElement.RadioGroup, {
            data: YES_NO_DATA,
            isMandatory: true,
            label: 'Do you want to opt-in nominee?',
            selectedId: optInId,
            error: optInIdError,
            onChange: _handleOptNomineeSelection
          }), optInId == 1 && nomineeData.map(function (item, index) {
            return (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginBottom24],
              children: (0, _jsxRuntime.jsx)(_Card.NomineeDetailCard, {
                data: item,
                index: index,
                general_data: generalData,
                dataCallback: _onHandleDataCallback,
                onDelete: _handleNomineeDelete,
                error: nomineeErrors,
                country_data: countryData,
                state_data: stateData,
                isAllocationMismatched: allocationsMismatching,
                handleAllocationMismatch: function handleAllocationMismatch() {
                  return setAllocationsMismatching(false);
                }
              })
            }, index);
          }), nomineeData.length < 3 && optInId == 1 && (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
            activeOpacity: _Theme.CONSTANTS.activeOpacity,
            disabled: nomineeData.length == 3,
            onPress: function onPress() {
              return _addNominee();
            },
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeBold, _Theme.Styles.colorPrimary, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.textAlignCenter],
              children: "+Add another nominee"
            })
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            children: (0, _jsxRuntime.jsx)(_FormElement.RadioGroup, {
              data: YES_NO_DATA,
              label: 'Nominee visibility on account statement*',
              selectedId: statementSelectedId,
              error: statementSelectedError,
              onChange: _handleRadioButton
            })
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.marginBottom16]
          })]
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.padding16],
          children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
            label: 'Continue',
            type: 2,
            loading: apiLoading,
            onPress: _handlePrimaryButton
          })
        })]
      }), kycModalVisible == true && (0, _jsxRuntime.jsx)(_Modal.KYCStatusModal, {
        show: kycModalVisible,
        type: 2,
        onClose: _handleSubmit,
        onSubmit: _handleSubmit
      })]
    });
  }
