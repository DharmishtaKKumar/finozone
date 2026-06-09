  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = PersonalDetail;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[5]);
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
  var _Modal = _$$_REQUIRE(_dependencyMap[17]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[18]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  var IS_NSE = [{
    id: 1,
    value: 'Yes',
    display_name: 'Yes'
  }, {
    id: 2,
    value: 'No',
    display_name: 'No'
  }];
  var GENDER_DATA = [{
    id: 1,
    value: 'Male',
    display_name: 'Male'
  }, {
    id: 2,
    value: 'Female',
    display_name: 'Female'
  }, {
    id: 3,
    value: 'Other',
    display_name: 'Other'
  }];
  function PersonalDetail() {
    var _USER_DETAIL$phone$nu, _USER_DETAIL$phone;
    var navigation = (0, _native.useNavigation)();
    var USER_DETAIL = _Store.Store.getState().Reducer.USER_DATA;
    var userNameRef = (0, _react.useRef)();
    var panRef = (0, _react.useRef)();
    var emailRef = (0, _react.useRef)();
    var phoneRef = (0, _react.useRef)();
    var dateOfBirthRef = (0, _react.useRef)();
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
    var _useState9 = (0, _react.useState)(_Store.Store.getState().Reducer.GENERAL_DATA.title),
      _useState0 = (0, _slicedToArray2.default)(_useState9, 2),
      titleData = _useState0[0],
      setTitleData = _useState0[1];
    var _useState1 = (0, _react.useState)(null),
      _useState10 = (0, _slicedToArray2.default)(_useState1, 2),
      personsTitleId = _useState10[0],
      setPersonsTitleId = _useState10[1];
    var _useState11 = (0, _react.useState)(''),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      personsTitleIdError = _useState12[0],
      setPersonTitleIdError = _useState12[1];
    var _useState13 = (0, _react.useState)(''),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      userName = _useState14[0],
      setUserName = _useState14[1];
    var _useState15 = (0, _react.useState)(''),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      userNameError = _useState16[0],
      setUserNameError = _useState16[1];
    var _useState17 = (0, _react.useState)(''),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 2),
      panNumber = _useState18[0],
      setPanNumber = _useState18[1];
    var _useState19 = (0, _react.useState)(''),
      _useState20 = (0, _slicedToArray2.default)(_useState19, 2),
      panNumberError = _useState20[0],
      setPanNumberError = _useState20[1];
    var _useState21 = (0, _react.useState)(''),
      _useState22 = (0, _slicedToArray2.default)(_useState21, 2),
      dateOfBirth = _useState22[0],
      setDateOfBirth = _useState22[1];
    var _useState23 = (0, _react.useState)(''),
      _useState24 = (0, _slicedToArray2.default)(_useState23, 2),
      dateOfBirthError = _useState24[0],
      setDateOfBirthError = _useState24[1];
    var _useState25 = (0, _react.useState)(false),
      _useState26 = (0, _slicedToArray2.default)(_useState25, 2),
      minorStatus = _useState26[0],
      setMinorStatus = _useState26[1];
    var _useState27 = (0, _react.useState)(''),
      _useState28 = (0, _slicedToArray2.default)(_useState27, 2),
      maxDate = _useState28[0],
      setMaxDate = _useState28[1];
    var _useState29 = (0, _react.useState)(GENDER_DATA[0].id),
      _useState30 = (0, _slicedToArray2.default)(_useState29, 2),
      genderId = _useState30[0],
      setGenderId = _useState30[1];
    var _useState31 = (0, _react.useState)(''),
      _useState32 = (0, _slicedToArray2.default)(_useState31, 2),
      genderIdError = _useState32[0],
      setGenderIdError = _useState32[1];
    var _useState33 = (0, _react.useState)((_USER_DETAIL$phone$nu = USER_DETAIL == null ? undefined : (_USER_DETAIL$phone = USER_DETAIL.phone) == null ? undefined : _USER_DETAIL$phone.number) != null ? _USER_DETAIL$phone$nu : ''),
      _useState34 = (0, _slicedToArray2.default)(_useState33, 2),
      phone = _useState34[0],
      setPhone = _useState34[1];
    var _useState35 = (0, _react.useState)(''),
      _useState36 = (0, _slicedToArray2.default)(_useState35, 2),
      email = _useState36[0],
      setEmail = _useState36[1];
    var _useState37 = (0, _react.useState)(''),
      _useState38 = (0, _slicedToArray2.default)(_useState37, 2),
      emailError = _useState38[0],
      setEmailError = _useState38[1];
    var _useState39 = (0, _react.useState)(false),
      _useState40 = (0, _slicedToArray2.default)(_useState39, 2),
      isEmailVerified = _useState40[0],
      setIsEmailVerified = _useState40[1];
    var _useState41 = (0, _react.useState)(false),
      _useState42 = (0, _slicedToArray2.default)(_useState41, 2),
      otpModalVisible = _useState42[0],
      setOtpModalVisible = _useState42[1];
    var _useState43 = (0, _react.useState)(false),
      _useState44 = (0, _slicedToArray2.default)(_useState43, 2),
      modalLoader = _useState44[0],
      setModalLoader = _useState44[1];
    var _useState45 = (0, _react.useState)(''),
      _useState46 = (0, _slicedToArray2.default)(_useState45, 2),
      emailOtp = _useState46[0],
      setEmailOtp = _useState46[1];
    var _useState47 = (0, _react.useState)(0),
      _useState48 = (0, _slicedToArray2.default)(_useState47, 2),
      keyBoardOffsetHeight = _useState48[0],
      setKeyboardOffsetHeight = _useState48[1];
    var _useState49 = (0, _react.useState)(IS_NSE[0].id),
      _useState50 = (0, _slicedToArray2.default)(_useState49, 2),
      isNseCreatedId = _useState50[0],
      setIsNseCreatedId = _useState50[1];
    (0, _react.useEffect)(function () {
      var subscribe = navigation.addListener('focus', function () {
        _updateDetails();
      });
      return subscribe;
    }, [navigation]);
    (0, _react.useEffect)(function () {
      setUserNameError('');
    }, [userName]);
    (0, _react.useEffect)(function () {
      setPanNumberError('');
    }, [panNumber]);
    (0, _react.useEffect)(function () {
      setEmailError('');
    }, [email]);
    var _updateDetails = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        var general_data = yield (0, _Helper._getGeneralData)();
        setTitleData(_Store.Store.getState().Reducer.GENERAL_DATA.title);
        yield (0, _Helper._getSignupProgress)();
        var data = _Store.Store.getState().Reducer.SIGNUP_PROGRESS;
        if (data['status'] != 'LOGGED_IN') {
          setPersonsTitleId(data.title_id != null ? data.title_id : null);
          setUserName(data.name != '' ? data.name : '');
          setPanNumber(data.pan != null ? data.pan : '');
          setEmail(data.email != null ? data.email : '');
          setDateOfBirth(data.dob != null ? data.dob : null);
        }
        setIsKycCompleted((data == null ? undefined : data.is_kyc_compliant) != null ? data == null ? undefined : data.is_kyc_compliant : false);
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
      var email_regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/;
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
      if (email_regex.test(email) == false) {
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
        var api = 'kyc/v2/check-pan';
        var is_get = false;
        var params = {
          pan: panNumber,
          email: email
        };
        try {
          var response = yield (0, _Service.Service)(is_get, api, params);
          if (response.status_code == 200) {
            if (response.data.is_email_verified == false) {
              setOtpModalVisible(true);
            } else {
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
          setApiLoading(false);
        }
      });
      return function _checkPan() {
        return _ref3.apply(this, arguments);
      };
    }();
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
        style: [_Theme.Styles.flexOne],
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
            contentContainerStyle: [_Theme.Styles.flexGrowOne, _Theme.Styles.paddingHorizontal16],
            overScrollMode: 'never',
            children: [(0, _jsxRuntime.jsx)(_Card.KYCStepsCard, {
              step: 1,
              isKycCompleted: isKycCompleted
            }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24],
              children: "Personal details"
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
              autoCapitalize: "characters",
              maxLength: 10,
              onSubmitEditing: function onSubmitEditing() {
                return panRef.current.blur();
              },
              onChangeText: function onChangeText(val) {
                var upper = val.toUpperCase();
                setPanNumber(upper);
              }
            }), (0, _jsxRuntime.jsx)(_FormElement.PhoneTextInput, {
              label: 'Enter phone number linked with PAN',
              value: phone,
              editable: false,
              phone_country_code: true,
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
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginTopMinkus14, _Theme.Styles.paddingBottom12],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize12, _Theme.Styles.lineHeight18, _Theme.Styles.manropeRegular, _Theme.Styles.colorBlackishLight],
                children: "We will send an OTP to the email for the verification purpose."
              })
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
      })]
    });
  }
