  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = EditSip;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaView = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _native = _$$_REQUIRE(_dependencyMap[6]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[7]));
  var _Theme = _$$_REQUIRE(_dependencyMap[8]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[9]);
  var _Button = _$$_REQUIRE(_dependencyMap[10]);
  var _Modal = _$$_REQUIRE(_dependencyMap[11]);
  var _Service = _$$_REQUIRE(_dependencyMap[12]);
  var _Toast = _$$_REQUIRE(_dependencyMap[13]);
  var _Helper = _$$_REQUIRE(_dependencyMap[14]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[15]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function EditSip(props) {
    var sipRef = (0, _react.useRef)();
    var otpRef = (0, _react.useRef)();
    var isFocused = (0, _native.useIsFocused)();
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(props.route.params.data),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      editData = _useState2[0],
      setEditData = _useState2[1];
    var _useState3 = (0, _react.useState)(0),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      sip = _useState4[0],
      setSip = _useState4[1];
    var _useState5 = (0, _react.useState)(''),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      sipError = _useState6[0],
      setSipError = _useState6[1];
    var _useState7 = (0, _react.useState)(null),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      sipDate = _useState8[0],
      setSipDate = _useState8[1];
    var _useState9 = (0, _react.useState)([]),
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      sipDatesAllowed = _useState10[0],
      setSipDatesAllowed = _useState10[1];
    var _useState11 = (0, _react.useState)(''),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      afterDate = _useState12[0],
      setAfterDate = _useState12[1];
    var _useState13 = (0, _react.useState)(false),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      sipCalendarVisible = _useState14[0],
      setSipCalendarVisible = _useState14[1];
    var _useState15 = (0, _react.useState)(false),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      apiLoading = _useState16[0],
      setApiLoading = _useState16[1];
    var _useState17 = (0, _react.useState)(''),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 2),
      otp = _useState18[0],
      setOtp = _useState18[1];
    var _useState19 = (0, _react.useState)(''),
      _useState20 = (0, _slicedToArray2.default)(_useState19, 2),
      otpError = _useState20[0],
      setOtpError = _useState20[1];
    var _useState21 = (0, _react.useState)(30),
      _useState22 = (0, _slicedToArray2.default)(_useState21, 2),
      timer = _useState22[0],
      setTimer = _useState22[1];
    var _useState23 = (0, _react.useState)(false),
      _useState24 = (0, _slicedToArray2.default)(_useState23, 2),
      modalVisible = _useState24[0],
      setModalVisible = _useState24[1];
    (0, _react.useEffect)(function () {
      var subscribe = navigation.addListener('focus', function () {
        _handleOTP();
      });
      return subscribe;
    }, [isFocused]);
    (0, _react.useEffect)(function () {
      if (timer > 0) {
        setTimeout(function () {
          return setTimer(timer - 1);
        }, 1000);
      }
    }, [timer]);
    (0, _react.useEffect)(function () {
      setEditData(props.route.params.data);
      setSip(props.route.params.data.amount);
      setSipDate(props.route.params.data.sip_date);
      setSipDatesAllowed(props.route.params.data.sip_dates);
    }, [props.route.params.data]);
    (0, _react.useEffect)(function () {
      _setAfterDate();
    }, [sipDate]);
    (0, _react.useEffect)(function () {
      setSipError('');
    }, [sip]);
    (0, _react.useEffect)(function () {
      setOtpError('');
    }, [otp]);
    var _setAfterDate = function _setAfterDate() {
      if (sipDate == 1 || sipDate == 21) {
        setAfterDate('st');
      } else if (sipDate == 2 || sipDate == 22) {
        setAfterDate('nd');
      } else if (sipDate == 3 || sipDate == 23) {
        setAfterDate('rd');
      } else {
        setAfterDate('th');
      }
    };
    function FocusAwareStatusBar(props) {
      var isFocused = (0, _native.useIsFocused)();
      return isFocused ? (0, _jsxRuntime.jsx)(_reactNative.StatusBar, Object.assign({}, props)) : null;
    }
    var _goBack = function _goBack() {
      navigation.goBack();
    };
    var _openSipCalendar = function _openSipCalendar() {
      setSipCalendarVisible(true);
    };
    function _handleDatePicker(date) {
      setSipDate(date.toString());
      setSipCalendarVisible(false);
    }
    var _closeModal = function _closeModal() {
      setModalVisible(false);
    };
    var _onNavigation = function _onNavigation() {
      setModalVisible(false);
      navigation.goBack();
    };
    var _validateFields = function _validateFields() {
      if (sip == 0) {
        setSipError('SIP cannot be empty');
        sipRef.current.focus();
        return false;
      }
      if (sip != 0) {
        if (/^[0-9]+$/.test(sip) == false || isNaN(sip) == true) {
          setSipError('Enter a valid SIP');
          sipRef.current.focus();
          return false;
        }
      }
      if (otp.length == 0) {
        setOtpError('Please enter OTP');
        otpRef.current.focus();
        return false;
      }
      if (otp.length != 4) {
        setOtpError('OTP must be of 4 digit');
        otpRef.current.focus();
        return false;
      }
      return true;
    };
    var _handleOTP = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        setTimer(30);
        var params = {
          type: 'Edit SIP'
        };
        var otp_response = yield (0, _Helper._sendAuthenticationOtp)(params);
        if (otp_response.status == true) {
          _reactNativeToastMessage.default.show({
            type: 'success',
            text1: 'OTP re-sent successfully'
          });
        } else {
          _reactNativeToastMessage.default.show({
            type: 'failure',
            text1: otp_response.message
          });
        }
      });
      return function _handleOTP() {
        return _ref.apply(this, arguments);
      };
    }();
    var _handlePrimaryButton = function () {
      var _ref2 = (0, _asyncToGenerator2.default)(function* () {
        var is_valid = _validateFields();
        if (is_valid == true) {
          _reactNative.Keyboard.dismiss();
          _reactNativeToastMessage.default.show({
            type: 'success',
            text1: 'SIP updated successfully'
          });
          setTimeout(function () {
            navigation.goBack();
          }, 2000);
          return;
          var is_get = false;
          var api = 'sip/edit';
          var params = {
            sip_id: editData.id,
            sip_date: Number(sipDate),
            amount: sip,
            type: null,
            otp: otp
          };
          try {
            setApiLoading(true);
            var response = yield (0, _Service.Service)(is_get, api, params);
            console.log("sip/edit response |", response, params);
            if (response.status_code == 200) {
              _reactNativeToastMessage.default.show({
                type: 'success',
                text1: 'SIP cancelled successfully'
              });
              setModalVisible(true);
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
        }
      });
      return function _handlePrimaryButton() {
        return _ref2.apply(this, arguments);
      };
    }();
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaView.default, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.justifyFlexEnd],
      forceInset: _Theme.CONSTANTS.forceInset,
      children: [(0, _jsxRuntime.jsx)(FocusAwareStatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.MODAL
      }), (0, _jsxRuntime.jsxs)(_reactNative.KeyboardAvoidingView, {
        behavior: _reactNative.Platform.OS === 'ios' ? 'padding' : null,
        enabled: true,
        style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite, _Theme.Styles.padding16, _Theme.Styles.borderTopLeftRadius16, _Theme.Styles.borderTopRightRadius16],
        children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.rowSpaceCenter, _Theme.Styles.marginBottom16],
          children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight24],
            children: "Edit SIP"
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
          bounces: false,
          showsVerticalScrollIndicator: false,
          style: [_Theme.Styles.flexOne],
          contentContainerStyle: [_Theme.Styles.flexGrowOne],
          keyboardShouldPersistTaps: 'always',
          children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight22],
            children: "Customize your SIP details"
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.borderRadius8, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorLiteDarkGreyish, _Theme.Styles.marginVertical16, _Theme.Styles.padding16],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeMedium, _Theme.Styles.colorSecondary, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
              children: "Name:"
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginTop4],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight26],
                children: editData.name
              })
            })]
          }), (0, _jsxRuntime.jsx)(_FormElement.AmountTextInput, {
            label: "Monthly SIP amount ",
            placeHolder: "5,000",
            value: sip,
            error: sipError,
            inputRef: sipRef,
            keyboardType: 'number-pad',
            maxLength: 7,
            returnKeyType: 'done',
            onSubmitEditing: function onSubmitEditing() {
              return sipRef.current.blur();
            },
            onChangeText: function onChangeText(value) {
              setSip(value);
            }
          }), (0, _jsxRuntime.jsxs)(_reactNative.Text, {
            style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.manropeSemiBold],
            children: ["Monthly SIP date ", (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.fontSize10, _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.manropeRegular],
              children: "(Same date every month)"
            })]
          }), (0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
            activeOpacity: _Theme.CONSTANTS.activeOpacity,
            onPress: function onPress() {
              return _openSipCalendar();
            },
            style: [_Theme.Styles.marginTop16, _Theme.Styles.height52,, _Theme.Styles.paddingHorizontal16, _Theme.Styles.borderRadius8, _Theme.Styles.rowSpaceCenter, _Theme.Styles.borderColorLiteDarkGreyish, _Theme.Styles.borderWidth1],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.colorBlackTheme],
              children: sipDate == null ? 'Choose a new date' : "" + sipDate + afterDate + " of every month"
            }), (0, _jsxRuntime.jsx)(Icon, {
              name: 'calendar',
              size: _Theme.CONSTANTS.Width24,
              color: _Theme.COLORS.GUN_SMOKE_GREY
            })]
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.padding16, _Theme.Styles.borderRadius8, _Theme.Styles.backgroundColorZircon, _Theme.Styles.marginVertical16],
            children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.rowCenter, _Theme.Styles.marginBottom4],
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorSecondary, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                children: "Confirmation OTP"
              }), (0, _jsxRuntime.jsx)(Icon, {
                name: 'info',
                size: _Theme.CONSTANTS.Width24,
                color: _Theme.COLORS.THEME_BLACK,
                style: [_Theme.Styles.marginLeft8]
              })]
            }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
              label: "",
              value: otp,
              error: otpError,
              inputRef: otpRef,
              keyboardType: 'number-pad',
              returnKeyType: 'done',
              placeHolder: "Eg: 1267",
              maxLength: 4,
              onChangeText: function onChangeText(val) {
                setOtp(val);
              }
            }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.justifyFlexEnd],
              children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                activeOpacity: _Theme.CONSTANTS.activeOpacity,
                disabled: timer > 0,
                onPress: function onPress() {
                  return _handleOTP();
                },
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeBold, _Theme.Styles.colorPrimary, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24],
                  children: "Resend OTP"
                })
              }), timer > 0 && (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                style: [_Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize12, _Theme.Styles.manropeBold, _Theme.Styles.lineHeight26],
                children: [' ', "in ", timer, " seconds"]
              })]
            })]
          })]
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.marginBottom8],
          children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
            label: 'Save',
            loading: apiLoading,
            type: 2,
            onPress: _handlePrimaryButton
          })
        })]
      }), sipCalendarVisible == true && (0, _jsxRuntime.jsx)(_Modal.SIPCalender, {
        show: sipCalendarVisible,
        datesAllowed: sipDatesAllowed,
        defaultDate: sipDate,
        onClose: function onClose() {
          return setSipCalendarVisible(false);
        },
        onSelectDate: _handleDatePicker
      }), (0, _jsxRuntime.jsx)(_Modal.InvestSuccessModal, {
        show: modalVisible,
        title: 'Investment successful',
        description: 'Your goal investment order payment has been successful. You can track the order in the orders listing. Wait for T+5 days to get the allocation updated in your account. ',
        onClose: _closeModal,
        label: 'Go back',
        onPrimaryButton: _onNavigation
      }), (0, _jsxRuntime.jsx)(_Toast.ToastView, {})]
    });
  }
