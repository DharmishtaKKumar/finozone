  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Settings;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _native = _$$_REQUIRE(_dependencyMap[5]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[6]));
  var _Theme = _$$_REQUIRE(_dependencyMap[7]);
  var _Header = _$$_REQUIRE(_dependencyMap[8]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[9]);
  var _Button = _$$_REQUIRE(_dependencyMap[10]);
  var _Card = _$$_REQUIRE(_dependencyMap[11]);
  var _Helper = _$$_REQUIRE(_dependencyMap[12]);
  var _Store = _$$_REQUIRE(_dependencyMap[13]);
  var _Service = _$$_REQUIRE(_dependencyMap[14]);
  var _Toast = _$$_REQUIRE(_dependencyMap[15]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[16]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  "";
  function Settings() {
    var currentPinRef = (0, _react.useRef)();
    var newPinRef = (0, _react.useRef)();
    var repeatPinRef = (0, _react.useRef)();
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(true),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      screenLoading = _useState2[0],
      setScreenLoading = _useState2[1];
    var _useState3 = (0, _react.useState)(false),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      apiLoading = _useState4[0],
      setApiLoading = _useState4[1];
    var _useState5 = (0, _react.useState)(''),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      currentPin = _useState6[0],
      setCurrentPin = _useState6[1];
    var _useState7 = (0, _react.useState)(''),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      currentPinError = _useState8[0],
      setCurrentPinError = _useState8[1];
    var _useState9 = (0, _react.useState)(''),
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      newPin = _useState10[0],
      setNewPin = _useState10[1];
    var _useState11 = (0, _react.useState)(''),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      newPinError = _useState12[0],
      setNewPinError = _useState12[1];
    var _useState13 = (0, _react.useState)(''),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      repeatPin = _useState14[0],
      setRepeatPin = _useState14[1];
    var _useState15 = (0, _react.useState)(''),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      repeatPinError = _useState16[0],
      setRepeatPinError = _useState16[1];
    var _useState17 = (0, _react.useState)(_Store.Store.getState().Reducer.USER_DATA),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 2),
      userData = _useState18[0],
      setUserData = _useState18[1];
    console.log('setUserData:::', userData);
    (0, _react.useEffect)(function () {
      setCurrentPinError('');
    }, [currentPin]);
    (0, _react.useEffect)(function () {
      setNewPinError('');
    }, [newPin]);
    (0, _react.useEffect)(function () {
      setRepeatPinError('');
    }, [repeatPin]);
    (0, _react.useEffect)(function () {
      var unSubscribe = navigation.addListener('focus', function () {
        _getUserData();
      });
      return unSubscribe;
    }, [navigation]);
    var _getUserData = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        setScreenLoading(true);
        yield (0, _Helper._getGeneralData)();
        yield (0, _Helper._getProfile)();
        var user_data = _Store.Store.getState().Reducer.USER_DATA;
        setUserData(user_data);
        setScreenLoading(false);
      });
      return function _getUserData() {
        return _ref.apply(this, arguments);
      };
    }();
    function _handleEditNominee() {
      navigation.navigate('managenominee', {
        data: userData.nominee
      });
    }
    ;
    function _handlePrimaryButton() {
      var valid = _validate();
      if (valid) {
        _updatePin();
      }
    }
    ;
    function _clearPin() {
      setCurrentPin('');
      setNewPin('');
      setRepeatPin('');
    }
    var _validate = function _validate() {
      if (currentPin.length == 0) {
        setCurrentPinError('Enter current PIN');
        currentPinRef.current.focus();
        return false;
      }
      if (currentPin.length != 4) {
        setCurrentPinError('Invalid current PIN');
        currentPinRef.current.focus();
        return false;
      }
      if (newPin.length == 0) {
        setNewPinError('Enter new PIN');
        newPinRef.current.focus();
        return false;
      }
      if (/^[0-9]+$/.test(newPin) == false) {
        setNewPinError('PIN must be of numbers');
        newPinRef.current.focus();
        return false;
      }
      if (newPin.length != 4) {
        setNewPinError('Invalid new PIN');
        newPinRef.current.focus();
        return false;
      }
      if (newPin != repeatPin) {
        setRepeatPinError('New PIN and repeat new PIN should be same');
        repeatPinRef.current.focus();
        return false;
      }
      return true;
    };
    function _updatePin() {
      return _updatePin2.apply(this, arguments);
    }
    function _updatePin2() {
      _updatePin2 = (0, _asyncToGenerator2.default)(function* () {
        var get = false;
        var api = 'profile/update-pin';
        var params = {
          current_pin: currentPin,
          new_pin: newPin
        };
        try {
          setApiLoading(true);
          var response = yield (0, _Service.Service)(get, api, params);
          console.log('response //', response);
          if (response.status_code == 200) {
            navigation.navigate('home');
            _reactNativeToastMessage.default.show({
              type: 'success',
              text1: 'PIN updated successfully'
            });
            _clearPin();
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
          }
          setApiLoading(false);
        } catch (err) {
          setApiLoading(false);
        }
      });
      return _updatePin2.apply(this, arguments);
    }
    ;
    return (0, _jsxRuntime.jsxs)(_reactNative.SafeAreaView, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
      children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.paddingHorizontal16],
        children: (0, _jsxRuntime.jsx)(_Header.CustomNavBar, {
          navigationEnabled: true,
          title: 'Account setting'
        })
      }), (0, _jsxRuntime.jsx)(_reactNative.KeyboardAvoidingView, {
        behavior: _reactNative.Platform.OS === 'ios' ? 'padding' : null,
        enabled: true,
        style: [_Theme.Styles.flexOne],
        children: screenLoading == true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.flexOne, _Theme.Styles.center],
          children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
            size: 'small',
            color: _Theme.COLORS.PRIMARY_COLOR
          })
        }) : (0, _jsxRuntime.jsxs)(_reactNative.ScrollView, {
          showsVerticalScrollIndicator: false,
          keyboardShouldPersistTaps: 'always',
          bounces: false,
          contentContainerStyle: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingBottom16],
          overScrollMode: 'never',
          children: [userData.signup_progress_status == 'LOGGED_IN' || userData.signup_progress_status == 'OTP_REQUESTED' || userData.signup_progress_status == 'PERSONAL_DETAIL_ADDED' ? null : (0, _jsxRuntime.jsx)(_reactNative.View, {
            children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.paddingVertical16, _Theme.Styles.paddingHorizontal16, _Theme.Styles.borderRadius16, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorGreyishWhite, _Theme.Styles.boxShadow],
              children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.row, _Theme.Styles.spaceBetween],
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.fontSize18, _Theme.Styles.manropeSemiBold, _Theme.Styles.lineHeight24, _Theme.Styles.colorBlackTheme],
                  children: "Bank details"
                })
              }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.marginBottom20, _Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.paddingVertical16],
                children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
                  style: [_Theme.Styles.flexTwo],
                  children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                    style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorSecondaryGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                    children: "Bank name"
                  }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                    style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                    children: userData.bank.bank_name
                  })]
                }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
                  style: [_Theme.Styles.flexTwo],
                  children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                    style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorSecondaryGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                    children: "Account number"
                  }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
                    style: [_Theme.Styles.row],
                    children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                      style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                      children: "xxxxxxxxxx" + String(userData.bank.account_number).slice(-4)
                    }), (0, _jsxRuntime.jsx)(Icon, {
                      name: "done-circle",
                      size: _Theme.CONSTANTS.Width20,
                      color: _Theme.COLORS.SUCCESS_GREEN
                    })]
                  })]
                })]
              }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.backgroundColorGreyWhite, _Theme.Styles.paddingTop12, _Theme.Styles.paddingBottom12, _Theme.Styles.paddingHorizontal16, _Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.borderRadius8],
                children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeRegular, _Theme.Styles.lineHeight20, _Theme.Styles.colorGunSmokeGrey],
                  children: "Autopay ID"
                }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeSemiBold, _Theme.Styles.lineHeight20, _Theme.Styles.colorBlackTheme],
                  children: userData.bank.autopay_id
                })]
              })]
            })
          }), (userData.signup_progress_status == 'INVESTED' || userData.signup_progress_status == 'VERIFIED') && (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.paddingTop16],
            children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.paddingVertical16, _Theme.Styles.backgroundColorGreyWhite, _Theme.Styles.paddingHorizontal16, _Theme.Styles.borderRadius16],
              children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.row, _Theme.Styles.spaceBetween],
                children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.fontSize18, _Theme.Styles.manropeSemiBold, _Theme.Styles.lineHeight24, _Theme.Styles.colorBlackTheme],
                  children: "Nominee details"
                }), userData.signup_progress_status == 'INVESTED' || userData.signup_progress_status == 'ACCOUNT_CREATED' ? (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                  activeOpacity: _Theme.CONSTANTS.activeOpacity,
                  onPress: function onPress() {
                    return _handleEditNominee();
                  },
                  children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                    style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.manropeBold, _Theme.Styles.colorPrimary],
                    children: "+Add/Edit"
                  })
                }) : null]
              }), (0, _jsxRuntime.jsx)(_reactNative.FlatList, {
                bounces: false,
                overScrollMode: 'never',
                keyboardShouldPersistTaps: "always",
                showsVerticalScrollIndicator: false,
                keyExtractor: function keyExtractor(item, i) {
                  return "key-" + i;
                },
                data: userData.nominee,
                renderItem: function renderItem(_ref2) {
                  var item = _ref2.item,
                    index = _ref2.index;
                  return (0, _jsxRuntime.jsx)(_Card.NomineeViewCard, {
                    data: item
                  });
                }
              })]
            })
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.padding16, _Theme.Styles.marginTop16, _Theme.Styles.backgroundColorGreyWhite, _Theme.Styles.borderRadius16],
            children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.paddingBottom16],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize18, _Theme.Styles.manropeSemiBold, _Theme.Styles.lineHeight24, _Theme.Styles.colorBlackTheme],
                children: "Change PIN"
              })
            }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
              label: "Current PIN",
              value: currentPin,
              error: currentPinError,
              inputRef: currentPinRef,
              keyboardType: 'number-pad',
              placeHolder: "Current PIN",
              isMandatory: true,
              maxLength: 4,
              returnKeyType: _reactNative.Platform.OS == 'android' ? 'next' : 'done',
              onSubmitEditing: function onSubmitEditing() {
                return newPinRef.current.focus();
              },
              onChangeText: function onChangeText(val) {
                setCurrentPinError('');
                setCurrentPin(val);
              }
            }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
              label: "New PIN",
              value: newPin,
              error: newPinError,
              inputRef: newPinRef,
              keyboardType: 'number-pad',
              placeHolder: "New PIN",
              returnKeyType: _reactNative.Platform.OS == 'android' ? 'next' : 'done',
              maxLength: 4,
              isMandatory: true,
              onSubmitEditing: function onSubmitEditing() {
                return repeatPinRef.current.focus();
              },
              onChangeText: function onChangeText(val) {
                setNewPinError('');
                setNewPin(val);
              }
            }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
              label: "Repeat New PIN",
              value: repeatPin,
              error: repeatPinError,
              inputRef: repeatPinRef,
              keyboardType: 'number-pad',
              placeHolder: "Repeat new PIN",
              returnKeyType: 'done',
              maxLength: 4,
              isMandatory: true,
              onSubmitEditing: function onSubmitEditing() {
                return repeatPinRef.current.blur();
              },
              onChangeText: function onChangeText(val) {
                setRepeatPinError('');
                setRepeatPin(val);
              }
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.alignItemsFlexEnd],
              children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
                label: '    Update PIN     ',
                loading: apiLoading,
                onPress: _handlePrimaryButton
              })
            })]
          })]
        })
      }), (0, _jsxRuntime.jsx)(_Toast.ToastView, {})]
    });
  }
