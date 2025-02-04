  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Invest;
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
  var _Modal = _$$_REQUIRE(_dependencyMap[12]);
  var _Service = _$$_REQUIRE(_dependencyMap[13]);
  var _Toast = _$$_REQUIRE(_dependencyMap[14]);
  var _Store = _$$_REQUIRE(_dependencyMap[15]);
  var _Helper = _$$_REQUIRE(_dependencyMap[16]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[17]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  var RADIO_DATA = [{
    id: 1,
    value: 'UPI',
    display_name: 'UPI'
  }, {
    id: 2,
    value: 'NETBANKING',
    display_name: 'Net banking'
  }];
  function Invest(props) {
    var otpRef = (0, _react.useRef)();
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(true),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      screenLoading = _useState2[0],
      setScreenLoading = _useState2[1];
    var _useState3 = (0, _react.useState)(props.route.params.from),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      investFrom = _useState4[0],
      setInvestFrom = _useState4[1];
    var _useState5 = (0, _react.useState)(RADIO_DATA[0].id),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      paymentId = _useState6[0],
      setPaymentId = _useState6[1];
    var _useState7 = (0, _react.useState)({}),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      investData = _useState8[0],
      setInvestData = _useState8[1];
    var _useState9 = (0, _react.useState)(30),
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      timer = _useState10[0],
      setTimer = _useState10[1];
    var _useState11 = (0, _react.useState)(''),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      paymentIdError = _useState12[0],
      setPaymentIdError = _useState12[1];
    var _useState13 = (0, _react.useState)(''),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      otp = _useState14[0],
      setOtp = _useState14[1];
    var _useState15 = (0, _react.useState)(''),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      otpError = _useState16[0],
      setOtpError = _useState16[1];
    var _useState17 = (0, _react.useState)(false),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 2),
      apiLoading = _useState18[0],
      setApiLoading = _useState18[1];
    var _useState19 = (0, _react.useState)(''),
      _useState20 = (0, _slicedToArray2.default)(_useState19, 2),
      investStyle = _useState20[0],
      setInvestStyle = _useState20[1];
    var _useState21 = (0, _react.useState)(''),
      _useState22 = (0, _slicedToArray2.default)(_useState21, 2),
      investColor = _useState22[0],
      setInvestColor = _useState22[1];
    var _useState23 = (0, _react.useState)(''),
      _useState24 = (0, _slicedToArray2.default)(_useState23, 2),
      investIcon = _useState24[0],
      setInvestIcon = _useState24[1];
    var _useState25 = (0, _react.useState)(false),
      _useState26 = (0, _slicedToArray2.default)(_useState25, 2),
      sipDateVisible = _useState26[0],
      setSipDateVisible = _useState26[1];
    var _useState27 = (0, _react.useState)(''),
      _useState28 = (0, _slicedToArray2.default)(_useState27, 2),
      sipDate = _useState28[0],
      setSipDate = _useState28[1];
    var _useState29 = (0, _react.useState)(''),
      _useState30 = (0, _slicedToArray2.default)(_useState29, 2),
      afterDate = _useState30[0],
      setAfterDate = _useState30[1];
    var _useState31 = (0, _react.useState)(''),
      _useState32 = (0, _slicedToArray2.default)(_useState31, 2),
      dateToday = _useState32[0],
      setDateToday = _useState32[1];
    var _useState33 = (0, _react.useState)(false),
      _useState34 = (0, _slicedToArray2.default)(_useState33, 2),
      mandateStatus = _useState34[0],
      setMandateStatus = _useState34[1];
    var _useState35 = (0, _react.useState)(''),
      _useState36 = (0, _slicedToArray2.default)(_useState35, 2),
      amountType = _useState36[0],
      setAmountType = _useState36[1];
    var _useState37 = (0, _react.useState)([]),
      _useState38 = (0, _slicedToArray2.default)(_useState37, 2),
      sipDatesAllowed = _useState38[0],
      setSipDatesAllowed = _useState38[1];
    var _useState39 = (0, _react.useState)(false),
      _useState40 = (0, _slicedToArray2.default)(_useState39, 2),
      modalVisible = _useState40[0],
      setModalVisible = _useState40[1];
    var _useState41 = (0, _react.useState)(false),
      _useState42 = (0, _slicedToArray2.default)(_useState41, 2),
      otpModalVisible = _useState42[0],
      setOtpModalVisible = _useState42[1];
    var _useState43 = (0, _react.useState)(false),
      _useState44 = (0, _slicedToArray2.default)(_useState43, 2),
      modalLoader = _useState44[0],
      setModalLoader = _useState44[1];
    (0, _react.useEffect)(function () {
      setInvestFrom(props.route.params.from);
    }, [props.route.params.from]);
    (0, _react.useEffect)(function () {
      var today = new Date();
      var date_today = today.getDate();
      setDateToday(date_today);
      var tomorrow = today.getDate() + 1;
      if (tomorrow > 28) {
        setSipDate('1');
      } else {
        setSipDate(tomorrow.toString());
      }
    }, []);
    (0, _react.useEffect)(function () {
      var backHandler = _reactNative.BackHandler.addEventListener('hardwareBackPress', function () {
        return apiLoading;
      });
      return function () {
        return backHandler.remove();
      };
    }, []);
    (0, _react.useEffect)(function () {
      var unsubscribe = navigation.addListener('focus', function () {
        setMandateStatus(false);
        if (props.route.params.from == 'goal') {
          if (props.route.params.data.type == null) {
            _getInvestmentSummary();
          } else {
            var data = props.route.params.data;
            var invest_data = {
              name: data.name,
              id: props.route.params.data.id,
              lumpsum: data.lumpsum != null ? data.lumpsum.amount : 0,
              sip: data.sip != null ? data.sip.amount : 0,
              tenure: data.tenure,
              step_sip: data.sip != null ? Number(data.sip.step_sip) : null,
              investment_style_id: data.investment_style_id,
              type: props.route.params.data.type
            };
            setInvestData(invest_data);
            setSipDatesAllowed(props.route.params.data.sip_dates);
            setMandateStatus(true);
            setScreenLoading(false);
          }
        } else {
          var _invest_data = {
            name: props.route.params.data.name,
            id: props.route.params.data.id,
            lumpsum: props.route.params.data.lumpsum != null ? props.route.params.data.lumpsum.amount : 0,
            sip: props.route.params.data.sip != null ? props.route.params.data.sip.amount : 0,
            step_sip: props.route.params.data.sip != null ? Number(props.route.params.data.sip.step_sip) : null,
            type: props.route.params.data.type
          };
          setInvestData(_invest_data);
          setSipDatesAllowed(props.route.params.data.sip_dates);
          if (_invest_data.sip != 0 && props.route.params.mandate_status == false) {
            setMandateStatus(false);
          } else {
            setMandateStatus(true);
          }
          setScreenLoading(false);
        }
      });
      return unsubscribe;
    }, [navigation]);
    (0, _react.useEffect)(function () {
      if (investData.sip != 0 && investData.lumpsum != 0) {
        setAmountType('SIP and lumpsum');
      } else if (investData.sip != 0) {
        setAmountType('SIP');
      } else {
        setAmountType('lumpsum');
      }
    }, [investData]);
    (0, _react.useEffect)(function () {
      if (timer > 0) {
        setTimeout(function () {
          return setTimer(timer - 1);
        }, 1000);
      }
    }, [timer]);
    (0, _react.useEffect)(function () {
      if (investFrom == 'mf') {
        return;
      }
      switch (investData.investment_style_id) {
        case 1:
          setInvestColor(_Theme.COLORS.ELF_GREEN);
          setInvestStyle('Conservative');
          setInvestIcon('rupees');
          break;
        case 2:
          setInvestColor(_Theme.COLORS.TEAL_BLUE);
          setInvestStyle('Balanced');
          setInvestIcon('money');
          break;
        case 3:
          setInvestColor(_Theme.COLORS.BUTTON_COLOR);
          setInvestStyle('Aggressive');
          setInvestIcon('bank');
          break;
        default:
          setInvestColor(_Theme.COLORS.SUCCESS_GREEN);
          setInvestStyle('Conservative');
          setInvestIcon('rupees');
          break;
      }
    }, [investData]);
    (0, _react.useEffect)(function () {
      _setAfterDate();
    }, [sipDate]);
    (0, _react.useEffect)(function () {
      if (mandateStatus == true) {
        var params = {
          type: investFrom == 'goal' ? 'Goal' : 'MF'
        };
        (0, _Helper._sendAuthenticationOtp)(params);
      }
    }, [mandateStatus]);
    (0, _react.useEffect)(function () {
      setOtpError('');
    }, [otp]);
    var _goBack = function _goBack() {
      navigation.goBack();
    };
    var _openCalendar = function _openCalendar() {
      setSipDateVisible(true);
    };
    var _handlePaymentChange = function _handlePaymentChange(id) {
      setPaymentId(id);
    };
    var _handleCloseOtpModal = function _handleCloseOtpModal(status) {
      setOtpModalVisible(status);
    };
    var _closeModal = function _closeModal() {
      var type = investFrom;
      setModalVisible(false);
      if (type == 'goal') {
        navigation.navigate('life-goals');
      } else {
        navigation.navigate('explore-fund');
      }
    };
    var _onNavigation = function _onNavigation() {
      setModalVisible(false);
      navigation.popToTop();
      navigation.navigate('orders');
    };
    var _handleResendOTP = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        setTimer(30);
        var params = {
          type: investFrom == 'goal' ? 'Goal' : 'MF'
        };
        var otp_response = yield (0, _Helper._sendAuthenticationOtp)(params);
        if (otp_response.status == true) {
          _reactNativeToastMessage.default.show({
            type: 'success',
            text1: 'otp re-sent successfully'
          });
        } else {
          _reactNativeToastMessage.default.show({
            type: 'failure',
            text1: otp_response.message
          });
        }
      });
      return function _handleResendOTP() {
        return _ref.apply(this, arguments);
      };
    }();
    function _handleDatePicker(date) {
      setSipDate(date.toString());
      setSipDateVisible(false);
    }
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
    var _getInvestmentSummary = function () {
      var _ref2 = (0, _asyncToGenerator2.default)(function* () {
        var api = 'goal/summary';
        var is_get = false;
        var params = {
          goal_id: props.route.params.data.id,
          type: props.route.params.data.type
        };
        try {
          setScreenLoading(true);
          var response = yield (0, _Service.Service)(is_get, api, params);
          console.log(api, 'response', JSON.stringify(response));
          if (response.status_code == 200) {
            var data = response.data;
            var invest_data = {
              name: data.goal,
              id: props.route.params.data.id,
              lumpsum: data.lumpsum != null ? data.lumpsum.amount : 0,
              sip: data.sip != null ? data.sip.amount : 0,
              tenure: data.tenure,
              step_sip: data.sip != null ? Number(data.sip.step_sip) : null,
              investment_style_id: data.investment_style_id,
              type: props.route.params.data.type
            };
            setInvestData(invest_data);
            var sip_dates = data.sip_dates.split(',');
            var sip_dates_format = sip_dates.map(function (item) {
              return Number(item);
            });
            setSipDatesAllowed(sip_dates_format);
            if (data.sip != null && data.mandate_status == false) {
              setMandateStatus(data.mandate_status);
            } else {
              setMandateStatus(true);
            }
            setScreenLoading(false);
          }
        } catch (error) {
          setScreenLoading(false);
        }
      });
      return function _getInvestmentSummary() {
        return _ref2.apply(this, arguments);
      };
    }();
    var _handlePrimaryButton = function () {
      var _ref3 = (0, _asyncToGenerator2.default)(function* () {
        _reactNative.Keyboard.dismiss();
        if (investData.sip != 0 && mandateStatus == false) {
          _getCreateMandate(true);
          return;
        } else if (otp == 0) {
          setOtpModalVisible(true);
        }
      });
      return function _handlePrimaryButton() {
        return _ref3.apply(this, arguments);
      };
    }();
    var _investApi = function () {
      var _ref4 = (0, _asyncToGenerator2.default)(function* (otp) {
        setModalLoader(true);
        var api = investFrom == 'goal' ? 'goal/invest' : 'mf/invest';
        var is_get = false;
        var params = {
          type: props.route.params.data.type,
          lumpsum: null,
          payment_type: paymentId == 1 ? 'UPI' : 'NETBANKING',
          sip: null,
          otp: otp
        };
        if (investData.lumpsum != 0) {
          params.lumpsum = {
            amount: investData.lumpsum
          };
        }
        if (investFrom == 'goal') {
          params.goal_id = investData.id;
          if (investData.sip != 0) {
            params.sip = {
              amount: investData.sip,
              date: Number(sipDate)
            };
          } else {
            params.sip = null;
          }
        } else {
          params.mf_id = investData.id;
          if (investData.sip != 0) {
            params.sip = {
              amount: investData.sip,
              date: Number(sipDate),
              step_sip: investData.step_sip
            };
          } else {
            params.sip = null;
          }
        }
        try {
          setApiLoading(true);
          var response = yield (0, _Service.Service)(is_get, api, params);
          console.log(api, ' invest api |', JSON.stringify(response), params);
          if (response.status_code == 200) {
            setModalLoader(false);
            var payment_url = response.data.payment_url;
            if (payment_url != null && payment_url.length != 0) {
              setOtpModalVisible(false);
              navigation.navigate('webview', {
                url: payment_url,
                title: 'Payment',
                type: 3,
                from: investFrom,
                paramsData: params,
                amountType: amountType
              });
            }
            setApiLoading(false);
            setModalLoader(false);
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
            setModalLoader(false);
            setApiLoading(false);
          }
        } catch (error) {
          setApiLoading(false);
          setModalLoader(false);
          setOtpModalVisible(false);
          console.log(api + ' error |', error);
        }
      });
      return function _investApi(_x) {
        return _ref4.apply(this, arguments);
      };
    }();
    var _getCreateMandate = function () {
      var _ref5 = (0, _asyncToGenerator2.default)(function* (is_create) {
        var api = 'mandate/check';
        var is_get = false;
        var params = {
          create: is_create
        };
        if (is_create == true) {
          setApiLoading(true);
        }
        try {
          var response = yield (0, _Service.Service)(is_get, api, params);
          console.log("mandate/check response |", response, params);
          if (response.status_code == 200) {
            setMandateStatus(response.data.status);
            if (is_create) {
              if (response.data.mandate_url != null) {
                navigation.navigate('webview', {
                  url: response.data.mandate_url,
                  title: 'Create Mandate',
                  type: 1,
                  from: investFrom,
                  paramsData: investData
                });
              } else {
                _reactNativeToastMessage.default.show({
                  type: 'failure',
                  text1: 'unable to create mandate, please try again later'
                });
              }
              setApiLoading(false);
            }
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
            if (is_create) {
              setApiLoading(false);
            }
          }
          setApiLoading(false);
          setScreenLoading(false);
        } catch (error) {
          setApiLoading(false);
        }
      });
      return function _getCreateMandate(_x2) {
        return _ref5.apply(this, arguments);
      };
    }();
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaView.default, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.justifyFlexEnd, _Theme.Styles.backgroundColorModal],
      forceInset: _Theme.CONSTANTS.forceInset,
      children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.MODAL
      }), (0, _jsxRuntime.jsxs)(_reactNative.KeyboardAvoidingView, {
        behavior: _reactNative.Platform.OS === 'ios' ? 'padding' : null,
        enabled: true,
        style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite, _Theme.Styles.padding16, _Theme.Styles.borderTopLeftRadius16, _Theme.Styles.borderTopRightRadius16],
        children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.rowSpace],
          children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight22, _Theme.Styles.flexOne],
            children: investData == null ? undefined : investData.name
          }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
            disabled: apiLoading,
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
        }), screenLoading == true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.flexOne, _Theme.Styles.center],
          children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
            size: 'small',
            color: _Theme.COLORS.PRIMARY_COLOR
          })
        }) : (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.flexOne],
          children: [(0, _jsxRuntime.jsxs)(_reactNative.ScrollView, {
            bounces: false,
            showsVerticalScrollIndicator: false,
            style: [_Theme.Styles.flexOne],
            contentContainerStyle: [_Theme.Styles.flexGrowOne],
            keyboardShouldPersistTaps: 'always',
            children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingTop16, _Theme.Styles.marginTop20, _Theme.Styles.backgroundColorGreyWhite, _Theme.Styles.borderRadius8, _Theme.Styles.row, _Theme.Styles.flexWrap],
              children: [investData.lumpsum != 0 && (0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.marginBottom16, _Theme.Styles.fullWidth50],
                children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                  style: [_Theme.Styles.marginBottom4],
                  children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                    style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorSecondary, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                    children: "Lumpsum Amount"
                  })
                }), (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                  children: ["\u20B9", (0, _converter._formatToRupees)(investData.lumpsum)]
                })]
              }), investData.sip != 0 && (0, _jsxRuntime.jsxs)(_react.Fragment, {
                children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
                  style: [_Theme.Styles.marginBottom16, _Theme.Styles.fullWidth50],
                  children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                    style: [_Theme.Styles.marginBottom4],
                    children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                      style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorSecondary, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                      children: "SIP Amount"
                    })
                  }), (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                    style: [_Theme.Styles.manropeBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                    children: ["\u20B9", (0, _converter._formatToRupees)(investData.sip)]
                  })]
                }), investData.tenure != undefined && (0, _jsxRuntime.jsxs)(_reactNative.View, {
                  style: [_Theme.Styles.marginBottom16, _Theme.Styles.fullWidth50],
                  children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                    style: [_Theme.Styles.marginBottom4],
                    children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                      style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorSecondary, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                      children: "Tenure"
                    })
                  }), (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                    style: [_Theme.Styles.manropeBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                    children: [investData.tenure, " ", investData.tenure > 1 ? 'years' : 'year']
                  })]
                }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
                  style: [_Theme.Styles.marginBottom16, _Theme.Styles.fullWidth50],
                  children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                    style: [_Theme.Styles.marginBottom4],
                    children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                      style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorSecondary, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                      children: "Step up SIP"
                    })
                  }), (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                    style: [_Theme.Styles.manropeBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                    children: [investData.step_sip, "%"]
                  })]
                })]
              })]
            }), investFrom == 'goal' && (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.marginTop16, _Theme.Styles.padding16, _Theme.Styles.borderRadius8, _Theme.Styles.rowSpaceCenter, _Theme.Styles.borderWidth1, {
                borderColor: investColor
              }],
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                children: "Investment style"
              }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.rowCenter],
                children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, {
                    color: investColor
                  }],
                  children: investStyle
                }), (0, _jsxRuntime.jsx)(Icon, {
                  name: investIcon,
                  size: _Theme.CONSTANTS.Width24,
                  color: investColor,
                  style: [_Theme.Styles.marginLeft8]
                })]
              })]
            }), investData.sip != 0 && (0, _jsxRuntime.jsxs)(_react.Fragment, {
              children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.marginTop16],
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorSecondaryGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                  children: "Monthly SIP date"
                })
              }), (0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
                activeOpacity: _Theme.CONSTANTS.activeOpacity,
                onPress: function onPress() {
                  return _openCalendar();
                },
                style: [_Theme.Styles.marginTop16, _Theme.Styles.height52,, _Theme.Styles.paddingHorizontal16, _Theme.Styles.borderRadius8, _Theme.Styles.rowSpaceCenter, _Theme.Styles.borderColorLiteDarkGreyish, _Theme.Styles.borderWidth1],
                children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.colorBlackTheme],
                  children: "" + sipDate + afterDate + " of every month"
                }), (0, _jsxRuntime.jsx)(Icon, {
                  name: 'calendar',
                  size: _Theme.CONSTANTS.Width24,
                  color: _Theme.COLORS.GUN_SMOKE_GREY
                })]
              }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.rowCenter, _Theme.Styles.padding8, _Theme.Styles.backgroundColorAlertOrangeDull, _Theme.Styles.borderRadius8, _Theme.Styles.marginTop16],
                children: [(0, _jsxRuntime.jsx)(Icon, {
                  name: 'info',
                  size: _Theme.CONSTANTS.Width24,
                  color: _Theme.COLORS.ALERT_ORANGE,
                  style: [_Theme.Styles.marginRight8]
                }), (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorAlertOrange, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                  children: ["Your SIP is starting ", Number(sipDate) > dateToday ? 'this' : 'next', " month"]
                })]
              })]
            }), (0, _jsxRuntime.jsx)(_react.Fragment, {
              children: (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.marginTop16],
                children: (0, _jsxRuntime.jsx)(_FormElement.RadioGroup, {
                  data: RADIO_DATA,
                  label: 'Payment method',
                  selectedId: paymentId,
                  error: paymentIdError,
                  onChange: _handlePaymentChange
                })
              })
            })]
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.paddingTop16],
            children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
              label: mandateStatus == true ? 'Invest' : 'Create mandate',
              type: 2,
              loading: apiLoading,
              onPress: _handlePrimaryButton
            })
          })]
        })]
      }), (0, _jsxRuntime.jsx)(_Toast.ToastView, {}), sipDateVisible == true && (0, _jsxRuntime.jsx)(_Modal.SIPCalender, {
        show: sipDateVisible,
        datesAllowed: sipDatesAllowed,
        defaultDate: sipDate,
        onClose: function onClose() {
          return setSipDateVisible(false);
        },
        onSelectDate: _handleDatePicker
      }), (0, _jsxRuntime.jsx)(_Modal.InvestSuccessModal, {
        show: modalVisible,
        title: 'Investment successful',
        description: 'Your goal investment order payment has been successful. You can track the order in the orders listing. Wait for T+5 days to get the allocation updated in your account. ',
        onClose: _closeModal,
        label: 'View order',
        onPrimaryButton: _onNavigation
      }), otpModalVisible == true && (0, _jsxRuntime.jsx)(_Modal.VerifyOtpModal, {
        show: otpModalVisible,
        apiLoader: modalLoader,
        type: investFrom == 'goal' ? 'Goal' : 'MF',
        onClose: function onClose() {
          return _handleCloseOtpModal(false);
        },
        onResendOtp: function onResendOtp() {
          return _handleResendOTP();
        },
        onSubmit: _investApi
      })]
    });
  }
