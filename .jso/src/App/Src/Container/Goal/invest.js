  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Invest;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[5]);
  var _native = _$$_REQUIRE(_dependencyMap[6]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[7]));
  var _Theme = _$$_REQUIRE(_dependencyMap[8]);
  var _converter = _$$_REQUIRE(_dependencyMap[9]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[10]);
  var _Button = _$$_REQUIRE(_dependencyMap[11]);
  var _Modal = _$$_REQUIRE(_dependencyMap[12]);
  var _Service = _$$_REQUIRE(_dependencyMap[13]);
  var _Store = _$$_REQUIRE(_dependencyMap[14]);
  var _Helper = _$$_REQUIRE(_dependencyMap[15]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[16]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  var UPI_APPS = [{
    name: 'Google Pay',
    icon: _$$_REQUIRE(_dependencyMap[17]),
    ios: 'gpay',
    android: 'com.google.android.apps.nbu.paisa.user'
  }, {
    name: 'PhonePe',
    icon: _$$_REQUIRE(_dependencyMap[18]),
    ios: 'phonepe',
    android: 'com.phonepe.app'
  }, {
    name: 'Paytm',
    icon: _$$_REQUIRE(_dependencyMap[19]),
    ios: 'paytmmp',
    android: 'net.one97.paytm'
  }];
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
    var UpiIntent = _reactNative.NativeModules.UpiIntent;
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
      _useState0 = (0, _slicedToArray2.default)(_useState9, 2),
      timer = _useState0[0],
      setTimer = _useState0[1];
    var _useState1 = (0, _react.useState)(''),
      _useState10 = (0, _slicedToArray2.default)(_useState1, 2),
      paymentIdError = _useState10[0],
      setPaymentIdError = _useState10[1];
    var _useState11 = (0, _react.useState)(''),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      otp = _useState12[0],
      setOtp = _useState12[1];
    var _useState13 = (0, _react.useState)(''),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      otpError = _useState14[0],
      setOtpError = _useState14[1];
    var _useState15 = (0, _react.useState)(false),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      apiLoading = _useState16[0],
      setApiLoading = _useState16[1];
    var _useState17 = (0, _react.useState)(''),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 2),
      investStyle = _useState18[0],
      setInvestStyle = _useState18[1];
    var _useState19 = (0, _react.useState)(''),
      _useState20 = (0, _slicedToArray2.default)(_useState19, 2),
      investColor = _useState20[0],
      setInvestColor = _useState20[1];
    var _useState21 = (0, _react.useState)(''),
      _useState22 = (0, _slicedToArray2.default)(_useState21, 2),
      investIcon = _useState22[0],
      setInvestIcon = _useState22[1];
    var _useState23 = (0, _react.useState)(false),
      _useState24 = (0, _slicedToArray2.default)(_useState23, 2),
      sipDateVisible = _useState24[0],
      setSipDateVisible = _useState24[1];
    var _useState25 = (0, _react.useState)(''),
      _useState26 = (0, _slicedToArray2.default)(_useState25, 2),
      sipDate = _useState26[0],
      setSipDate = _useState26[1];
    var _useState27 = (0, _react.useState)(''),
      _useState28 = (0, _slicedToArray2.default)(_useState27, 2),
      afterDate = _useState28[0],
      setAfterDate = _useState28[1];
    var _useState29 = (0, _react.useState)(''),
      _useState30 = (0, _slicedToArray2.default)(_useState29, 2),
      dateToday = _useState30[0],
      setDateToday = _useState30[1];
    var _useState31 = (0, _react.useState)(false),
      _useState32 = (0, _slicedToArray2.default)(_useState31, 2),
      mandateStatus = _useState32[0],
      setMandateStatus = _useState32[1];
    var _useState33 = (0, _react.useState)(''),
      _useState34 = (0, _slicedToArray2.default)(_useState33, 2),
      amountType = _useState34[0],
      setAmountType = _useState34[1];
    var _useState35 = (0, _react.useState)([]),
      _useState36 = (0, _slicedToArray2.default)(_useState35, 2),
      sipDatesAllowed = _useState36[0],
      setSipDatesAllowed = _useState36[1];
    var _useState37 = (0, _react.useState)(false),
      _useState38 = (0, _slicedToArray2.default)(_useState37, 2),
      modalVisible = _useState38[0],
      setModalVisible = _useState38[1];
    var _useState39 = (0, _react.useState)(false),
      _useState40 = (0, _slicedToArray2.default)(_useState39, 2),
      otpModalVisible = _useState40[0],
      setOtpModalVisible = _useState40[1];
    var _useState41 = (0, _react.useState)(false),
      _useState42 = (0, _slicedToArray2.default)(_useState41, 2),
      modalLoader = _useState42[0],
      setModalLoader = _useState42[1];
    var _useState43 = (0, _react.useState)(''),
      _useState44 = (0, _slicedToArray2.default)(_useState43, 2),
      upi = _useState44[0],
      setUpi = _useState44[1];
    var _useState45 = (0, _react.useState)(''),
      _useState46 = (0, _slicedToArray2.default)(_useState45, 2),
      upiError = _useState46[0],
      setUpiError = _useState46[1];
    var _useState47 = (0, _react.useState)({
        type: '',
        pkg: ''
      }),
      _useState48 = (0, _slicedToArray2.default)(_useState47, 2),
      upiType = _useState48[0],
      setUpiType = _useState48[1];
    var _useState49 = (0, _react.useState)(false),
      _useState50 = (0, _slicedToArray2.default)(_useState49, 2),
      showUpiLoader = _useState50[0],
      setShowUpiLoader = _useState50[1];
    var _useState51 = (0, _react.useState)(''),
      _useState52 = (0, _slicedToArray2.default)(_useState51, 2),
      orderId = _useState52[0],
      setOrderId = _useState52[1];
    var _useState53 = (0, _react.useState)([]),
      _useState54 = (0, _slicedToArray2.default)(_useState53, 2),
      installedUpiApps = _useState54[0],
      setInstalledUpiApps = _useState54[1];
    (0, _react.useEffect)(function () {
      setInvestFrom(props.route.params.from);
    }, [props.route.params.from]);
    (0, _react.useEffect)(function () {
      var _fetchInstalledUpiApps = function () {
        var _ref = (0, _asyncToGenerator2.default)(function* () {
          try {
            var result = yield UpiIntent.getInstalledUpiApps();
            var packages = _reactNative.Platform.OS === 'android' ? typeof result === 'string' ? JSON.parse(result) : result || [] : result || [];
            setInstalledUpiApps(Array.isArray(packages) ? packages : []);
          } catch (e) {
            setInstalledUpiApps([]);
          }
        });
        return function _fetchInstalledUpiApps() {
          return _ref.apply(this, arguments);
        };
      }();
      _fetchInstalledUpiApps();
    }, []);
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
        if (props.route.params.from == 'goal') {
          if (props.route.params.data.type == null) {
            _getInvestmentSummary();
          } else {
            var _props$route$params, _props$route$params2;
            var data = props.route.params.data;
            var invest_data = {
              name: data.name,
              id: props.route.params.data.id,
              lumpsum: data.lumpsum != null ? data.lumpsum.amount : 0,
              sip: data.sip != null ? data.sip.amount : 0,
              tenure: data.tenure,
              step_sip: data.sip != null ? Number(data.sip.step_sip) : null,
              investment_style_id: data.investment_style_id,
              type: props.route.params.data.type,
              mandate_status_data: (_props$route$params = props.route.params) == null ? undefined : _props$route$params.data.mandate_status
            };
            setInvestData(invest_data);
            setSipDatesAllowed(props.route.params.data.sip_dates);
            setMandateStatus((_props$route$params2 = props.route.params) == null ? undefined : _props$route$params2.data.mandate_status);
            setScreenLoading(false);
          }
        } else {
          var _props$route$params3, _props$route$params4;
          var _invest_data = {
            name: props.route.params.data.name,
            id: props.route.params.data.id,
            lumpsum: props.route.params.data.lumpsum != null ? props.route.params.data.lumpsum.amount : 0,
            sip: props.route.params.data.sip != null ? props.route.params.data.sip.amount : 0,
            step_sip: props.route.params.data.sip != null ? Number(props.route.params.data.sip.step_sip) : null,
            type: props.route.params.data.type,
            mandate_status_data: (_props$route$params3 = props.route.params) == null ? undefined : _props$route$params3.data.mandate_status
          };
          setInvestData(_invest_data);
          setSipDatesAllowed(props.route.params.data.sip_dates);
          setMandateStatus((_props$route$params4 = props.route.params) == null ? undefined : _props$route$params4.data.mandate_status);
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
      setUpiError('');
    }, [upi]);
    (0, _react.useEffect)(function () {
      if (timer > 0) {
        setTimeout(function () {
          return setTimer(timer - 1);
        }, 1000);
      }
    }, [timer]);
    (0, _react.useEffect)(function () {
      if (investFrom == 'mf' || investFrom == 'basket') {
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
    var _handleUpiSelect = function _handleUpiSelect(pkg, type, name) {
      setUpiType({
        type: type,
        pkg: pkg
      });
      setUpiError('');
      _reactNative.Keyboard.dismiss();
    };
    var _launchUpiApp = function () {
      var _ref2 = (0, _asyncToGenerator2.default)(function* (uri) {
        try {
          var response = yield UpiIntent.launchApp(uri, upiType.pkg);
          return true;
        } catch (e) {
          return false;
        }
      });
      return function _launchUpiApp(_x) {
        return _ref2.apply(this, arguments);
      };
    }();
    var _handleUpiSuccess = function _handleUpiSuccess() {
      setShowUpiLoader(false);
      setModalVisible(true);
    };
    var _handleUpiFailed = function _handleUpiFailed(reason) {
      setShowUpiLoader(false);
      _reactNativeToastMessage.default.show({
        type: 'failure',
        text1: reason || 'Payment failed'
      });
    };
    var _handleUpiTimeout = function _handleUpiTimeout() {
      setShowUpiLoader(false);
      _reactNativeToastMessage.default.show({
        type: 'success',
        text1: 'Payment is being processed',
        text2: 'Check the Orders tab for the final status.'
      });
      try {
        navigation.navigate('orders');
      } catch (e) {
        try {
          navigation.navigate('home');
        } catch (_) {}
      }
    };
    var _handleCloseOtpModal = function _handleCloseOtpModal(status) {
      setOtpModalVisible(status);
    };
    var _closeModal = function _closeModal() {
      var type = investFrom;
      setModalVisible(false);
      if (type == 'goal') {
        navigation.navigate('life-goals');
      } else if (type == 'basket') {
        navigation.popToTop();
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
      var _ref3 = (0, _asyncToGenerator2.default)(function* () {
        setTimer(30);
        var params = {
          type: investFrom == 'goal' ? 'Goal' : investFrom == 'basket' ? 'Basket' : 'MF'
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
        return _ref3.apply(this, arguments);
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
      var _ref4 = (0, _asyncToGenerator2.default)(function* () {
        var api = 'goal/summary';
        var is_get = false;
        var params = {
          goal_id: props.route.params.data.id,
          type: props.route.params.data.type
        };
        try {
          setScreenLoading(true);
          var response = yield (0, _Service.Service)(is_get, api, params);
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
              type: props.route.params.data.type,
              mandate_status_data: data.mandate_status
            };
            setInvestData(invest_data);
            var sip_dates = data.sip_dates.split(',');
            var sip_dates_format = sip_dates.map(function (item) {
              return Number(item);
            });
            setSipDatesAllowed(sip_dates_format);
            if (data.sip != null && data.sip.amount > 0 && investData.mandate_status_data == false) {
              _getMandateCheck(true, data.sip.amount);
            } else {
              setMandateStatus(invest_data.mandate_status_data);
              setScreenLoading(false);
            }
          }
        } catch (error) {
          setScreenLoading(false);
        }
      });
      return function _getInvestmentSummary() {
        return _ref4.apply(this, arguments);
      };
    }();
    var _handlePrimaryButton = function () {
      var _ref5 = (0, _asyncToGenerator2.default)(function* () {
        _reactNative.Keyboard.dismiss();
        if (investData.mandate_status_data == false && investData.sip != 0) {
          _getMandateCheck(true, investData.sip);
          return;
        } else if (otp == 0) {
          setOtpModalVisible(true);
        }
      });
      return function _handlePrimaryButton() {
        return _ref5.apply(this, arguments);
      };
    }();
    var _pollBasketPaymentUri = function _pollBasketPaymentUri(orderId, isUpi, paramsData) {
      var POLL_INTERVAL_MS = 2500;
      var POLL_TIMEOUT_MS = 60000;
      var startedAt = Date.now();
      var TERMINAL_FAILURES = ['FAILED', 'EXPIRED', 'CANCELLED', 'REJECTED'];
      var stopLoader = function stopLoader() {
        return setShowUpiLoader(false);
      };
      var _tick = function () {
        var _ref6 = (0, _asyncToGenerator2.default)(function* () {
          try {
            var response = yield (0, _Service.Service)(true, "baskets/v2/payment/get-uri/" + orderId);
            if ((response == null ? undefined : response.status_code) === 200) {
              var data = response.data || {};
              var status = String(data.payment_status || '').toUpperCase();
              if (data.ready && data.payment_url) {
                if (isUpi) {
                  if (typeof data.payment_url === 'string' && data.payment_url.includes('upi://')) {
                    if (upiType.pkg !== '') {
                      var launched = yield _launchUpiApp(data.payment_url);
                      if (!launched) {
                        stopLoader();
                        _reactNativeToastMessage.default.show({
                          type: 'failure',
                          text1: 'UPI app not available. Please install the selected app or pick a different one.'
                        });
                        return;
                      }
                    } else {}
                  } else {
                    stopLoader();
                    _reactNativeToastMessage.default.show({
                      type: 'failure',
                      text1: 'Invalid UPI payment URL received'
                    });
                  }
                } else {
                  stopLoader();
                  navigation.navigate('webview', {
                    url: data.payment_url,
                    title: 'Payment',
                    type: 3,
                    from: investFrom,
                    paramsData: paramsData,
                    amountType: amountType,
                    orderId: orderId
                  });
                }
                return;
              }
              if (TERMINAL_FAILURES.includes(status)) {
                stopLoader();
                _reactNativeToastMessage.default.show({
                  type: 'failure',
                  text1: 'Payment ' + status.toLowerCase() + '. Please try again.'
                });
                return;
              }
            } else if ((response == null ? undefined : response.status_code) === 404) {
              stopLoader();
              _reactNativeToastMessage.default.show({
                type: 'failure',
                text1: 'Order not found'
              });
              return;
            }
            if (Date.now() - startedAt > POLL_TIMEOUT_MS) {
              stopLoader();
              _reactNativeToastMessage.default.show({
                type: 'failure',
                text1: 'Taking longer than expected. Please retry from orders.'
              });
              return;
            }
            setTimeout(_tick, POLL_INTERVAL_MS);
          } catch (error) {
            if (Date.now() - startedAt > POLL_TIMEOUT_MS) {
              stopLoader();
              _reactNativeToastMessage.default.show({
                type: 'failure',
                text1: 'Unable to fetch payment status. Please retry.'
              });
              return;
            }
            setTimeout(_tick, POLL_INTERVAL_MS);
          }
        });
        return function tick() {
          return _ref6.apply(this, arguments);
        };
      }();
      _tick();
    };
    var _investApi = function () {
      var _ref7 = (0, _asyncToGenerator2.default)(function* (otp) {
        setModalLoader(true);
        var api = investFrom == 'goal' ? 'goal/invest' : investFrom == 'basket' ? 'baskets/v2/invest' : 'mf/v2/invest';
        var is_get = false;
        var params = investFrom == 'basket' ? {
          type: props.route.params.data.type,
          basket_id: props.route.params.data.id,
          lumpsum: null,
          payment_type: paymentId == 1 ? 'UPI' : 'NETBANKING',
          sip: null,
          otp: otp
        } : {
          type: props.route.params.data.type,
          lumpsum: null,
          payment_type: paymentId == 1 ? 'UPI' : 'NETBANKING',
          sip: null,
          otp: otp
        };
        if (paymentId == 1) {
          params.upi_method = upiType.pkg !== '' ? 'uri' : 'collect';
          params.upi_id = upiType.pkg !== '' ? null : upi;
        } else {
          params.upi_method = null;
          params.upi_id = null;
        }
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
        } else if (investFrom == 'basket') {
          params.basket_id = investData.id;
          if (investData.sip != 0) {
            params.sip = {
              amount: investData.sip,
              date: Number(sipDate),
              step_sip: investData.step_sip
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
          if (response.status_code == 200) {
            var _response$data, _response$data$order_, _response$data2;
            setModalLoader(false);
            setOtpModalVisible(false);
            var payment_url = response == null ? undefined : (_response$data = response.data) == null ? undefined : _response$data.payment_url;
            var order_id = (_response$data$order_ = response == null ? undefined : (_response$data2 = response.data) == null ? undefined : _response$data2.order_id) != null ? _response$data$order_ : '';
            if (paymentId == 1) {
              setOrderId(order_id);
              if (payment_url != null && payment_url && payment_url != null && payment_url.includes("upi://")) {
                if (upiType.pkg !== '') {
                  var launched = yield _launchUpiApp(payment_url);
                  if (launched) {
                    setShowUpiLoader(true);
                  } else {
                    _reactNativeToastMessage.default.show({
                      type: 'failure',
                      text1: 'UPI app not available. Please install the selected app or pick a different one.'
                    });
                  }
                } else {
                  setShowUpiLoader(true);
                }
              } else if ((investFrom === 'basket' || investFrom === 'mf') && order_id) {
                setShowUpiLoader(true);
                _pollBasketPaymentUri(order_id, true, params);
              } else {
                _reactNativeToastMessage.default.show({
                  type: 'failure',
                  text1: 'Payment URL not found'
                });
              }
            } else {
              if (payment_url) {
                navigation.navigate('webview', {
                  url: payment_url,
                  title: 'Payment',
                  type: 3,
                  from: investFrom,
                  paramsData: params,
                  amountType: amountType,
                  orderId: order_id
                });
              } else if ((investFrom === 'basket' || investFrom === 'mf') && order_id) {
                setShowUpiLoader(true);
                _pollBasketPaymentUri(order_id, false, params);
              } else {
                _reactNativeToastMessage.default.show({
                  type: 'failure',
                  text1: 'Payment URL not found'
                });
              }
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
        }
      });
      return function _investApi(_x2) {
        return _ref7.apply(this, arguments);
      };
    }();
    var _getMandateCheck = function () {
      var _ref8 = (0, _asyncToGenerator2.default)(function* (is_create, invest_amt) {
        var api = 'mandate/v2/check';
        var is_get = false;
        var params = {
          create: is_create,
          amount: is_create == true ? invest_amt : null,
          mandate_type: paymentId == 1 ? 'UPI' : 'E_MANDATE',
          upi_method: paymentId == 1 ? 'uri' : null
        };
        if (is_create == true) {
          setApiLoading(true);
        }
        try {
          var response = yield (0, _Service.Service)(is_get, api, params);
          if (response.status_code == 200) {
            setMandateStatus(response.data.status);
            if (is_create) {
              var _response$data3;
              if (((_response$data3 = response.data) == null ? undefined : _response$data3.mandate_url) != null) {
                var _response$data4, _response$data4$manda;
                if (paymentId == 1 && (_response$data4 = response.data) != null && (_response$data4$manda = _response$data4.mandate_url) != null && _response$data4$manda.includes("upi://")) {
                  var _response$data$mandat, _response$data5;
                  setOrderId((_response$data$mandat = (_response$data5 = response.data) == null ? undefined : _response$data5.mandate_id) != null ? _response$data$mandat : '');
                  setShowUpiLoader(true);
                  if (upiType.pkg !== '') {
                    _launchUpiApp(response.data.mandate_url);
                  }
                } else {
                  var _response$data6, _response$data7;
                  navigation.navigate('webview', {
                    url: response.data.mandate_url,
                    title: 'Create Mandate',
                    type: 'MANDATE',
                    from: investFrom,
                    paramsData: investData,
                    mandateId: (_response$data6 = response.data) == null ? undefined : _response$data6.mandate_id,
                    callBackUrl: (_response$data7 = response.data) == null ? undefined : _response$data7.status_url
                  });
                }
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
      return function _getMandateCheck(_x3, _x4) {
        return _ref8.apply(this, arguments);
      };
    }();
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaContext.SafeAreaView, {
      style: [_Theme.Styles.flexGrowOne, _Theme.Styles.justifyFlexEnd, _Theme.Styles.maxHeightkFull95, _Theme.Styles.backgroundColorModal],
      edges: _Theme.CONSTANTS.edges,
      children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.MODAL
      }), (0, _jsxRuntime.jsxs)(_reactNative.KeyboardAvoidingView, {
        behavior: _reactNative.Platform.OS === 'ios' ? 'padding' : 'padding',
        enabled: true,
        style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite, _Theme.Styles.padding16, _Theme.Styles.maxHeightFull95, _Theme.Styles.borderTopLeftRadius16, _Theme.Styles.borderTopRightRadius16],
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
            }), (0, _jsxRuntime.jsxs)(_react.Fragment, {
              children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.marginTop16],
                children: (0, _jsxRuntime.jsx)(_FormElement.RadioGroup, {
                  data: RADIO_DATA,
                  label: 'Payment method',
                  selectedId: paymentId,
                  error: paymentIdError,
                  onChange: _handlePaymentChange
                })
              }), paymentId == 1 && (0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.marginTop16, _Theme.Styles.padding16, _Theme.Styles.borderRadius8, {
                  backgroundColor: '#F6F6F6'
                }],
                children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
                  style: [_Theme.Styles.rowCenter, _Theme.Styles.marginBottom12],
                  children: [(0, _jsxRuntime.jsx)(_reactNative.Image, {
                    source: _$$_REQUIRE(_dependencyMap[20]),
                    resizeMode: 'contain',
                    style: [{
                      width: 26,
                      height: 26,
                      marginRight: 8
                    }]
                  }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                    style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, {
                      color: '#495654'
                    }],
                    children: "Pay using UPI app"
                  })]
                }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                  children: function () {
                    var available_apps = UPI_APPS.filter(function (item) {
                      var pkg = _reactNative.Platform.OS === 'ios' ? item.ios : item.android;
                      return installedUpiApps.includes(pkg);
                    });
                    if (available_apps.length === 0) {
                      return (0, _jsxRuntime.jsx)(_reactNative.Text, {
                        style: [_Theme.Styles.manropeMedium, _Theme.Styles.fontSize14, _Theme.Styles.textAlignCenter, {
                          color: '#495654',
                          paddingVertical: 12
                        }],
                        children: "UPI apps not available"
                      });
                    }
                    return available_apps.map(function (item, index) {
                      var pkg = _reactNative.Platform.OS === 'ios' ? item.ios : item.android;
                      var is_selected = upiType.pkg === pkg;
                      return (0, _jsxRuntime.jsxs)(_react.Fragment, {
                        children: [(0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
                          activeOpacity: _Theme.CONSTANTS.activeOpacity,
                          disabled: is_selected,
                          style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter, {
                            paddingVertical: 12
                          }],
                          onPress: function onPress() {
                            return _handleUpiSelect(pkg, 'uri', item.name);
                          },
                          children: [(0, _jsxRuntime.jsx)(_reactNative.Image, {
                            source: item.icon,
                            resizeMode: 'contain',
                            style: [_Theme.Styles.heightWidth24]
                          }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                            style: [_Theme.Styles.manropeMedium, _Theme.Styles.fontSize14, _Theme.Styles.flexOne, _Theme.Styles.marginLeft8, {
                              color: '#181614'
                            }],
                            children: item.name
                          }), (0, _jsxRuntime.jsx)(Icon, {
                            name: is_selected ? 'radio-checked' : 'radio-unchecked',
                            color: is_selected ? _Theme.COLORS.PRIMARY_COLOR : _Theme.COLORS.LITE_GREY,
                            size: _Theme.CONSTANTS.Width18
                          })]
                        }), index < available_apps.length - 1 && (0, _jsxRuntime.jsx)(_reactNative.View, {
                          style: [{
                            height: 1,
                            backgroundColor: '#E5E5E5'
                          }]
                        })]
                      }, index);
                    });
                  }()
                })]
              })]
            }), investData.sip != 0 && (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.rowCenter, _Theme.Styles.padding8, _Theme.Styles.backgroundColorVeryLightPink, _Theme.Styles.borderRadius8, _Theme.Styles.marginTop16],
              children: [(0, _jsxRuntime.jsx)(Icon, {
                name: 'info',
                size: _Theme.CONSTANTS.Width24,
                color: _Theme.COLORS.EGYPTIAN_BLUE,
                style: [_Theme.Styles.marginRight8]
              }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorEgyptianBlue, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.flexOne],
                children: investData.mandate_status_data == false ? "Your mandate will be created \u20B9" + (0, _converter._formatToRupees)(3 * investData.sip) : 'Mandate is created. Please proceed with the investment'
              })]
            }), investData.sip != 0 && investData.mandate_status_data == false && (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.padding8, _Theme.Styles.borderRadius8, _Theme.Styles.marginTop8, {
                backgroundColor: '#FFF7E6',
                borderWidth: 1,
                borderColor: '#FFD591'
              }],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize12, _Theme.Styles.manropeMedium, _Theme.Styles.lineHeight18, {
                  color: '#7A4B00'
                }],
                children: "Note: some banks charge a one-time mandate setup fee. This is charged by your bank and not by us."
              })
            })]
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.paddingVertical16],
            children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
              label: investData.mandate_status_data == false && investData.sip != 0 ? 'Create mandate' : 'Invest',
              type: 2,
              loading: apiLoading,
              disabled: paymentId == 1 && upiType.pkg === '',
              onPress: _handlePrimaryButton
            })
          })]
        })]
      }), sipDateVisible == true && (0, _jsxRuntime.jsx)(_Modal.SIPCalender, {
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
        type: investFrom == 'goal' ? 'Goal' : investFrom == 'basket' ? 'Basket' : 'MF',
        onClose: function onClose() {
          return _handleCloseOtpModal(false);
        },
        onResendOtp: function onResendOtp() {
          return _handleResendOTP();
        },
        onSubmit: _investApi
      }), showUpiLoader == true && (0, _jsxRuntime.jsx)(_Modal.UpiPaymentLoaderModal, {
        visible: showUpiLoader,
        orderId: orderId,
        onClose: function onClose() {
          return setShowUpiLoader(false);
        },
        onSuccess: _handleUpiSuccess,
        onFailed: _handleUpiFailed,
        onTimeout: _handleUpiTimeout
      })]
    });
  }
