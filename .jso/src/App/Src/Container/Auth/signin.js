  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Login;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[5]);
  var _native = _$$_REQUIRE(_dependencyMap[6]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[7]));
  var _Banner = _$$_REQUIRE(_dependencyMap[8]);
  var _Button = _$$_REQUIRE(_dependencyMap[9]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[10]);
  var _Service = _$$_REQUIRE(_dependencyMap[11]);
  var _Theme = _$$_REQUIRE(_dependencyMap[12]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[13]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  function Login(props) {
    var phoneRef = (0, _react.useRef)();
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(''),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      phone = _useState2[0],
      setPhone = _useState2[1];
    var _useState3 = (0, _react.useState)(''),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      phoneError = _useState4[0],
      setPhoneError = _useState4[1];
    var _useState5 = (0, _react.useState)(false),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      apiLoading = _useState6[0],
      setApiLoading = _useState6[1];
    (0, _react.useEffect)(function () {
      setPhoneError('');
      if (phone.length == 10) {}
    }, [phone]);
    var _handlePhone = function _handlePhone(value) {
      if (value.length == 10) {
        phoneRef.current.blur();
      }
      setPhone(value);
    };
    var _validatePhone = function _validatePhone() {
      var phone_regex = /^[6-9]\d{9}$/gi;
      if (phone.length == 0) {
        setPhoneError('Mobile number is required');
        return false;
      } else if (phone.length != 10) {
        setPhoneError('Enter a valid mobile number');
        return false;
      } else if (phone_regex.test(phone) == false) {
        setPhoneError('Enter a valid mobile number');
        return false;
      }
      return true;
    };
    var _navigateToSignUp = function _navigateToSignUp() {
      navigation.navigate('signUp');
    };
    var _handlePrimaryButton = function _handlePrimaryButton() {
      if (!apiLoading) {
        var valid = _validatePhone();
        if (valid) {
          _reactNative.Keyboard.dismiss();
          setApiLoading(true);
          _getOTP();
        } else {
          setApiLoading(false);
        }
      }
    };
    var _goBack = function _goBack() {
      navigation.navigate('home');
    };
    function _getOTP() {
      return _getOTP2.apply(this, arguments);
    }
    function _getOTP2() {
      _getOTP2 = (0, _asyncToGenerator2.default)(function* () {
        var country_code = '+91';
        var get = false;
        var api = 'auth/get-login-otp';
        var token = null;
        var params = {
          country_code: country_code,
          phone_number: phone,
          type: null
        };
        try {
          var response = yield (0, _Service.Service)(get, api, params);
          if (response.status_code == 200) {
            navigation.navigate('verifyOtp', {
              phone: phone,
              isLogin: true,
              isReset: false
            });
          } else {
            if (response.status_code == 400) {
              if (response.data.flow == 'SIGNUP') {
                navigation.navigate('signUp', {
                  phone: phone
                });
              } else {
                _reactNativeToastMessage.default.show({
                  type: 'failure',
                  text1: response.data.message
                });
              }
            }
          }
          setTimeout(function () {
            setApiLoading(false);
          }, 500);
        } catch (err) {
          setApiLoading(false);
        }
      });
      return _getOTP2.apply(this, arguments);
    }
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
        style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
        children: [(0, _jsxRuntime.jsxs)(_reactNative.ScrollView, {
          style: [_Theme.Styles.flexOne, _Theme.Styles.marginBottom24],
          keyboardShouldPersistTaps: 'always',
          bounces: false,
          showsVerticalScrollIndicator: false,
          contentContainerStyle: [_Theme.Styles.flexGrowOne],
          overScrollMode: 'never',
          children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.paddingLeft16],
            children: (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
              hitSlop: _Theme.Styles.hitSlop5,
              activeOpacity: _Theme.CONSTANTS.activeOpacity,
              onPress: function onPress() {
                return _goBack();
              },
              style: [_Theme.Styles.marginTop20],
              children: (0, _jsxRuntime.jsx)(Icon, {
                name: "arrow-left",
                size: _Theme.CONSTANTS.Width16,
                color: _Theme.COLORS.THEME_BLACK
              })
            })
          }), (0, _jsxRuntime.jsxs)(_react.Fragment, {
            children: [(0, _jsxRuntime.jsx)(_Banner.Authbanner, {
              image: _$$_REQUIRE(_dependencyMap[14]),
              title: "Welcome",
              description: "Invest through MFnxt and stride to your wealth creation.",
              imageResizMode: 'contain',
              navigationEnabled: false
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingTop16],
              children: (0, _jsxRuntime.jsx)(_FormElement.PhoneTextInput, {
                label: 'Mobile number',
                isMandatory: true,
                editable: true,
                phone_country_code: true,
                inputRef: phoneRef,
                placeholder: '9876543210',
                error: phoneError,
                onChangeStatus: true,
                onChangeValue: _handlePhone
              })
            })]
          })]
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingTop10, _Theme.Styles.paddingBottom24],
          children: [(0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
            label: "Get OTP",
            loading: apiLoading,
            type: 2,
            onPress: _handlePrimaryButton
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter, _Theme.Styles.justifyCenter, _Theme.Styles.marginTop16],
            children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.marginRight4],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize12, _Theme.Styles.manropeBold, _Theme.Styles.lineHeight26],
                children: "New to MFnxt?"
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
              style: [_Theme.Styles.row],
              onPress: function onPress() {
                return _navigateToSignUp();
              },
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.colorPrimary, _Theme.Styles.fontSize12, _Theme.Styles.manropeBold, _Theme.Styles.lineHeight26],
                children: "Register"
              })
            })]
          })]
        })]
      })]
    });
  }
