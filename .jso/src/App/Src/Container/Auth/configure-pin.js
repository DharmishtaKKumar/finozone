  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = ConfigurePin;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaView = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _native = _$$_REQUIRE(_dependencyMap[6]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[7]));
  var _Theme = _$$_REQUIRE(_dependencyMap[8]);
  var _Banner = _$$_REQUIRE(_dependencyMap[9]);
  var _Button = _$$_REQUIRE(_dependencyMap[10]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[11]);
  var _Service = _$$_REQUIRE(_dependencyMap[12]);
  var _Toast = _$$_REQUIRE(_dependencyMap[13]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[14]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function ConfigurePin(props) {
    var navigation = (0, _native.useNavigation)();
    var pinInputRef = (0, _react.useRef)();
    var confirmPinInputRef = (0, _react.useRef)();
    var _useState = (0, _react.useState)(''),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      newPin = _useState2[0],
      setNewPin = _useState2[1];
    var _useState3 = (0, _react.useState)(''),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      confirmPin = _useState4[0],
      setConfirmPin = _useState4[1];
    var _useState5 = (0, _react.useState)(''),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      newPinError = _useState6[0],
      setNewPinError = _useState6[1];
    var _useState7 = (0, _react.useState)(''),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      confirmPinError = _useState8[0],
      setConfirmPinError = _useState8[1];
    var _useState9 = (0, _react.useState)(false),
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      apiLoading = _useState10[0],
      setApiLoading = _useState10[1];
    var _useState11 = (0, _react.useState)(props.route.params.token),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      userToken = _useState12[0],
      setUserToken = _useState12[1];
    (0, _react.useEffect)(function () {
      setNewPinError('');
    }, [newPin]);
    (0, _react.useEffect)(function () {
      setConfirmPinError('');
    }, [confirmPin]);
    var _handleNewPin = function _handleNewPin(status, pin) {
      setNewPin(pin);
      if (status) {
        confirmPinInputRef.current.focus();
      }
    };
    var _handleConfirmPin = function _handleConfirmPin(status, pin) {
      setConfirmPin(pin);
      if (status) {
        confirmPinInputRef.current.blur();
      }
    };
    var _validatePins = function _validatePins() {
      if (newPin.length != 4) {
        setNewPinError('Invalid PIN');
        return false;
      } else if (confirmPin.length != 4) {
        setConfirmPinError('Invalid PIN');
        return false;
      } else if (newPin != confirmPin) {
        setConfirmPinError('PIN does not match');
        return false;
      }
      return true;
    };
    function _handlePrimaryButton() {
      return _handlePrimaryButton2.apply(this, arguments);
    }
    function _handlePrimaryButton2() {
      _handlePrimaryButton2 = (0, _asyncToGenerator2.default)(function* () {
        var valid = _validatePins();
        if (valid) {
          setApiLoading(true);
          var get = false;
          var api = 'auth/set-pin';
          var authToken = userToken;
          var params = {
            pin: newPin
          };
          try {
            var response = yield (0, _Service.Service)(get, api, params, authToken);
            console.log(api, response);
            if (response.status_code == 200) {
              try {
                navigation.replace('unlock', {
                  'token': userToken
                });
                setApiLoading(false);
              } catch (err) {
                _reactNativeToastMessage.default.show({
                  type: 'failure',
                  text1: response.message
                });
              }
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
        }
      });
      return _handlePrimaryButton2.apply(this, arguments);
    }
    ;
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaView.default, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
      forceInset: _Theme.CONSTANTS.forceInset,
      children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.WHITE
      }), (0, _jsxRuntime.jsxs)(_reactNative.KeyboardAvoidingView, {
        behavior: _reactNative.Platform.OS === 'ios' ? 'padding' : null,
        enabled: true,
        style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
        children: [(0, _jsxRuntime.jsx)(_reactNative.ScrollView, {
          style: [_Theme.Styles.flexOne],
          keyboardShouldPersistTaps: 'always',
          bounces: false,
          showsVerticalScrollIndicator: false,
          contentContainerStyle: [_Theme.Styles.flexGrowOne, _Theme.Styles.spaceBetween],
          overScrollMode: 'never',
          children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
            children: [(0, _jsxRuntime.jsx)(_Banner.Authbanner, {
              image: _$$_REQUIRE(_dependencyMap[15]),
              title: "Create a new PIN",
              description: "Enter 4 digit PIN and get started",
              imageResizMode: 'stretch',
              navigationEnabled: true
            }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingTop16],
              children: [(0, _jsxRuntime.jsx)(_FormElement.OtpInput, {
                label: 'Set your PIN',
                isMandatory: true,
                error: newPinError,
                inputRef: pinInputRef,
                autoFocus: true,
                onChangeValue: _handleNewPin
              }), (0, _jsxRuntime.jsx)(_FormElement.OtpInput, {
                label: 'Re-enter your PIN',
                isMandatory: true,
                error: confirmPinError,
                inputRef: confirmPinInputRef,
                autoFocus: false,
                onChangeValue: _handleConfirmPin
              })]
            })]
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingBottom16],
          children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
            label: "Continue",
            loading: apiLoading,
            type: 2,
            onPress: _handlePrimaryButton
          })
        })]
      }), (0, _jsxRuntime.jsx)(_Toast.ToastView, {})]
    });
  }
  ;
