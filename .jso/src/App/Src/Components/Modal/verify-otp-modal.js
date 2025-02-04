  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = VerifyOtpModal;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _native = _$$_REQUIRE(_dependencyMap[5]);
  var _Theme = _$$_REQUIRE(_dependencyMap[6]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[7]);
  var _Button = _$$_REQUIRE(_dependencyMap[8]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[9]));
  var _router = _$$_REQUIRE(_dependencyMap[10]);
  var _Helper = _$$_REQUIRE(_dependencyMap[11]);
  var _Service = _$$_REQUIRE(_dependencyMap[12]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[13]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function VerifyOtpModal(props) {
    var navigation = (0, _native.useNavigation)();
    var otpRef = (0, _react.createRef)();
    var _useState = (0, _react.useState)(props.show),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      visible = _useState2[0],
      setVisible = _useState2[1];
    var _useState3 = (0, _react.useState)(''),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      otp = _useState4[0],
      setOtp = _useState4[1];
    var _useState5 = (0, _react.useState)(''),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      otpError = _useState6[0],
      setOtpError = _useState6[1];
    var _useState7 = (0, _react.useState)(false),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      invalidOtp = _useState8[0],
      setInvalidOtp = _useState8[1];
    var _useState9 = (0, _react.useState)(0),
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      second = _useState10[0],
      setSecond = _useState10[1];
    var _useState11 = (0, _react.useState)(0),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      keyBoardOffsetHeight = _useState12[0],
      setKeyboardOffsetHeight = _useState12[1];
    var _useState13 = (0, _react.useState)(30),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      timer = _useState14[0],
      setTimer = _useState14[1];
    var _useState15 = (0, _react.useState)(false),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      modalLoader = _useState16[0],
      setModalLoader = _useState16[1];
    (0, _react.useEffect)(function () {
      var keyboardWillShowListener = _reactNative.Keyboard.addListener("keyboardDidShow", function (e) {
        setKeyboardOffsetHeight(e.endCoordinates.height);
      });
      var keyboardWillHideListener = _reactNative.Keyboard.addListener("keyboardDidHide", function () {
        setKeyboardOffsetHeight(0);
      });
      return function () {
        keyboardWillHideListener.remove();
        keyboardWillShowListener.remove();
      };
    }, []);
    (0, _react.useEffect)(function () {
      if (props.type != 'email') {
        _getOtp();
      }
    }, [props.type]);
    (0, _react.useEffect)(function () {
      if (timer > 0) {
        setTimeout(function () {
          return setTimer(timer - 1);
        }, 1000);
      }
    }, [timer]);
    (0, _react.useEffect)(function () {
      setVisible(props.show);
    }, [props.show]);
    var _handleOtp = function _handleOtp(status, data) {
      setOtpError('');
      if (status == true) {
        setOtp(data);
      } else {
        setOtp('');
      }
    };
    var _onClose = function _onClose(status) {
      props.onClose(status);
    };
    var _handleResend = function _handleResend(status) {
      _reactNative.Keyboard.dismiss();
      if (props.type != 'email') {
        _handleResendOTP();
      } else {
        _handleResendEmailOtp();
      }
    };
    function _validateFields() {
      if (otp.length != 4) {
        setOtpError('Please enter a valid OTP');
        return false;
      }
      return true;
    }
    var _handleCancelOtp = function _handleCancelOtp(status) {
      props.onClose(status);
    };
    var _handleSubmitOtp = function _handleSubmitOtp(status, otp) {
      _reactNative.Keyboard.dismiss();
      var valid = _validateFields();
      if (status == true) {
        if (valid == true) {
          if (props.type != 'email') {
            props.onSubmit(otp);
          } else {
            _verifyEmail(otp);
          }
        }
      }
    };
    var _getOtp = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        setTimer(30);
        var params = {
          type: props.type
        };
        var otp_response = yield (0, _Helper._sendAuthenticationOtp)(params);
        console.log('otp _getOtp ::::', JSON.stringify(otp_response));
        if (otp_response.status == true) {
          _reactNativeToastMessage.default.show({
            type: 'success',
            text1: 'Otp has sent successfully'
          });
        } else {
          _reactNativeToastMessage.default.show({
            type: 'failure',
            text1: otp_response.message
          });
        }
      });
      return function _getOtp() {
        return _ref.apply(this, arguments);
      };
    }();
    var _handleResendOTP = function () {
      var _ref2 = (0, _asyncToGenerator2.default)(function* () {
        setTimer(30);
        var params = {
          type: props.type
        };
        var otp_response = yield (0, _Helper._sendAuthenticationOtp)(params);
        console.log('resend otp ::::', JSON.stringify(otp_response));
        if (otp_response.status == true) {
          _reactNativeToastMessage.default.show({
            type: 'success',
            text1: 'Otp re-sent successfully'
          });
        } else {
          _reactNativeToastMessage.default.show({
            type: 'failure',
            text1: otp_response.message
          });
        }
      });
      return function _handleResendOTP() {
        return _ref2.apply(this, arguments);
      };
    }();
    var _verifyEmail = function () {
      var _ref3 = (0, _asyncToGenerator2.default)(function* (otp) {
        setModalLoader(true);
        var api = 'kyc/verify-email';
        var is_get = false;
        var params = {
          email_otp: otp
        };
        try {
          var response = yield (0, _Service.Service)(is_get, api, params);
          console.log(api, 'response :::', JSON.stringify(response), params);
          if (response.status_code == 200) {
            if (response.data.kyc_registration_url != null) {
              console.log('23');
              setVisible(false);
              setModalLoader(false);
              navigation.navigate('addressDetail');
            } else {
              console.log('33');
              setVisible(false);
              setModalLoader(false);
              navigation.navigate('addressDetail');
            }
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
            setModalLoader(false);
          }
        } catch (error) {
          console.log('error ::', error);
          setModalLoader(false);
        }
      });
      return function _verifyEmail(_x) {
        return _ref3.apply(this, arguments);
      };
    }();
    var _handleResendEmailOtp = function () {
      var _ref4 = (0, _asyncToGenerator2.default)(function* (status) {
        setTimer(30);
        var api = 'kyc/resend-otp';
        var is_get = false;
        var params = {
          email: props.emailId
        };
        try {
          var response = yield (0, _Service.Service)(is_get, api, params);
          console.log(api, 'resend otp response :::', JSON.stringify(response), params);
          if (response.status_code == 200) {
            _reactNativeToastMessage.default.show({
              type: 'success',
              text1: 'OTP sent successfully'
            });
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
          }
        } catch (error) {
          console.log('error ', error);
        }
      });
      return function _handleResendEmailOtp(_x2) {
        return _ref4.apply(this, arguments);
      };
    }();
    return (0, _jsxRuntime.jsxs)(_reactNative.Modal, {
      animationType: 'fade',
      statusBarTranslucent: true,
      transparent: true,
      visible: visible,
      onRequestClose: function onRequestClose() {
        return null;
      },
      children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableWithoutFeedback, {
        onPress: function onPress() {
          return _onClose(true);
        },
        children: (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorModal]
        })
      }), (0, _jsxRuntime.jsxs)(_reactNative.KeyboardAvoidingView, {
        behavior: _reactNative.Platform.OS === 'ios' ? 'padding' : 'padding',
        enabled: _reactNative.Platform.OS === 'ios' ? true : keyBoardOffsetHeight != 0,
        style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorBlur],
        keyboardShouldPersistTaps: 'always',
        children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.flexGrowOne, _Theme.Styles.justifyFlexEnd, _Theme.Styles.backgroundColorModal],
          children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingVertical24, _Theme.Styles.borderTopLeftRadius16, _Theme.Styles.borderTopRightRadius16],
            children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.alignItemsCenter],
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight24],
                children: "Enter OTP"
              }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                activeOpacity: _Theme.CONSTANTS.activeOpacity,
                style: [_Theme.Styles.heightWidth22, _Theme.Styles.borderRadius30, _Theme.Styles.backgroundColorGreyGradient, _Theme.Styles.center],
                onPress: function onPress() {
                  return _onClose(true);
                },
                children: (0, _jsxRuntime.jsx)(Icon, {
                  name: 'close',
                  size: _Theme.CONSTANTS.Width16,
                  color: _Theme.COLORS.THEME_BLACK
                })
              })]
            }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight19, _Theme.Styles.colorLightBlack, _Theme.Styles.marginVertical16],
              children: "An OTP has been sent to your registered mobile number."
            }), (0, _jsxRuntime.jsx)(_FormElement.OtpInput, {
              label: 'Enter your OTP',
              isMandatory: true,
              error: otpError,
              inputRef: otpRef,
              onFocus: false,
              autoFocus: true,
              pinInvalid: invalidOtp,
              onChangeValue: _handleOtp
            }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter, _Theme.Styles.spaceBetween],
              children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                children: timer > 0 ? (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight14, _Theme.Styles.colorLightBlack, _Theme.Styles.textAlignCenter],
                  children: ["Time remaining ", timer, " ", timer > 1 ? 'seconds' : 'second']
                }) : null
              }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                activeOpacity: _Theme.CONSTANTS.activeOpacity,
                disabled: timer > 0,
                onPress: function onPress() {
                  return _handleResend(false);
                },
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight26, _Theme.Styles.underLine, _Theme.Styles.paddingRight16, timer > 0 ? _Theme.Styles.colorLightBlack : _Theme.Styles.colorPrimary],
                  children: "Re-send OTP"
                })
              })]
            }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.row, _Theme.Styles.marginTop16],
              children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.flexOne, _Theme.Styles.marginRight8],
                children: (0, _jsxRuntime.jsx)(_Button.LineButton, {
                  label: 'Cancel',
                  color: _Theme.COLORS.PRIMARY_COLOR,
                  onPress: function onPress() {
                    return _handleCancelOtp(false);
                  }
                })
              }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.flexOne],
                children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
                  label: "Submit",
                  type: 2,
                  loading: props.apiLoader ? props.apiLoader : modalLoader,
                  onPress: function onPress() {
                    return _handleSubmitOtp(true, otp);
                  }
                })
              })]
            })]
          })
        }), (0, _jsxRuntime.jsx)(_reactNativeToastMessage.default, {
          position: "bottom",
          bottomOffset: 20,
          config: _router.toastConfig,
          autoHide: true,
          onPress: function onPress() {
            return _reactNativeToastMessage.default.hide();
          }
        })]
      })]
    });
  }
