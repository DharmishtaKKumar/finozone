  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _Theme = _$$_REQUIRE(_dependencyMap[5]);
  var _Service = _$$_REQUIRE(_dependencyMap[6]);
  var _Button = _$$_REQUIRE(_dependencyMap[7]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[8]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[9]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  var TEN_MINUTES = 300000;
  var _default = exports.default = (0, _react.memo)(UpiPaymentLoaderModal);
  function UpiPaymentLoaderModal(props) {
    var _useState = (0, _react.useState)(props.visible),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      visible = _useState2[0],
      setVisible = _useState2[1];
    var _useState3 = (0, _react.useState)(TEN_MINUTES),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      timeLeft = _useState4[0],
      setTimeLeft = _useState4[1];
    var _useState5 = (0, _react.useState)(Date.now() + TEN_MINUTES),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      endTime = _useState6[0],
      setEndTime = _useState6[1];
    var _useState7 = (0, _react.useState)(props.orderId),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      orderId = _useState8[0],
      setOrderId = _useState8[1];
    var intervalRef = (0, _react.useRef)(null);
    var appState = (0, _react.useRef)(_reactNative.AppState.currentState);
    var tickCountRef = (0, _react.useRef)(0);
    (0, _react.useEffect)(function () {
      var subscription = _reactNative.AppState.addEventListener('change', function (nextAppState) {
        if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
          var newTimeLeft = Math.max(endTime - Date.now(), 0);
          setTimeLeft(newTimeLeft);
        }
        appState.current = nextAppState;
      });
      return function () {
        return subscription.remove();
      };
    }, [endTime]);
    (0, _react.useEffect)(function () {
      setOrderId(props.orderId);
    }, [props.orderId]);
    (0, _react.useEffect)(function () {
      intervalRef.current = setInterval(function () {
        var remaining = Math.max(endTime - Date.now(), 0);
        setTimeLeft(remaining);
        tickCountRef.current += 1;
        if (tickCountRef.current % 10 === 0) {
          _checkPaymentStatus();
        }
        if (remaining === 0 && intervalRef.current) {
          clearInterval(intervalRef.current);
          _checkPaymentStatus(true);
        }
      }, 1000);
      return function () {
        if (intervalRef.current) clearInterval(intervalRef.current);
      };
    }, [endTime]);
    var formatTime = function formatTime(ms) {
      var totalSeconds = Math.floor(ms / 1000);
      var minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
      var seconds = String(totalSeconds % 60).padStart(2, '0');
      return minutes + ":" + seconds;
    };
    var _handleCancelPayment = function _handleCancelPayment() {
      clearInterval(intervalRef.current);
      props.onClose();
    };
    function _checkPaymentStatus() {
      return _checkPaymentStatus2.apply(this, arguments);
    }
    function _checkPaymentStatus2() {
      _checkPaymentStatus2 = (0, _asyncToGenerator2.default)(function* () {
        var isFinal = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
        var get = false;
        var api = "payment/v2/update-payment";
        var token = null;
        var params = {
          order_id: orderId
        };
        try {
          var response = yield (0, _Service.Service)(get, api, params, token);
          if (response.status_code == 200) {
            var _response$data;
            var status = (_response$data = response.data) == null ? undefined : _response$data.payment_status;
            if (status == 'SUCCESS') {
              clearInterval(intervalRef.current);
              props.onSuccess();
              return;
            } else if (status == 'INITIATED' || status == 'FAILED') {
              clearInterval(intervalRef.current);
              props.onFailed(status);
              return;
            }
          }
          if (isFinal) {
            clearInterval(intervalRef.current);
            if (typeof props.onTimeout === 'function') {
              props.onTimeout();
            } else {
              props.onClose();
            }
          }
        } catch (error) {
          if (isFinal) {
            clearInterval(intervalRef.current);
            if (typeof props.onTimeout === 'function') {
              props.onTimeout();
            } else {
              props.onClose();
            }
          }
        }
      });
      return _checkPaymentStatus2.apply(this, arguments);
    }
    ;
    return (0, _jsxRuntime.jsx)(_reactNative.Modal, {
      animationType: 'fade',
      statusBarTranslucent: true,
      transparent: true,
      visible: visible,
      onRequestClose: null,
      children: (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaContext.SafeAreaView, {
        style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite, _Theme.Styles.padding16],
        children: [(0, _jsxRuntime.jsxs)(_reactNative.ScrollView, {
          style: [_Theme.Styles.flexOne],
          children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.marginTop100],
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [{
                color: '#282EEB',
                fontSize: 40
              }, _Theme.Styles.manropeSemiBold],
              children: formatTime(timeLeft)
            })
          }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24, {
              color: '#181614'
            }, _Theme.Styles.marginTop4],
            children: "A confirmation request has been sent. Please respond within the time above to proceed with your deposit."
          })]
        }), (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
          label: "Cancel Payment",
          btnStyle: {
            backgroundColor: 'white',
            borderColor: '#282EEB',
            borderWidth: 1
          },
          textStyle: {
            color: '#282EEB'
          },
          onPress: _handleCancelPayment
        })]
      })
    });
  }
