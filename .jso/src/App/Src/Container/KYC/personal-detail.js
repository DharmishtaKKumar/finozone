  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = PersonalDetail;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaView = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _native = _$$_REQUIRE(_dependencyMap[6]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[7]));
  var _Theme = _$$_REQUIRE(_dependencyMap[8]);
  var _Button = _$$_REQUIRE(_dependencyMap[9]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[10]);
  var _Header = _$$_REQUIRE(_dependencyMap[11]);
  var _Card = _$$_REQUIRE(_dependencyMap[12]);
  var _Store = _$$_REQUIRE(_dependencyMap[13]);
  var _converter = _$$_REQUIRE(_dependencyMap[14]);
  var _Service = _$$_REQUIRE(_dependencyMap[15]);
  var _Helper = _$$_REQUIRE(_dependencyMap[16]);
  var _Toast = _$$_REQUIRE(_dependencyMap[17]);
  var _Modal = _$$_REQUIRE(_dependencyMap[18]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[19]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function PersonalDetail() {
    var navigation = (0, _native.useNavigation)();
    var USER_DETAIL = _Store.Store.getState().Reducer.USER_DATA;
    var panRef = (0, _react.useRef)();
    var emailRef = (0, _react.useRef)();
    var phoneRef = (0, _react.useRef)();
    var _useState = (0, _react.useState)(false),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      apiLoading = _useState2[0],
      setApiLoading = _useState2[1];
    var _useState3 = (0, _react.useState)(true),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      screenLoading = _useState4[0],
      setScreenLoading = _useState4[1];
    var _useState5 = (0, _react.useState)(null),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      isKycCompleted = _useState6[0],
      setIsKycCompleted = _useState6[1];
    var _useState7 = (0, _react.useState)(false),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      isInitialStep = _useState8[0],
      setIsInitialStep = _useState8[1];
    var _useState9 = (0, _react.useState)(''),
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      panNumber = _useState10[0],
      setPanNumber = _useState10[1];
    var _useState11 = (0, _react.useState)(''),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      panNumberError = _useState12[0],
      setPanNumberError = _useState12[1];
    var _useState13 = (0, _react.useState)(USER_DETAIL.phone.number ? USER_DETAIL.phone.number : ''),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      phone = _useState14[0],
      setPhone = _useState14[1];
    var _useState15 = (0, _react.useState)(''),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      email = _useState16[0],
      setEmail = _useState16[1];
    var _useState17 = (0, _react.useState)(''),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 2),
      emailError = _useState18[0],
      setEmailError = _useState18[1];
    var _useState19 = (0, _react.useState)(false),
      _useState20 = (0, _slicedToArray2.default)(_useState19, 2),
      isEmailVerified = _useState20[0],
      setIsEmailVerified = _useState20[1];
    var _useState21 = (0, _react.useState)(false),
      _useState22 = (0, _slicedToArray2.default)(_useState21, 2),
      otpModalVisible = _useState22[0],
      setOtpModalVisible = _useState22[1];
    var _useState23 = (0, _react.useState)(false),
      _useState24 = (0, _slicedToArray2.default)(_useState23, 2),
      modalLoader = _useState24[0],
      setModalLoader = _useState24[1];
    var _useState25 = (0, _react.useState)(''),
      _useState26 = (0, _slicedToArray2.default)(_useState25, 2),
      emailOtp = _useState26[0],
      setEmailOtp = _useState26[1];
    var _useState27 = (0, _react.useState)(0),
      _useState28 = (0, _slicedToArray2.default)(_useState27, 2),
      keyBoardOffsetHeight = _useState28[0],
      setKeyboardOffsetHeight = _useState28[1];
    (0, _react.useEffect)(function () {
      var subscribe = navigation.addListener('focus', function () {
        _updateDetails();
      });
      return subscribe;
    }, [navigation]);
    (0, _react.useEffect)(function () {
      setPanNumberError('');
    }, [panNumber]);
    (0, _react.useEffect)(function () {
      setEmailError('');
    }, [email]);
    var _updateDetails = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        yield (0, _Helper._getSignupProgress)();
        var data = _Store.Store.getState().Reducer.SIGNUP_PROGRESS;
        if (data['status'] != 'LOGGED_IN') {
          setPanNumber(data.pan != null ? data.pan : '');
          setEmail(data.email != null ? data.email : '');
        }
        setIsKycCompleted(data.is_kyc_compliant != null ? data.is_kyc_compliant : false);
        setIsInitialStep(data.pan == null ? true : false);
        setIsEmailVerified(data.is_email_verified);
        setScreenLoading(false);
      });
      return function _updateDetails() {
        return _ref.apply(this, arguments);
      };
    }();
    var validateFields = function validateFields() {
      var pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}/;
      var phone_regex = /^[6-9]\d{9}$/gi;
      if (panNumber.length == 0) {
        setPanNumberError('PAN number is required');
        panRef.current.focus();
        return false;
      }
      if (panNumber.length != 10) {
        setPanNumberError('Enter a valid PAN number');
        panRef.current.focus();
        return false;
      }
      if (!pan_regex.test(panNumber)) {
        setPanNumberError('Enter a valid PAN number');
        panRef.current.focus();
        return false;
      }
      if (email.length == 0) {
        setEmailError('Email is required');
        emailRef.current.focus();
        return false;
      }
      if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/.test(email)) {
        setEmailError('Invalid email');
        emailRef.current.focus();
        return false;
      }
      return true;
    };
    var _handlePrimaryButton = function () {
      var _ref2 = (0, _asyncToGenerator2.default)(function* () {
        var is_valid = validateFields();
        _reactNative.Keyboard.dismiss();
        if (is_valid == true) {
          _checkPan();
        }
      });
      return function _handlePrimaryButton() {
        return _ref2.apply(this, arguments);
      };
    }();
    var _handleCloseOtpModal = function _handleCloseOtpModal(status) {
      setOtpModalVisible(status);
    };
    var _checkPan = function () {
      var _ref3 = (0, _asyncToGenerator2.default)(function* () {
        setApiLoading(true);
        var api = 'kyc/check-pan';
        var is_get = false;
        var params = {
          pan: panNumber,
          email: email
        };
        try {
          var response = yield (0, _Service.Service)(is_get, api, params);
          console.log(api, 'response :::', JSON.stringify(response), params);
          if (response.status_code == 200) {
            if (response.data.is_email_verified == false) {
              setOtpModalVisible(true);
            } else if (response.data.is_email_verified == true) {
              navigation.navigate('addressDetail');
            }
            setApiLoading(false);
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
            setApiLoading(false);
          }
        } catch (error) {
          console.log('error ::', error);
          setApiLoading(false);
        }
      });
      return function _checkPan() {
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
        }), screenLoading == true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.flexOne, _Theme.Styles.center],
          children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
            size: 'small',
            color: _Theme.COLORS.PRIMARY_COLOR
          })
        }) : (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.flexOne],
          children: [(0, _jsxRuntime.jsxs)(_reactNative.ScrollView, {
            style: [_Theme.Styles.flexOne],
            keyboardShouldPersistTaps: 'always',
            bounces: false,
            showsVerticalScrollIndicator: false,
            contentContainerStyle: [_Theme.Styles.paddingHorizontal16],
            overScrollMode: 'never',
            children: [(0, _jsxRuntime.jsx)(_Card.KYCStepsCard, {
              step: 1,
              isKycCompleted: false
            }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24],
              children: "Verify email"
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginTop4, _Theme.Styles.marginBottom16],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24],
                children: "SEBI requires us to collect this information as part of the mandatory KYC process."
              })
            }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
              label: "PAN",
              value: panNumber,
              error: panNumberError,
              inputRef: panRef,
              isMandatory: true,
              keyboardType: 'default',
              returnKeyType: 'done',
              placeHolder: "ANFJS1231J",
              autoCapitalize: 'characters',
              maxLength: 10,
              onSubmitEditing: function onSubmitEditing() {
                return panRef.current.blur();
              },
              onChangeText: function onChangeText(val) {
                setPanNumber(val);
              }
            }), (0, _jsxRuntime.jsx)(_FormElement.PhoneTextInput, {
              label: 'Enter phone number linked with PAN',
              value: phone,
              editable: false,
              isMandatory: true,
              inputRef: phoneRef,
              onChangeStatus: false
            }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
              label: "Email ID",
              value: email,
              error: emailError,
              inputRef: emailRef,
              isMandatory: true,
              keyboardType: 'email-address',
              returnKeyType: 'done',
              autoCapitalize: 'none',
              placeHolder: "johndoe@gmail.com",
              onSubmitEditing: function onSubmitEditing() {
                return emailRef.current.blur();
              },
              onChangeText: function onChangeText(val) {
                setEmail(val);
              }
            }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.center, _Theme.Styles.backgroundColorDarkerGreen, _Theme.Styles.paddingVertical12, _Theme.Styles.paddingHorizontal16, _Theme.Styles.borderRadius8],
              children: [(0, _jsxRuntime.jsx)(Icon, {
                name: 'confirm',
                size: _Theme.CONSTANTS.Width24,
                color: _Theme.COLORS.WHITE,
                style: [_Theme.Styles.paddingRight8]
              }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize12, _Theme.Styles.lineHeight18, _Theme.Styles.manropeMedium, _Theme.Styles.colorWhite, _Theme.Styles.flexOne],
                children: "To proceed, you'll be redirected to the NSE account opening process. This step is required to start investing through our platform."
              })]
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginBottom16]
            })]
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.padding16],
            children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
              label: 'Continue',
              loading: apiLoading,
              type: 2,
              onPress: _handlePrimaryButton
            })
          })]
        })]
      }), otpModalVisible == true && (0, _jsxRuntime.jsx)(_Modal.VerifyOtpModal, {
        show: otpModalVisible,
        type: 'email',
        emailId: email,
        onClose: function onClose() {
          return _handleCloseOtpModal(false);
        }
      }), (0, _jsxRuntime.jsx)(_Toast.ToastView, {})]
    });
  }
