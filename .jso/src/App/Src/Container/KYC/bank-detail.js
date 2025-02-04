  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = BankDetail;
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
  var _Service = _$$_REQUIRE(_dependencyMap[14]);
  var _Helper = _$$_REQUIRE(_dependencyMap[15]);
  var _Toast = _$$_REQUIRE(_dependencyMap[16]);
  var _Modal = _$$_REQUIRE(_dependencyMap[17]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[18]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  var YES_NO_DATA = [{
    id: 1,
    display_name: 'Yes'
  }, {
    id: 2,
    display_name: 'No'
  }];
  function BankDetail() {
    var accountNumberRef = (0, _react.useRef)();
    var IFSCCodeRef = (0, _react.useRef)();
    var accountHolderNameRef = (0, _react.useRef)();
    var nomineeRef = (0, _react.useRef)([]);
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(false),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      apiLoading = _useState2[0],
      setApiLoading = _useState2[1];
    var _useState3 = (0, _react.useState)(null),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      isKycCompleted = _useState4[0],
      setIsKycCompleted = _useState4[1];
    var _useState5 = (0, _react.useState)(false),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      kycModalVisible = _useState6[0],
      setKycModalVisible = _useState6[1];
    var _useState7 = (0, _react.useState)(''),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      accountNumber = _useState8[0],
      setAccountNumber = _useState8[1];
    var _useState9 = (0, _react.useState)(''),
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      accountNumberError = _useState10[0],
      setAccountNumberError = _useState10[1];
    var _useState11 = (0, _react.useState)(''),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      accountHolderName = _useState12[0],
      setAccountHolderName = _useState12[1];
    var _useState13 = (0, _react.useState)(''),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      accountHolderNameError = _useState14[0],
      setAccountHolderNameError = _useState14[1];
    var _useState15 = (0, _react.useState)(_Store.Store.getState().Reducer.GENERAL_DATA.bank_account_types),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      accountTypes = _useState16[0],
      setAccountTypes = _useState16[1];
    var _useState17 = (0, _react.useState)(null),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 2),
      accountTypeId = _useState18[0],
      setAccountTypeId = _useState18[1];
    var _useState19 = (0, _react.useState)(''),
      _useState20 = (0, _slicedToArray2.default)(_useState19, 2),
      accountTypeError = _useState20[0],
      setAccountTypeError = _useState20[1];
    var _useState21 = (0, _react.useState)(''),
      _useState22 = (0, _slicedToArray2.default)(_useState21, 2),
      IFSCCode = _useState22[0],
      setIFSCCode = _useState22[1];
    var _useState23 = (0, _react.useState)(''),
      _useState24 = (0, _slicedToArray2.default)(_useState23, 2),
      IFSCCodeError = _useState24[0],
      setIFSCCodeError = _useState24[1];
    var _useState25 = (0, _react.useState)(YES_NO_DATA[0].id),
      _useState26 = (0, _slicedToArray2.default)(_useState25, 2),
      optInId = _useState26[0],
      setOptInId = _useState26[1];
    var _useState27 = (0, _react.useState)(''),
      _useState28 = (0, _slicedToArray2.default)(_useState27, 2),
      optInIdError = _useState28[0],
      setOptInIdError = _useState28[1];
    (0, _react.useEffect)(function () {
      var subscribe = navigation.addListener('focus', function () {
        _updateDetails();
      });
      return subscribe;
    }, [navigation]);
    (0, _react.useEffect)(function () {
      setAccountNumberError('');
    }, [accountNumber]);
    (0, _react.useEffect)(function () {
      setAccountHolderNameError('');
    }, [accountHolderName]);
    (0, _react.useEffect)(function () {
      setIFSCCodeError('');
    }, [IFSCCode]);
    var _updateDetails = function _updateDetails() {
      var data = _Store.Store.getState().Reducer.SIGNUP_PROGRESS;
      if (data['status'] != 'PERSONAL_DETAIL_ADDED') {
        var bank_details = data.bank_details;
        setAccountNumber(bank_details.account_number);
        setAccountTypeId(bank_details.account_type_id);
        setAccountHolderName(bank_details.account_holder_name);
        setIFSCCode(bank_details.ifsc);
      }
    };
    var _handleAccountType = function _handleAccountType(id, status) {
      if (status == true) {
        setAccountTypeId(id);
        setAccountTypeError('');
      }
    };
    var _bankValidations = function _bankValidations() {
      var IFSC_Regex = /^(?=.*[a-zA-Z])(?=.*[0-9])[a-zA-Z0-9]+$/;
      if (accountNumber.length == 0) {
        setAccountNumberError('Account number cannot be empty');
        accountNumberRef.current.focus();
        return false;
      }
      if (accountTypeId == null || accountTypeId.length == 0) {
        setAccountTypeError('Bank account type is required');
        _reactNative.Keyboard.dismiss();
        return false;
      }
      if (accountHolderName.length == 0) {
        setAccountHolderNameError('Account holder name is required');
        accountHolderNameRef.current.focus();
        return false;
      }
      if (/^[a-zA-Z ]+$/.test(accountHolderName) == false) {
        setAccountHolderNameError('Enter a valid account holder name');
        accountHolderNameRef.current.focus();
        return false;
      }
      if (IFSC_Regex.test(IFSCCode) == false) {
        setIFSCCodeError('Enter a valid IFSC code');
        IFSCCodeRef.current.focus();
        return false;
      }
      return true;
    };
    var _handlePrimaryButton = function _handlePrimaryButton() {
      var is_bank_valid = _bankValidations();
      if (is_bank_valid == true) {
        _saveBankDetail();
      }
    };
    var _handleSubmit = function _handleSubmit() {
      setKycModalVisible(false);
      navigation.popToTop();
      navigation.navigate('home');
    };
    var _saveBankDetail = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        var api = 'kyc/save-bank';
        var isGet = false;
        var params = {
          account_number: accountNumber,
          account_holder_name: accountHolderName,
          account_type: accountTypeId,
          ifsc: IFSCCode
        };
        try {
          _reactNative.Keyboard.dismiss();
          setApiLoading(true);
          var response = yield (0, _Service.Service)(isGet, api, params);
          console.log('response', JSON.stringify(response), params);
          if (response.status_code == 200) {
            yield (0, _Helper._getSignupProgress)();
            navigation.navigate('nominee-details');
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
          }
          setApiLoading(false);
        } catch (error) {
          setApiLoading(false);
        }
      });
      return function _saveBankDetail() {
        return _ref.apply(this, arguments);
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
        }), (0, _jsxRuntime.jsxs)(_reactNative.ScrollView, {
          style: [_Theme.Styles.flexOne],
          keyboardShouldPersistTaps: 'always',
          bounces: false,
          showsVerticalScrollIndicator: false,
          contentContainerStyle: [_Theme.Styles.paddingHorizontal16],
          overScrollMode: 'never',
          children: [(0, _jsxRuntime.jsx)(_Card.KYCStepsCard, {
            step: 3,
            isKycCompleted: isKycCompleted
          }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24],
            children: "Bank details"
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.marginTop4, _Theme.Styles.marginBottom16],
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24],
              children: "Enter your bank details. We will do a penny drop verification, where an amount will deposit to your account."
            })
          }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
            label: "Bank account number",
            value: accountNumber,
            error: accountNumberError,
            inputRef: accountNumberRef,
            isMandatory: true,
            keyboardType: 'number-pad',
            returnKeyType: 'done',
            maxLength: 18,
            placeHolder: "Enter the account number",
            onSubmitEditing: function onSubmitEditing() {
              return accountNumberRef.current.blur();
            },
            onChangeText: function onChangeText(val) {
              setAccountNumber(val);
            }
          }), (0, _jsxRuntime.jsx)(_FormElement.DropdownList, {
            name: 'Account type',
            label: 'Select account type',
            error: accountTypeError,
            isMandatory: true,
            data: accountTypes,
            selectedId: accountTypeId,
            onSelect: _handleAccountType
          }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
            label: "Account holder name",
            value: accountHolderName,
            error: accountHolderNameError,
            inputRef: accountHolderNameRef,
            isMandatory: true,
            keyboardType: 'default',
            returnKeyType: 'next',
            placeHolder: "John Honai",
            autoCapitalize: 'words',
            onSubmitEditing: function onSubmitEditing() {
              return IFSCCodeRef.current.focus();
            },
            onChangeText: function onChangeText(val) {
              setAccountHolderName(val);
            }
          }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
            label: "IFSC code",
            value: IFSCCode,
            error: IFSCCodeError,
            inputRef: IFSCCodeRef,
            isMandatory: true,
            keyboardType: 'default',
            returnKeyType: 'done',
            maxLength: 11,
            autoCapitalize: 'characters',
            placeHolder: "Enter the IFSC code",
            onSubmitEditing: function onSubmitEditing() {
              return IFSCCodeRef.current.blur();
            },
            onChangeText: function onChangeText(val) {
              setIFSCCode(val);
            }
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.marginBottom16]
          })]
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.padding16],
          children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
            label: 'Continue',
            type: 2,
            loading: apiLoading,
            onPress: _handlePrimaryButton
          })
        })]
      }), kycModalVisible == true && (0, _jsxRuntime.jsx)(_Modal.KYCStatusModal, {
        show: kycModalVisible,
        type: 2,
        onClose: _handleSubmit,
        onSubmit: _handleSubmit
      }), (0, _jsxRuntime.jsx)(_Toast.ToastView, {})]
    });
  }
