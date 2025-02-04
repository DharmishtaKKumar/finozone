  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = ManageNominee;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _toConsumableArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[3]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[4]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[5]);
  var _reactNativeSafeAreaView = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[6]));
  var _native = _$$_REQUIRE(_dependencyMap[7]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[8]));
  var _Theme = _$$_REQUIRE(_dependencyMap[9]);
  var _Button = _$$_REQUIRE(_dependencyMap[10]);
  var _ListEmptyComponent = _$$_REQUIRE(_dependencyMap[11]);
  var _converter = _$$_REQUIRE(_dependencyMap[12]);
  var _nominee = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[13]));
  var _Helper = _$$_REQUIRE(_dependencyMap[14]);
  var _Service = _$$_REQUIRE(_dependencyMap[15]);
  var _Toast = _$$_REQUIRE(_dependencyMap[16]);
  var _Modal = _$$_REQUIRE(_dependencyMap[17]);
  var _Store = _$$_REQUIRE(_dependencyMap[18]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[19]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  var EMPTY_NOMINEE = {
    allocation: null,
    dob: null,
    guardian_name: null,
    guardian_relationship_id: null,
    name: null,
    nominee_id: null,
    relation_id: null,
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
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      nomineeActiveSections = _useState10[0],
      setNomineeActiveSections = _useState10[1];
    var _useState11 = (0, _react.useState)(false),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      otpModalVisible = _useState12[0],
      setOtpModalVisible = _useState12[1];
    var _useState13 = (0, _react.useState)(30),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      timer = _useState14[0],
      setTimer = _useState14[1];
    var _useState15 = (0, _react.useState)(false),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      modalLoader = _useState16[0],
      setModalLoader = _useState16[1];
    var _useState17 = (0, _react.useState)([]),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 2),
      updateNominee = _useState18[0],
      setUpdateNominee = _useState18[1];
    (0, _react.useEffect)(function () {
      var data = props.route.params.data.map(function (item) {
        return Object.assign({}, item, {
          is_minor: item.guardian_name == null ? false : true
        });
      });
      setNomineeData(data);
    }, [props.route.params.data]);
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
    ;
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
          var pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}/;
          nominee_errors = {};
          if (local_nominees[i]['name'].length == 0) {
            nominee_errors = {
              'name': 'Name is required'
            };
          } else if (/^(?! )[A-Za-z\s]+$/.test(local_nominees[i]['name']) == false) {
            nominee_errors = {
              'name': 'Enter a valid name'
            };
          } else if (local_nominees[i]['relation_id'] == null) {
            nominee_errors = {
              'relation_id': 'Relation is required'
            };
          } else if (local_nominees[i]['allocation'].length == 0) {
            nominee_errors = {
              'allocation': 'Allocation is required'
            };
          } else if (/[^0-9]/g.test(local_nominees[i]['allocation'])) {
            nominee_errors = {
              'allocation': 'Allocation must be number'
            };
          } else if (local_nominees[i]['dob'] == null || local_nominees[i]['dob'].length == 0) {
            nominee_errors = {
              'dob': 'Date of birth is required'
            };
          } else if (local_nominees[i]['is_minor'] == true) {
            console.log('setNomineeErrors is minor::::');
            if (local_nominees[i]['guardian_name'].length == 0) {
              nominee_errors = {
                'guardian_name': 'Guardian name is required'
              };
            } else if (/^(?! )[A-Za-z\s]+$/.test(local_nominees[i]['guardian_name']) == false) {
              nominee_errors = {
                'guardian_name': 'Enter a valid guardian name'
              };
            } else if (local_nominees[i]['guardian_relationship_id'] == null) {
              nominee_errors = {
                'guardian_relationship_id': 'Relation is required'
              };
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
        if (non_zero_index == -1 && Number(allocation_percentage) == 100) {
          var actual_data = props.route.params.data;
          var compareData = function compareData(actual_data, updateNominee) {
            for (var _i = 0; _i < actual_data.length; _i++) {
              for (var key in actual_data[_i]) {
                if (String(actual_data[_i][key]) !== String(updateNominee[_i][key])) {
                  return false;
                }
              }
            }
            return true;
          };
          if (compareData(actual_data, updateNominee)) {
            navigation.goBack();
          } else {
            setOtpModalVisible(true);
          }
        }
        ;
      });
      return _handleSaveButton2.apply(this, arguments);
    }
    ;
    function _handleCancelButton() {
      navigation.goBack();
    }
    ;
    var _handleCloseOtpModal = function _handleCloseOtpModal(status) {
      setOtpModalVisible(status);
    };
    function _updateNominee(_x) {
      return _updateNominee2.apply(this, arguments);
    }
    function _updateNominee2() {
      _updateNominee2 = (0, _asyncToGenerator2.default)(function* (otp) {
        setModalLoader(true);
        var api = 'profile/upsert-nominee';
        var get = false;
        var params = {
          is_nominee_available: nomineeData.length > 0,
          otp: otp,
          nominee: []
        };
        var nominees = nomineeRef.current.map(function (item) {
          return {
            name: item.name,
            nominee_id: item.nominee_id,
            relation_id: item.relation_id,
            dob: item.dob,
            allocation: Number(item.allocation),
            guardian_name: item.guardian_name ? item.guardian_name : null,
            guardian_relationship_id: item.guardian_relationship_id ? item.guardian_relationship_id : null,
            guardian_pan: item.guardian_pan ? item.guardian_pan : null
          };
        });
        params.nominee = nominees;
        try {
          setApiLoading(true);
          var response = yield (0, _Service.Service)(get, api, params);
          console.log('response updatenominee....', JSON.stringify(response), params);
          if (response.status_code == 200) {
            navigation.navigate('settings');
            _reactNativeToastMessage.default.show({
              type: 'success',
              text1: response.message
            });
            setModalLoader(false);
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
    ;
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaView.default, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.justifyFlexEnd, {
        backgroundColor: 'transparent'
      }],
      forceInset: _Theme.CONSTANTS.forceInset,
      children: [(0, _jsxRuntime.jsx)(FocusAwareStatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.MODAL
      }), (0, _jsxRuntime.jsx)(_reactNative.KeyboardAvoidingView, {
        behavior: null,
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
                  image: _$$_REQUIRE(_dependencyMap[20]),
                  text: "No nominee details"
                })
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginBottom18]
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
      }), (0, _jsxRuntime.jsx)(_Toast.ToastView, {})]
    });
  }
