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
  var _reactNativeSafeAreaView = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[7]));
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
  var _Toast = _$$_REQUIRE(_dependencyMap[18]);
  var _Modal = _$$_REQUIRE(_dependencyMap[19]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[20]);
  var _excluded = ["relation_id", "dob", "guardian_name", "guardian_relationship_id", "guardian_pan"];
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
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
    pan_number: null,
    name: null,
    nominee_id: null,
    relation_id: null,
    is_valid: null
  }];
  function NomineeDetailKyc() {
    var nomineeRef = (0, _react.useRef)([]);
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(false),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      apiLoading = _useState2[0],
      setApiLoading = _useState2[1];
    var _useState3 = (0, _react.useState)(null),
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
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      optInIdError = _useState10[0],
      setOptInIdError = _useState10[1];
    var _useState11 = (0, _react.useState)(EMPTY_NOMINEE),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      nomineeData = _useState12[0],
      setNomineeData = _useState12[1];
    var _useState13 = (0, _react.useState)(false),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      allocationsMismatching = _useState14[0],
      setAllocationsMismatching = _useState14[1];
    var _useState15 = (0, _react.useState)([]),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      nomineeErrors = _useState16[0],
      setNomineeErrors = _useState16[1];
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
    var _updateDetails = function _updateDetails() {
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
      setIsKycCompleted(data.is_kyc_compliant);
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
      console.log('local_nominees :::', local_nominees);
      setNomineeErrors([]);
      var nominee_validation = [];
      var nominee_errors = {};
      for (var i = 0; i < local_nominees.length; i++) {
        var pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}/;
        nominee_errors = {};
        if (local_nominees[i]['name'].length == 0) {
          nominee_errors = {
            'name': 'Name is required'
          };
        } else if (/^[a-zA-Z ]+$/.test(local_nominees[i]['name']) == false) {
          nominee_errors = {
            'name': 'Enter a valid name'
          };
        } else if (local_nominees[i]['relationId'] == null) {
          nominee_errors = {
            'relationId': 'Relation is required'
          };
          _reactNative.Keyboard.dismiss();
        } else if (local_nominees[i]['allocation'].length == 0) {
          nominee_errors = {
            'allocation': 'Allocation is required'
          };
        } else if (/[^0-9]/g.test(local_nominees[i]['allocation'])) {
          nominee_errors = {
            'allocation': 'Allocation must be number'
          };
        } else if (local_nominees[i]['dateofbirth'] == null || local_nominees[i]['dateofbirth'].length == 0) {
          nominee_errors = {
            'dateofbirth': 'Date of birth is required'
          };
          _reactNative.Keyboard.dismiss();
        } else if (local_nominees[i]['isMinor'] == true) {
          if (local_nominees[i]['guardianName'].length == 0) {
            nominee_errors = {
              'guardianName': 'Guardian name is required'
            };
          } else if (/^[a-zA-Z ]+$/.test(local_nominees[i]['guardianName']) == false) {
            nominee_errors = {
              'guardianName': 'Enter a valid guardian name'
            };
          } else if (local_nominees[i]['guardianRelationId'] == null) {
            nominee_errors = {
              'guardianRelationId': 'Relation is required'
            };
            _reactNative.Keyboard.dismiss();
          } else if (local_nominees[i]['panNumber'] == null) {
            nominee_errors = {
              'panNumber': 'Please enter a valid PAN details'
            };
          } else if (local_nominees[i]['panNumber'].length != 10) {
            nominee_errors = {
              'panNumber': 'Please enter a valid PAN details'
            };
          } else if (!pan_regex.test(local_nominees[i]['panNumber'])) {
            nominee_errors = {
              'panNumber': 'Given PAN number is invalid'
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
    var _proceedToApi = function () {
      var _ref3 = (0, _asyncToGenerator2.default)(function* () {
        var api = 'kyc/save-nominee';
        var isGet = false;
        var params = {
          skip_nominee: optInId == 2 ? true : false,
          nominee: []
        };
        if (optInId == 1) {
          var nominees = nomineeRef.current.map(function (item) {
            return {
              name: item.name,
              relation_id: item.relationId,
              dob: item.dateofbirth,
              allocation: Number(item.allocation),
              guardian_name: item.guardianName ? item.guardianName : null,
              guardian_relationship_id: item.guardianRelationId ? item.guardianRelationId : null,
              guardian_pan: item.panNumber ? item.panNumber : null
            };
          });
          params.nominee = nominees;
        }
        try {
          _reactNative.Keyboard.dismiss();
          setApiLoading(true);
          var response = yield (0, _Service.Service)(isGet, api, params);
          console.log(api, 'response', JSON.stringify(response), params);
          if (response.status_code == 200) {
            yield (0, _Helper._getSignupProgress)();
            navigation.navigate('documents');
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
        return _ref3.apply(this, arguments);
      };
    }();
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaView.default, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
      forceInset: _Theme.CONSTANTS.forceInset,
      children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.WHITE
      }), (0, _jsxRuntime.jsxs)(_reactNative.KeyboardAvoidingView, {
        behavior: _reactNative.Platform.OS === 'ios' ? 'padding' : null,
        enabled: true,
        style: [_Theme.Styles.flexGrowOne],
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
          contentContainerStyle: [_Theme.Styles.paddingHorizontal16],
          overScrollMode: 'never',
          children: [(0, _jsxRuntime.jsx)(_Card.KYCStepsCard, {
            step: 4,
            isKycCompleted: false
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
                dataCallback: _onHandleDataCallback,
                onDelete: _handleNomineeDelete,
                error: nomineeErrors,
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
      }), (0, _jsxRuntime.jsx)(_Toast.ToastView, {})]
    });
  }
