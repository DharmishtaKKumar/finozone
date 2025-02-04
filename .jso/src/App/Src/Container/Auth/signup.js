  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = SignUp;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaView = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[6]));
  var _native = _$$_REQUIRE(_dependencyMap[7]);
  var _Theme = _$$_REQUIRE(_dependencyMap[8]);
  var _Banner = _$$_REQUIRE(_dependencyMap[9]);
  var _Button = _$$_REQUIRE(_dependencyMap[10]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[11]);
  var _Service = _$$_REQUIRE(_dependencyMap[12]);
  var _Toast = _$$_REQUIRE(_dependencyMap[13]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[14]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function SignUp(props) {
    var navigation = (0, _native.useNavigation)();
    var nameRef = (0, _react.useRef)();
    var phoneRef = (0, _react.useRef)();
    var _useState = (0, _react.useState)(''),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      name = _useState2[0],
      setName = _useState2[1];
    var _useState3 = (0, _react.useState)(props.route.params != undefined ? props.route.params.phone.toString() : ''),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      phone = _useState4[0],
      setPhone = _useState4[1];
    var _useState5 = (0, _react.useState)(''),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      nameError = _useState6[0],
      setNameError = _useState6[1];
    var _useState7 = (0, _react.useState)(''),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      phoneError = _useState8[0],
      setPhoneError = _useState8[1];
    var _useState9 = (0, _react.useState)(''),
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      focusId = _useState10[0],
      setFocusId = _useState10[1];
    var _useState11 = (0, _react.useState)(false),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      apiLoading = _useState12[0],
      setApiLoading = _useState12[1];
    (0, _react.useEffect)(function () {
      setNameError('');
    }, [name]);
    (0, _react.useEffect)(function () {
      setPhoneError('');
    }, [phone]);
    var _onFocusAnimation = function _onFocusAnimation(data) {
      setFocusId(data);
    };
    var _handlePhone = function _handlePhone(value) {
      if (value.length == 10) {
        phoneRef.current.blur();
      }
      setPhone(value);
    };
    var _validateInputs = function _validateInputs() {
      var phone_regex = /^[6-9]\d{9}$/gi;
      if (name.length == 0) {
        setNameError('Name is required');
        return false;
      } else if (name.length <= 1) {
        setNameError('Enter a valid name');
        return false;
      } else if (/^[a-zA-Z ]+$/.test(name) == false) {
        setNameError('Enter a valid name');
        return false;
      } else if (phone.length == 0) {
        setPhoneError('Mobile number is required');
        return false;
      } else if (phone.length != 10) {
        setPhoneError('Enter a valid mobile number');
        return false;
      } else if (!phone_regex.test(phone)) {
        setPhoneError('Enter a valid mobile number');
        return false;
      }
      return true;
    };
    var _navigateToSignIn = function _navigateToSignIn() {
      navigation.navigate('signIn');
    };
    var _handlePrimaryButton = function _handlePrimaryButton() {
      _reactNative.Keyboard.dismiss();
      var valid = _validateInputs();
      if (valid) {
        if (apiLoading == false) {
          setApiLoading(true);
          _login();
        }
      }
    };
    function _login() {
      return _login2.apply(this, arguments);
    }
    function _login2() {
      _login2 = (0, _asyncToGenerator2.default)(function* () {
        var country_code = '+91';
        var get = false;
        var api = 'auth/get-signin-otp';
        var token = null;
        var params = {
          name: name,
          country_code: country_code,
          phone_number: phone,
          type: null
        };
        try {
          var response = yield (0, _Service.Service)(get, api, params, token, true);
          console.log(api, 'SIGNUP', response, params);
          if (response.status_code == 200) {
            navigation.navigate('verifyOtp', {
              phone: phone,
              isLogin: true,
              isReset: false
            });
          } else if (response.status_code == 400) {
            if (response.data.flow == 'LOGIN') {
              navigation.navigate('signIn', {
                phone: phone
              });
            } else {
              _reactNativeToastMessage.default.show({
                type: 'failure',
                text1: response.message
              });
            }
          }
          setTimeout(function () {
            setApiLoading(false);
          }, 500);
        } catch (err) {
          setApiLoading(false);
        }
      });
      return _login2.apply(this, arguments);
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
              title: "Welcome",
              description: "Create your MFnxt account",
              imageResizMode: 'contain',
              navigationEnabled: true
            }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.marginTop16],
              children: [(0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
                label: "Enter your name",
                isMandatory: true,
                value: name,
                error: nameError,
                inputRef: nameRef,
                keyboardType: 'default',
                returnKeyType: 'next',
                placeHolder: "John Honai",
                onFocus: function onFocus() {
                  return _onFocusAnimation('name');
                },
                autoCapitalize: 'words',
                autoFocus: true,
                onSubmitEditing: function onSubmitEditing() {
                  return phoneRef.current.focus();
                },
                onChangeText: function onChangeText(val) {
                  setName(val);
                }
              }), (0, _jsxRuntime.jsx)(_FormElement.PhoneTextInput, {
                label: 'Mobile number',
                isMandatory: true,
                value: phone,
                editable: true,
                inputRef: phoneRef,
                placeholder: '9876543210',
                error: phoneError,
                onChangeStatus: true,
                onChangeValue: _handlePhone
              })]
            })]
          })
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.paddingHorizontal16],
          children: [(0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
            label: "Get OTP",
            loading: apiLoading,
            type: 2,
            onPress: _handlePrimaryButton
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter, _Theme.Styles.paddingBottom24, _Theme.Styles.paddingTop16, _Theme.Styles.justifyCenter],
            children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.marginRight4],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize12, _Theme.Styles.manropeBold, _Theme.Styles.lineHeight26],
                children: "Already have an account?"
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
              activeOpacity: _Theme.CONSTANTS.activeOpacity,
              onPress: function onPress() {
                return _navigateToSignIn();
              },
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.colorPrimary, _Theme.Styles.fontSize12, _Theme.Styles.manropeBold, _Theme.Styles.lineHeight26],
                children: "Signin"
              })
            })]
          })]
        })]
      }), (0, _jsxRuntime.jsx)(_Toast.ToastView, {})]
    });
  }
  ;
