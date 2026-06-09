  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Webview;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[5]);
  var _native = _$$_REQUIRE(_dependencyMap[6]);
  var _reactNativeWebview = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[7]));
  var _Service = _$$_REQUIRE(_dependencyMap[8]);
  var _Theme = _$$_REQUIRE(_dependencyMap[9]);
  var _Modal = _$$_REQUIRE(_dependencyMap[10]);
  var _Banner = _$$_REQUIRE(_dependencyMap[11]);
  var _Helper = _$$_REQUIRE(_dependencyMap[12]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[13]));
  var _router = _$$_REQUIRE(_dependencyMap[14]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[15]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  function Webview(props) {
    var _props$route, _props$route$params, _props$route2, _props$route2$params;
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(props.route.params.url),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      webUrl = _useState2[0],
      setWebUrl = _useState2[1];
    var _useState3 = (0, _react.useState)(props.route.params.type),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      type = _useState4[0],
      setType = _useState4[1];
    var _useState5 = (0, _react.useState)(props.route.params.investment_type),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      investmentType = _useState6[0],
      setInvestmentType = _useState6[1];
    var _useState7 = (0, _react.useState)(null),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      status = _useState8[0],
      setStatus = _useState8[1];
    var _useState9 = (0, _react.useState)(null),
      _useState0 = (0, _slicedToArray2.default)(_useState9, 2),
      message = _useState0[0],
      setMessage = _useState0[1];
    var _useState1 = (0, _react.useState)(false),
      _useState10 = (0, _slicedToArray2.default)(_useState1, 2),
      showDigiLockerModal = _useState10[0],
      setDigiLockerStatus = _useState10[1];
    var _useState11 = (0, _react.useState)(false),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      showESignModal = _useState12[0],
      setShowESignModal = _useState12[1];
    var _useState13 = (0, _react.useState)(false),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      showSuccessModal = _useState14[0],
      setShowSuccessModal = _useState14[1];
    var _useState15 = (0, _react.useState)(false),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      showMandateStatus = _useState16[0],
      setShowMandateStatus = _useState16[1];
    var _useState17 = (0, _react.useState)((props == null ? undefined : (_props$route = props.route) == null ? undefined : (_props$route$params = _props$route.params) == null ? undefined : _props$route$params.order_id) || (props == null ? undefined : (_props$route2 = props.route) == null ? undefined : (_props$route2$params = _props$route2.params) == null ? undefined : _props$route2$params.orderId)),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 1),
      orderId = _useState18[0];
    var intervalRef = (0, _react.useRef)(null);
    var tickCountRef = (0, _react.useRef)(0);
    var _useState19 = (0, _react.useState)(Date.now() + 300000),
      _useState20 = (0, _slicedToArray2.default)(_useState19, 1),
      endTime = _useState20[0];
    var _useState21 = (0, _react.useState)(0),
      _useState22 = (0, _slicedToArray2.default)(_useState21, 2),
      setTimeLeft = _useState22[1];
    var isSuccessRef = (0, _react.useRef)(false);
    (0, _react.useEffect)(function () {
      setStatus(null);
      setMessage(null);
    }, []);
    (0, _react.useEffect)(function () {
      if (type === 'ESIGN') {
        var subscription = _reactNative.BackHandler.addEventListener("hardwareBackPress", handleBackButtonClick);
        return function () {
          return subscription.remove();
        };
      }
    }, []);
    function handleBackButtonClick() {
      if (type === 'ESIGN') {
        navigation.dispatch(_native.StackActions.popToTop());
        return true;
      }
    }
    (0, _react.useEffect)(function () {
      if (type === 'PAYMENT' || type === 3) {
        intervalRef.current = setInterval(function () {
          var remaining = Math.max(endTime - Date.now(), 0);
          setTimeLeft(remaining);
          tickCountRef.current += 1;
          if (tickCountRef.current % 5 === 0 && !isSuccessRef.current) {
            _getPaymentStatus(orderId, null);
          }
          if (remaining === 0 && intervalRef.current) {
            clearInterval(intervalRef.current);
            if (!isSuccessRef.current) {
              _getPaymentStatus(orderId, 'timeout');
            }
          }
        }, 1000);
        return function () {
          if (intervalRef.current) clearInterval(intervalRef.current);
        };
      }
    }, [orderId, endTime]);
    var _retryInvestment = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        var api = props.route.params.from == 'goal' ? 'goal/invest' : props.route.params.from == 'basket' ? 'baskets/invest' : 'mf/invest';
        var is_get = false;
        var params = props.route.params.paramsData;
        try {
          setApiLoading(true);
          var response = yield (0, _Service.Service)(is_get, api, params);
          if (response.status_code == 200) {
            statusUpdatedRef.current = false;
            var payment_url = response.data.payment_url;
            if (payment_url != null && payment_url.length != 0) {
              setWebUrl(payment_url);
            }
            setApiLoading(false);
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
            setApiLoading(false);
          }
          setOrderStatusModalVisible(false);
        } catch (error) {
          setApiLoading(false);
        }
      });
      return function _retryInvestment() {
        return _ref.apply(this, arguments);
      };
    }();
    function _getPaymentStatus(_x) {
      return _getPaymentStatus2.apply(this, arguments);
    }
    function _getPaymentStatus2() {
      _getPaymentStatus2 = (0, _asyncToGenerator2.default)(function* (order_id) {
        var reason = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
        if (isSuccessRef.current) return;
        var get = false;
        var api = 'payment/v2/update-payment';
        var token = null;
        var params = Object.assign({
          order_id: order_id
        }, reason && {
          reason: reason
        });
        try {
          var response = yield (0, _Service.Service)(get, api, params, token);
          if (response.status_code == 200) {
            var _response$data, _response$data2, _response$data3;
            if (((_response$data = response.data) == null ? undefined : _response$data.payment_status) === 'SUCCESS') {
              isSuccessRef.current = true;
              if (intervalRef.current) clearInterval(intervalRef.current);
              setTimeout(function () {
                setStatus('SUCCESS');
                setShowSuccessModal(true);
              }, 1000);
            } else if (((_response$data2 = response.data) == null ? undefined : _response$data2.payment_status) === 'FAILED') {
              isSuccessRef.current = true;
              if (intervalRef.current) clearInterval(intervalRef.current);
              setTimeout(function () {
                setStatus('FAILURE');
                setShowSuccessModal(true);
              }, 1000);
            } else if (((_response$data3 = response.data) == null ? undefined : _response$data3.payment_status) === 'INITIATED') {
              if (intervalRef.current) clearInterval(intervalRef.current);
              navigation.goBack();
            }
          } else if (reason === 'timeout') {
            navigation.goBack();
          }
        } catch (err) {}
      });
      return _getPaymentStatus2.apply(this, arguments);
    }
    var _manageStatusModal = function _manageStatusModal(status, message) {
      setStatus(status);
      if (type === 'DIGILOCKER') {
        setStatus(status);
        setMessage(message);
        setTimeout(function () {
          (0, _Helper._getSignupProgress)();
          setDigiLockerStatus(true);
        }, 100);
      } else if (type === 'ESIGN') {
        setStatus(status);
        setMessage(message);
        setTimeout(function () {
          setShowESignModal(true);
        }, 100);
      } else if (type === 'MANDATE') {
        if (status === 'SUCCESS') {
          _reactNativeToastMessage.default.show({
            type: 'success',
            text1: 'Mandate created successfully'
          });
        } else {
          _reactNativeToastMessage.default.show({
            type: 'failure',
            text1: message || 'Mandate creation failed'
          });
        }
        setTimeout(function () {
          navigation.goBack();
        }, 2000);
      } else if (type === 'PAYMENT' || type === 3) {
        setMessage(message);
        setTimeout(function () {
          setShowSuccessModal(true);
        }, 100);
      } else {
        if (status === 'SUCCESS' || status === 'PAID') {
          setMessage(message);
          setTimeout(function () {
            setShowSuccessModal(true);
          }, 100);
        }
      }
    };
    var _handleDashboard = function _handleDashboard() {
      if (status == "SUCCESS") {
        navigation.popToTop();
        navigation.navigate('home-screen');
      } else {
        navigation.goBack();
      }
      setShowSuccessModal(false);
    };
    var _handleViewOrder = function _handleViewOrder() {
      if (status == "SUCCESS") {
        setShowSuccessModal(false);
        navigation.popToTop();
        navigation.navigate('orders', {
          fund_tab: props.route.params.from == 'goal' || props.route.params.from == 'basket' ? false : true
        });
      } else {
        if (props.route.params.type == 6) {
          navigation.goBack();
        } else {
          _retryInvestment();
        }
      }
    };
    var _handleEsignSubmit = function _handleEsignSubmit() {
      setShowESignModal(false);
      navigation.dispatch(_native.CommonActions.reset({
        index: 0,
        routes: [{
          name: 'DrawerScreen'
        }]
      }));
    };
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaContext.SafeAreaView, {
      style: [_Theme.Styles.flexOne],
      edges: _Theme.CONSTANTS.edges,
      children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.WHITE
      }), (0, _jsxRuntime.jsx)(_reactNativeWebview.default, {
        source: {
          uri: webUrl
        },
        renderLoading: true,
        ignoreSslError: true,
        javaScriptEnabled: true,
        domStorageEnabled: true,
        incognito: true,
        textZoom: 100,
        style: [_Theme.Styles.flexOne],
        onNavigationStateChange: (function () {
          var _ref2 = (0, _asyncToGenerator2.default)(function* (navState) {
            try {
              var _props$route3, _props$route3$params;
              var url = navState == null ? undefined : navState.url;
              if (!url) return;
              if (props != null && (_props$route3 = props.route) != null && (_props$route3$params = _props$route3.params) != null && _props$route3$params.callBackUrl && url.startsWith(props.route.params.callBackUrl)) {
                var _props$route4, _props$route4$params, _props$route5, _props$route5$params, _props$route6, _props$route6$params, _props$route7, _props$route7$params;
                if (intervalRef.current) clearInterval(intervalRef.current);
                var callbackQuery = url.split('?')[1];
                var callbackStatus = null;
                if (callbackQuery) {
                  callbackQuery.split('&').forEach(function (param) {
                    var _param$split = param.split('='),
                      _param$split2 = (0, _slicedToArray2.default)(_param$split, 2),
                      key = _param$split2[0],
                      value = _param$split2[1];
                    if ((key == null ? undefined : key.toLowerCase()) === 'status') {
                      callbackStatus = value == null ? undefined : value.toUpperCase();
                    }
                  });
                }
                if (((props == null ? undefined : (_props$route4 = props.route) == null ? undefined : (_props$route4$params = _props$route4.params) == null ? undefined : _props$route4$params.type) === 'ESIGN' || (props == null ? undefined : (_props$route5 = props.route) == null ? undefined : (_props$route5$params = _props$route5.params) == null ? undefined : _props$route5$params.type) === 'DIGILOCKER') && callbackStatus === 'FAILURE') {
                  _reactNativeToastMessage.default.show({
                    type: 'failure',
                    text1: 'Verification failed. Please try again.'
                  });
                  setTimeout(function () {
                    navigation.goBack();
                  }, 2500);
                } else if ((props == null ? undefined : (_props$route6 = props.route) == null ? undefined : (_props$route6$params = _props$route6.params) == null ? undefined : _props$route6$params.type) === 'ESIGN') {
                  yield (0, _Helper._getSignupProgress)();
                  setShowESignModal(true);
                } else if ((props == null ? undefined : (_props$route7 = props.route) == null ? undefined : (_props$route7$params = _props$route7.params) == null ? undefined : _props$route7$params.type) === 'DIGILOCKER') {
                  setTimeout(function () {
                    navigation.navigate('eSign');
                  }, 2000);
                } else {
                  setTimeout(function () {
                    navigation.goBack();
                  }, 2000);
                }
                return;
              }
              var queryParams = url.split('?')[1];
              if (queryParams) {
                var params = queryParams.split('&');
                var url_status = null;
                var url_message = '';
                params.forEach(function (param) {
                  var _param$split3 = param.split('='),
                    _param$split4 = (0, _slicedToArray2.default)(_param$split3, 2),
                    key = _param$split4[0],
                    value = _param$split4[1];
                  if (key.toLowerCase() === 'status') {
                    url_status = value == null ? undefined : value.toUpperCase();
                  } else if (value === undefined && (key.toUpperCase() === 'SUCCESS' || key.toUpperCase() === 'FAILURE' || key.toUpperCase() === 'CANCELLED')) {
                    url_status = key.toUpperCase();
                  } else if (key.toLowerCase() === 'message') {
                    url_message = decodeURI(value || '');
                  }
                });
                if (url_status === 'FAILURE') {
                  setTimeout(function () {
                    _manageStatusModal(url_status, url_message);
                  }, 100);
                } else if (url_status === 'SUCCESS' || url_status === 'PAID') {
                  isSuccessRef.current = true;
                  if (intervalRef.current) clearInterval(intervalRef.current);
                  setTimeout(function () {
                    _manageStatusModal('SUCCESS', null);
                  }, 100);
                } else if (url_status === "CANCELLED") {
                  setTimeout(function () {
                    _manageStatusModal(url_status, url_message);
                  }, 100);
                }
              }
            } catch (e) {}
          });
          return function (_x2) {
            return _ref2.apply(this, arguments);
          };
        }())
      }), showDigiLockerModal == true && (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.heightWidth64, _Theme.Styles.backgroundColorAliceBlue]
      }), showESignModal == true && (0, _jsxRuntime.jsx)(_Modal.KYCStatusModal, {
        show: showESignModal,
        onClose: _handleEsignSubmit,
        onSubmit: _handleEsignSubmit
      }), showSuccessModal && (0, _jsxRuntime.jsx)(_Modal.OrderStatusModal, {
        visible: showSuccessModal,
        type: status == "SUCCESS" ? 1 : 2,
        amountType: props.route.params.amountType,
        onCancel: _handleDashboard,
        onSubmit: _handleViewOrder
      }), (0, _jsxRuntime.jsx)(_reactNativeToastMessage.default, {
        config: _router.toastConfig,
        position: "bottom"
      })]
    });
  }
  ;
