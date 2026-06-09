  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Unlock;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[5]);
  var _native = _$$_REQUIRE(_dependencyMap[6]);
  var _reactNativeEncryptedStorage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[7]));
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[8]));
  var _Theme = _$$_REQUIRE(_dependencyMap[9]);
  var _Banner = _$$_REQUIRE(_dependencyMap[10]);
  var _Button = _$$_REQUIRE(_dependencyMap[11]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[12]);
  var _Service = _$$_REQUIRE(_dependencyMap[13]);
  var _Store = _$$_REQUIRE(_dependencyMap[14]);
  var _Helper = _$$_REQUIRE(_dependencyMap[15]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[16]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  function Unlock(props) {
    var _props$route$params, _props$route$params2;
    var navigation = (0, _native.useNavigation)();
    var pinRef = (0, _react.useRef)();
    var _useState = (0, _react.useState)(true),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      screenLoading = _useState2[0],
      setScreenLoading = _useState2[1];
    var _useState3 = (0, _react.useState)(''),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      pin = _useState4[0],
      setPin = _useState4[1];
    var _useState5 = (0, _react.useState)(''),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      pinError = _useState6[0],
      setPinError = _useState6[1];
    var _useState7 = (0, _react.useState)(false),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      invalidPin = _useState8[0],
      setInvalidPin = _useState8[1];
    var _useState9 = (0, _react.useState)(false),
      _useState0 = (0, _slicedToArray2.default)(_useState9, 2),
      apiLoading = _useState0[0],
      setApiLoading = _useState0[1];
    var _useState1 = (0, _react.useState)(false),
      _useState10 = (0, _slicedToArray2.default)(_useState1, 2),
      goBackStatus = _useState10[0],
      setGoBackNavigation = _useState10[1];
    var _useState11 = (0, _react.useState)((_props$route$params = props.route.params) != null && _props$route$params.token ? (_props$route$params2 = props.route.params) == null ? undefined : _props$route$params2.token : null),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      authToken = _useState12[0],
      setAuthToken = _useState12[1];
    (0, _react.useEffect)(function () {
      var refresh_token = props.route.params.token;
      _validateRefreshToken(refresh_token);
      var backAction = function backAction() {
        var is_logged_in = props.route.params.isLoggedIn != undefined ? props.route.params.isLoggedIn : false;
        if (goBackStatus == true) {
          setGoBackNavigation(false);
          return false;
        } else {
          return is_logged_in;
        }
      };
      var backHandler = _reactNative.BackHandler.addEventListener('hardwareBackPress', backAction);
      return function () {
        return backHandler.remove();
      };
    }, [goBackStatus]);
    (0, _react.useEffect)(function () {
      setPinError('');
      if (pin.length === 4) {
        _reactNative.Keyboard.dismiss();
      }
    }, [pin]);
    (0, _react.useEffect)(function () {
      if (invalidPin === true) {
        setTimeout(function () {
          setInvalidPin(false);
        }, 900);
      }
    }, [invalidPin]);
    var _handlePin = function _handlePin(status, pin) {
      setPin(pin);
      if (status) {
        pinRef.current.blur();
      }
    };
    var _validatePin = function _validatePin() {
      if (pin.length != 4) {
        setPinError('Invalid PIN');
        setInvalidPin(true);
        return false;
      }
      return true;
    };
    var _handleForgotPin = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        setGoBackNavigation(true);
        navigation.navigate('forgotPin', {
          isReset: true
        });
      });
      return function _handleForgotPin() {
        return _ref.apply(this, arguments);
      };
    }();
    var _handlePrimaryButton = function _handlePrimaryButton() {
      var valid = _validatePin();
      if (valid) {
        setApiLoading(true);
        _confirmPIN();
      }
    };
    var _validateRefreshToken = function () {
      var _ref2 = (0, _asyncToGenerator2.default)(function* (refresh_token) {
        var get = true;
        var api = 'auth/validate-refresh-token';
        var token = refresh_token;
        var params = null;
        try {
          var response = yield (0, _Service.Service)(get, api, params, token);
          if (response.status_code == 200) {
            setAuthToken(refresh_token);
          } else if (response.status_code == 401) {
            yield _reactNativeEncryptedStorage.default.clear();
            _Store.Store.dispatch({
              type: 'RESET'
            });
            navigation.replace('signIn');
          }
          setScreenLoading(false);
        } catch (err) {}
      });
      return function _validateRefreshToken(_x) {
        return _ref2.apply(this, arguments);
      };
    }();
    function _confirmPIN() {
      return _confirmPIN2.apply(this, arguments);
    }
    function _confirmPIN2() {
      _confirmPIN2 = (0, _asyncToGenerator2.default)(function* () {
        var get = false;
        var api = 'auth/verify-pin';
        var token = authToken;
        var params = {
          pin: pin
        };
        try {
          var response = yield (0, _Service.Service)(get, api, params, token);
          if (response.status_code == 200) {
            var _props$route$params3;
            _Store.Store.dispatch({
              type: 'AUTH',
              payload: response.data.access_token
            });
            _Store.Store.dispatch({
              type: 'UPDATE_REFRESH_TOKEN',
              payload: authToken
            });
            yield _reactNativeEncryptedStorage.default.setItem('@USER_TOKEN', authToken);
            yield (0, _Helper._getSignupProgress)();
            if (((_props$route$params3 = props.route.params) == null ? undefined : _props$route$params3.from) == 'noInternet') {
              navigation.navigate('home');
            } else {
              navigation.popToTop();
            }
          } else {
            _reactNativeToastMessage.default.show({
              visibilityTime: 4000,
              autoHide: true,
              type: 'failure',
              text1: response.message,
              onPress: function onPress() {
                _reactNativeToastMessage.default.hide();
              }
            });
            setInvalidPin(true);
          }
          setApiLoading(false);
        } catch (err) {
          setApiLoading(false);
        }
      });
      return _confirmPIN2.apply(this, arguments);
    }
    return (0, _jsxRuntime.jsx)(_reactNativeSafeAreaContext.SafeAreaView, {
      style: [_Theme.Styles.flexGrowOne, _Theme.Styles.backgroundColorWhite],
      edges: _Theme.CONSTANTS.edges,
      children: (0, _jsxRuntime.jsxs)(_reactNative.KeyboardAvoidingView, {
        behavior: _reactNative.Platform.OS === 'ios' ? 'padding' : 'height',
        enabled: true,
        style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
        children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
          barStyle: 'dark-content',
          backgroundColor: _Theme.COLORS.WHITE
        }), screenLoading == true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.flexOne, _Theme.Styles.center],
          children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
            size: 'small',
            color: _Theme.COLORS.PRIMARY_COLOR
          })
        }) : (0, _jsxRuntime.jsxs)(_reactNative.ScrollView, {
          style: [_Theme.Styles.flexGrowOne],
          keyboardShouldPersistTaps: 'always',
          bounces: false,
          showsVerticalScrollIndicator: false,
          contentContainerStyle: [_Theme.Styles.flexGrowOne, _Theme.Styles.spaceBetween],
          overScrollMode: 'never',
          children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.marginTop30],
            children: [(0, _jsxRuntime.jsx)(_Banner.Authbanner, {
              image: _$$_REQUIRE(_dependencyMap[17]),
              title: "Happy to see you again",
              description: "Enter your secret pin to continue. You almost there!",
              imageResizMode: 'contain',
              navigationEnabled: props.route.params.isLoggedIn == true ? false : true
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.marginTop16],
              children: (0, _jsxRuntime.jsx)(_FormElement.OtpInput, {
                label: 'Enter your pin',
                isMandatory: true,
                error: pinError,
                pinInvalid: invalidPin,
                inputRef: pinRef,
                autoFocus: true,
                onChangeValue: _handlePin
              })
            })]
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.marginBottom16],
            children: [(0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
              label: "Continue",
              loading: apiLoading,
              type: 2,
              onPress: _handlePrimaryButton
            }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter, _Theme.Styles.justifyCenter, _Theme.Styles.marginTop16],
              children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                style: [_Theme.Styles.row, _Theme.Styles.marginRight4],
                onPress: function onPress() {
                  return _handleForgotPin();
                },
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.colorPrimary, _Theme.Styles.fontSize12, _Theme.Styles.manropeBold, _Theme.Styles.lineHeight26],
                  children: "Forgot PIN?"
                })
              }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.row],
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize12, _Theme.Styles.manropeBold, _Theme.Styles.lineHeight26],
                  children: "Need Support"
                })
              })]
            })]
          })]
        })]
      })
    });
  }
