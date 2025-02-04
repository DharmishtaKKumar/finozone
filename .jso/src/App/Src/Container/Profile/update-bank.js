  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = UpdateBank;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaView = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _native = _$$_REQUIRE(_dependencyMap[6]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[7]));
  var _Theme = _$$_REQUIRE(_dependencyMap[8]);
  var _converter = _$$_REQUIRE(_dependencyMap[9]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[10]);
  var _Button = _$$_REQUIRE(_dependencyMap[11]);
  var _Store = _$$_REQUIRE(_dependencyMap[12]);
  var _Service = _$$_REQUIRE(_dependencyMap[13]);
  var _Toast = _$$_REQUIRE(_dependencyMap[14]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[15]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function UpdateBank(props) {
    var navigation = (0, _native.useNavigation)();
    var accountNumberRef = (0, _react.useRef)();
    var IFSCCodeRef = (0, _react.useRef)();
    var accountHolderNameRef = (0, _react.useRef)();
    var _useState = (0, _react.useState)(false),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      apiLoading = _useState2[0],
      setApiLoading = _useState2[1];
    var _useState3 = (0, _react.useState)(''),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      accountNumber = _useState4[0],
      setAccountNumber = _useState4[1];
    var _useState5 = (0, _react.useState)(''),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      accountNumberError = _useState6[0],
      setAccountNumberError = _useState6[1];
    var _useState7 = (0, _react.useState)(''),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      accountHolderName = _useState8[0],
      setAccountHolderName = _useState8[1];
    var _useState9 = (0, _react.useState)(''),
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      accountHolderNameError = _useState10[0],
      setAccountHolderNameError = _useState10[1];
    var _useState11 = (0, _react.useState)(_Store.Store.getState().Reducer.GENERAL_DATA.bank_account_types),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      accountTypes = _useState12[0],
      setAccountTypes = _useState12[1];
    var _useState13 = (0, _react.useState)(null),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      accountTypeId = _useState14[0],
      setAccountTypeId = _useState14[1];
    var _useState15 = (0, _react.useState)(''),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      accountTypeError = _useState16[0],
      setAccountTypeError = _useState16[1];
    var _useState17 = (0, _react.useState)(''),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 2),
      IFSCCode = _useState18[0],
      setIFSCCode = _useState18[1];
    var _useState19 = (0, _react.useState)(''),
      _useState20 = (0, _slicedToArray2.default)(_useState19, 2),
      IFSCCodeError = _useState20[0],
      setIFSCCodeError = _useState20[1];
    (0, _react.useEffect)(function () {
      if (props.route.params.data != undefined) {
        setAccountHolderName(props.route.params.data.account_holder_name);
        setAccountTypeId(props.route.params.data.account_type);
        setAccountNumber(props.route.params.data.account_number);
        setIFSCCode(props.route.params.data.ifsc);
      }
    }, [props.route.params.data]);
    (0, _react.useEffect)(function () {
      setAccountNumberError('');
    }, [accountNumber]);
    (0, _react.useEffect)(function () {
      setAccountHolderNameError('');
    }, [accountHolderName]);
    (0, _react.useEffect)(function () {
      setIFSCCodeError('');
    }, [IFSCCode]);
    (0, _react.useEffect)(function () {
      setAccountTypeError('');
    }, [accountTypeId]);
    var _handleAccountType = function _handleAccountType(id, status) {
      if (status == true) {
        setAccountTypeId(id);
        setAccountTypeError('');
      }
    };
    var _goBack = function _goBack() {
      navigation.goBack();
    };
    function FocusAwareStatusBar(props) {
      var isFocused = (0, _native.useIsFocused)();
      return isFocused ? (0, _jsxRuntime.jsx)(_reactNative.StatusBar, Object.assign({}, props)) : null;
    }
    function _validateFields() {
      var name_regex = /^(?! )[A-Za-z\s]+$/;
      if (accountNumber.length == 0) {
        setAccountNumberError('Account number is required');
        accountNumberRef.current.focus();
        return false;
      }
      if (accountTypeId == null || accountTypeId.length == 0) {
        setAccountTypeError('Account type is required');
        return false;
      }
      if (accountHolderName.length == 0) {
        setAccountHolderNameError('Account holder name is required');
        accountHolderNameRef.current.focus();
        return false;
      }
      if (name_regex.test(accountHolderName) == false) {
        setAccountHolderNameError('Enter a valid account holder name');
        accountHolderNameRef.current.focus();
        return false;
      }
      if (/^[A-Za-z]{4}\d{7}$/.test(IFSCCode).length == 0) {
        setIFSCCodeError('Enter a valid IFSC code');
        IFSCCodeRef.current.focus();
        return false;
      }
      return true;
    }
    ;
    function _handleCancelButton() {
      navigation.goBack();
    }
    ;
    function _handleSaveButton() {
      var is_valid = _validateFields();
      if (is_valid) {
        _reactNative.Keyboard.dismiss();
        _updateBank();
      }
    }
    ;
    function _updateBank() {
      return _updateBank2.apply(this, arguments);
    }
    function _updateBank2() {
      _updateBank2 = (0, _asyncToGenerator2.default)(function* () {
        var get = false;
        var api = 'profile/bank/update';
        var params = {
          account_number: accountNumber,
          account_holder_name: accountHolderName,
          account_type: accountTypeId,
          ifsc: IFSCCode
        };
        try {
          setApiLoading(true);
          var response = yield (0, _Service.Service)(get, api, params);
          if (response.status_code == 200) {
            if (response.data.mandate_url != null) {
              navigation.replace('webview', {
                url: response.data.mandate_url,
                title: 'Create Mandate',
                type: 1
              });
            } else {
              navigation.goBack();
              _reactNativeToastMessage.default.show({
                type: 'success',
                text1: 'Bank details updated successfully'
              });
            }
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
          }
          setApiLoading(false);
        } catch (err) {}
      });
      return _updateBank2.apply(this, arguments);
    }
    ;
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaView.default, {
      style: [_Theme.Styles.flexOne],
      children: [(0, _jsxRuntime.jsx)(FocusAwareStatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.MODAL
      }), (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaView.default, {
        style: [_Theme.Styles.flexOne, _Theme.Styles.justifyFlexEnd, {
          backgroundColor: 'transparent'
        }],
        forceInset: _Theme.CONSTANTS.forceInset,
        children: [(0, _jsxRuntime.jsx)(_reactNative.KeyboardAvoidingView, {
          behavior: _reactNative.Platform.OS === 'ios' ? 'padding' : null,
          enabled: true,
          style: [_Theme.Styles.flexOne, _Theme.Styles.justifyFlexEnd],
          children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.borderTopRightRadius16, _Theme.Styles.flexOne, _Theme.Styles.borderTopLeftRadius16, _Theme.Styles.paddingHorizontal16, _Theme.Styles.maxHeightFull70, _Theme.Styles.justifyFlexEnd],
            children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.paddingVertical16],
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight23, _Theme.Styles.colorRaisinBlack],
                children: "Edit bank details"
              }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                activeOpacity: _Theme.CONSTANTS.activeOpacity,
                hitSlop: _Theme.Styles.hitSlop5,
                onPress: function onPress() {
                  return _goBack();
                },
                children: (0, _jsxRuntime.jsx)(Icon, {
                  name: 'close',
                  size: _Theme.CONSTANTS.Width24,
                  color: _Theme.COLORS.THEME_BLACK
                })
              })]
            }), (0, _jsxRuntime.jsxs)(_reactNative.ScrollView, {
              keyboardShouldPersistTaps: 'always',
              bounces: false,
              showsVerticalScrollIndicator: false,
              style: [_Theme.Styles.flexOne],
              contentContainerStyle: [_Theme.Styles.flexGrowOne],
              overScrollMode: 'never',
              children: [(0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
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
              })]
            }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.backgroundColorWhite, _Theme.Styles.paddingVertical16, _Theme.Styles.spaceBetween, _Theme.Styles.justifyFlexEnd],
              children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.flexTwo, _Theme.Styles.marginRight16],
                children: (0, _jsxRuntime.jsx)(_Button.LineButton, {
                  label: 'Cancel',
                  color: _Theme.COLORS.ERR_RED,
                  onPress: _handleCancelButton
                })
              }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.flexTwo],
                children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
                  type: 2,
                  label: "Save",
                  loading: apiLoading,
                  onPress: _handleSaveButton
                })
              })]
            })]
          })
        }), (0, _jsxRuntime.jsx)(_Toast.ToastView, {})]
      })]
    });
  }
