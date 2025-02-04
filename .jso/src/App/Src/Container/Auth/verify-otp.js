  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = VerifyOtp;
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
  function VerifyOtp(props) {
    var navigation = (0, _native.useNavigation)();
    var otpRef = (0, _react.useRef)();
    var _useState = (0, _react.useState)(''),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      otp = _useState2[0],
      setOtp = _useState2[1];
    var _useState3 = (0, _react.useState)(''),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      otpError = _useState4[0],
      setOtpError = _useState4[1];
    var _useState5 = (0, _react.useState)(false),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      apiLoading = _useState6[0],
      setApiLoading = _useState6[1];
    var _useState7 = (0, _react.useState)(30),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      timer = _useState8[0],
      setTimer = _useState8[1];
    var _useState9 = (0, _react.useState)(props.route.params.phone),
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      phone = _useState10[0],
      setPhone = _useState10[1];
    var _useState11 = (0, _react.useState)(false),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      resend = _useState12[0],
      setResend = _useState12[1];
    var _useState13 = (0, _react.useState)(false),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      invalidPin = _useState14[0],
      setInvalidPin = _useState14[1];
    (0, _react.useEffect)(function () {
      setOtpError('');
      if (otp.length == 4) {}
    }, [otp]);
    (0, _react.useEffect)(function () {
      if (timer > 0) {
        setTimeout(function () {
          return setTimer(timer - 1);
        }, 1000);
      } else {
        setResend(true);
      }
    }, [timer]);
    (0, _react.useEffect)(function () {
      if (resend == 'RESEND') {
        setInvalidPin(true);
        if (props.route.params.isLogin == true) {
          _resendNewSigninOtp(true);
        } else if (props.route.params.isReset == true) {
          _resendNewSigninOtp(false);
        } else {
          _resendNewSignupOtp();
        }
      }
    }, [resend]);
    (0, _react.useEffect)(function () {
      if (invalidPin === true) {
        setTimeout(function () {
          setInvalidPin(false);
        }, 900);
      }
    }, [invalidPin]);
    var _resendOTP = function _resendOTP() {
      setResend('RESEND');
      setTimer(30);
    };
    var _validateField = function _validateField() {
      if (otp.length == 0) {
        setOtpError('OTP cannot be empty');
        return false;
      } else if (otp.length != 4) {
        setOtpError('Invalid OTP');
        setInvalidPin(true);
        return false;
      }
      return true;
    };
    var _handleOTP = function _handleOTP(status, otp) {
      setOtp(otp);
      if (status) {
        otpRef.current.blur();
      }
    };
    var _handlePrimaryButton = function _handlePrimaryButton() {
      if (!apiLoading) {
        var valid = _validateField();
        if (valid) {
          setApiLoading(true);
          _reactNative.Keyboard.dismiss();
          _verifyOtp();
        } else {
          setApiLoading(false);
        }
      }
    };
    function _resendNewSignupOtp() {
      return _resendNewSignupOtp2.apply(this, arguments);
    }
    function _resendNewSignupOtp2() {
      _resendNewSignupOtp2 = (0, _asyncToGenerator2.default)(function* () {
        var country_code = '+91';
        var get = false;
        var api = 'auth/get-signin-otp';
        var token = null;
        var params = {
          country_code: country_code,
          phone_number: phone,
          name: props.route.params.name,
          type: resend
        };
        try {
          var response = yield (0, _Service.Service)(get, api, params, token);
          console.log(api, 'VERIFY OTP', response, params);
          if (response.status_code == 200) {
            _reactNativeToastMessage.default.show({
              type: 'success',
              text1: 'OTP has send successfully'
            });
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: 'failure'
            });
          }
        } catch (err) {
          setApiLoading(false);
        }
      });
      return _resendNewSignupOtp2.apply(this, arguments);
    }
    ;
    function _resendNewSigninOtp() {
      return _resendNewSigninOtp2.apply(this, arguments);
    }
    function _resendNewSigninOtp2() {
      _resendNewSigninOtp2 = (0, _asyncToGenerator2.default)(function* () {
        var country_code = '+91';
        var get = false;
        var api = 'auth/get-login-otp';
        var token = null;
        var params = {
          country_code: country_code,
          phone_number: phone,
          type: resend
        };
        try {
          var response = yield (0, _Service.Service)(get, api, params, token);
          console.log(api, 'VERIFY OTP', response, params);
          if (response.status_code == 200) {
            _reactNativeToastMessage.default.show({
              type: 'success',
              text1: 'OTP has send successfully'
            });
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: 'failure'
            });
          }
        } catch (err) {
          setApiLoading(false);
        }
      });
      return _resendNewSigninOtp2.apply(this, arguments);
    }
    ;
    function _verifyOtp() {
      return _verifyOtp2.apply(this, arguments);
    }
    function _verifyOtp2() {
      _verifyOtp2 = (0, _asyncToGenerator2.default)(function* () {
        var country_code = '+91';
        var get = false;
        var api = 'auth/verify-phone-otp';
        var token = null;
        var params = {
          country_code: country_code,
          phone_number: phone,
          otp: otp,
          type: props.route.params.isReset ? 'RESET' : null
        };
        try {
          var response = yield (0, _Service.Service)(get, api, params, token, true);
          console.log('verify phone otp --->', response, params);
          if (response.status_code == 200) {
            if (response.data.is_auth_configured == true) {
              if (props.route.params.isReset == false) {
                navigation.replace('unlock', {
                  'phone': phone,
                  'isReset': false,
                  'token': response.data.refresh_token
                });
                return;
              }
              navigation.replace("configurePin", {
                'token': response.data.refresh_token
              });
            } else {
              navigation.replace("configurePin", {
                'token': response.data.refresh_token
              });
            }
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
            setApiLoading(false);
            setInvalidPin(true);
          }
          setTimeout(function () {
            setApiLoading(false);
          }, 500);
        } catch (err) {
          setApiLoading(false);
        }
      });
      return _verifyOtp2.apply(this, arguments);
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
              title: "OTP Verification",
              description: "Enter the 4 digit OTP received on your registered phone number",
              imageResizMode: 'stretch',
              navigationEnabled: true
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.marginTop16],
              children: (0, _jsxRuntime.jsx)(_FormElement.OtpInput, {
                label: 'Enter your OTP',
                isMandatory: true,
                error: otpError,
                pinInvalid: invalidPin,
                inputRef: otpRef,
                autoFocus: true,
                onChangeValue: _handleOTP
              })
            })]
          })
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.marginBottom16],
          children: [(0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
            label: "Continue",
            loading: apiLoading,
            type: 2,
            onPress: _handlePrimaryButton
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.paddingHorizontal68, _Theme.Styles.textAlignCenter, _Theme.Styles.spaceBetween, _Theme.Styles.justifyCenter, _Theme.Styles.alignItemsCenter, _Theme.Styles.justifyCenter, _Theme.Styles.marginTop16],
            children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.flexTwo, _Theme.Styles.textAlignCenter, _Theme.Styles.justifyCenter, _Theme.Styles.alignItemsCenter],
              children: (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                activeOpacity: _Theme.CONSTANTS.activeOpacity,
                disabled: resend == false,
                onPress: function onPress() {
                  return _resendOTP();
                },
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.colorPrimary, _Theme.Styles.fontSize12, _Theme.Styles.manropeBold, _Theme.Styles.lineHeight26],
                  children: "Re-send OTP"
                })
              })
            }), timer > 0 && (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.width70, _Theme.Styles.flexTwo],
              children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                style: [_Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize12, _Theme.Styles.manropeBold, _Theme.Styles.lineHeight26],
                children: ["in ", timer, " seconds"]
              })
            })]
          })]
        })]
      }), (0, _jsxRuntime.jsx)(_Toast.ToastView, {})]
    });
  }
  ;
