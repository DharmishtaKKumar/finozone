  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Webview;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaView = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _native = _$$_REQUIRE(_dependencyMap[6]);
  var _reactNativeWebview = _$$_REQUIRE(_dependencyMap[7]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[8]));
  var _Theme = _$$_REQUIRE(_dependencyMap[9]);
  var _Toast = _$$_REQUIRE(_dependencyMap[10]);
  var _Header = _$$_REQUIRE(_dependencyMap[11]);
  var _Modal = _$$_REQUIRE(_dependencyMap[12]);
  var _Service = _$$_REQUIRE(_dependencyMap[13]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[14]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function Webview(props) {
    var navigation = (0, _native.useNavigation)();
    var webViewRef = (0, _react.createRef)();
    var statusUpdatedRef = (0, _react.useRef)(false);
    var _useState = (0, _react.useState)(false),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      apiLoading = _useState2[0],
      setApiLoading = _useState2[1];
    var _useState3 = (0, _react.useState)(props.route.params.type),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      type = _useState4[0],
      setType = _useState4[1];
    var _useState5 = (0, _react.useState)(props.route.params.url),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      webUrl = _useState6[0],
      setWebUrl = _useState6[1];
    var _useState7 = (0, _react.useState)(props.route.params.title),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      title = _useState8[0],
      setTitle = _useState8[1];
    var _useState9 = (0, _react.useState)(null),
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      orderStatus = _useState10[0],
      setOrderStatus = _useState10[1];
    var _useState11 = (0, _react.useState)(false),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      orderStatusModalVisible = _useState12[0],
      setOrderStatusModalVisible = _useState12[1];
    var _useState13 = (0, _react.useState)(false),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      eSignModalVisible = _useState14[0],
      setESignModalVisible = _useState14[1];
    var _showToastMessage = function _showToastMessage(status, msg) {
      if (status == 'SUCCESS') {
        _reactNativeToastMessage.default.show({
          type: 'success',
          text1: 'Your mandate got created successfully'
        });
      } else if (status == 'FAILURE') {
        _reactNativeToastMessage.default.show({
          type: 'failure',
          text1: msg
        });
      }
    };
    function _onFinishMandate() {
      navigation.goBack();
    }
    var _handleEsignSubmit = function _handleEsignSubmit() {
      setESignModalVisible(false);
      navigation.popToTop();
    };
    var _handleStatusModalCancel = function _handleStatusModalCancel() {
      setOrderStatusModalVisible(false);
      if (orderStatus == 1) {
        navigation.popToTop();
        navigation.navigate('home-screen');
      } else if (orderStatus == 2) {
        navigation.goBack();
      }
    };
    var _handleStatusModalSubmit = function _handleStatusModalSubmit() {
      if (orderStatus == 1) {
        setOrderStatusModalVisible(false);
        navigation.popToTop();
        navigation.navigate('orders', {
          fund_tab: props.route.params.from == 'goal' ? false : true
        });
      } else if (orderStatus == 2) {
        _retryInvestment();
      }
    };
    var _retryInvestment = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        var api = props.route.params.from == 'goal' ? 'goal/invest' : 'mf/invest';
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
          console.log(api + ' error |', error);
        }
      });
      return function _retryInvestment() {
        return _ref.apply(this, arguments);
      };
    }();
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaView.default, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
      forceInset: _Theme.CONSTANTS.forceInset,
      children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.WHITE
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.paddingHorizontal16],
        children: (0, _jsxRuntime.jsx)(_Header.CustomNavBar, {
          navigationEnabled: true,
          title: title,
          rightIcon: null
        })
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.flexGrowOne, _Theme.Styles.backgroundColorWhite],
        children: (0, _jsxRuntime.jsx)(_reactNativeWebview.WebView, {
          ref: webViewRef,
          renderLoading: true,
          style: [_Theme.Styles.backgroundColorWhite],
          ignoreSslError: true,
          javaScriptEnabled: true,
          domStorageEnabled: true,
          incognito: true,
          source: {
            uri: webUrl
          },
          onNavigationStateChange: (function () {
            var _ref2 = (0, _asyncToGenerator2.default)(function* (navState) {
              if (type == 2) {
                return;
              }
              var url = navState.url;
              var url_status = '';
              var additional_param_status = url.search('&');
              url = url.split("?");
              if (additional_param_status != -1) {
                url = url.length > 1 && url[1].split("&");
                url_status = url[0];
                url_status = url_status.split("=")[1];
              } else {
                url = url.length > 1 && url[1].split("=");
                url_status = url.length > 1 && url[1];
              }
              ;
              if (url.length > 1 && url_status == "SUCCESS") {
                console.log('url_status |', url_status);
                setTimeout(function () {
                  if (statusUpdatedRef.current == true) {
                    return;
                  }
                  if (type == 1) {
                    _showToastMessage(url_status, null);
                    _onFinishMandate();
                  } else if (type == 3) {
                    setOrderStatus(1);
                    setOrderStatusModalVisible(true);
                  } else if (type == 4) {
                    setESignModalVisible(true);
                  }
                  statusUpdatedRef.current = true;
                }, 2000);
              } else if (url.length > 1 && url_status == "FAILURE") {
                console.log('url_status |', url_status);
                setTimeout(function () {
                  if (statusUpdatedRef.current == true) {
                    return;
                  }
                  var url_message = url.length > 1 && url[1].split("=");
                  url_message = url_message.length > 1 ? decodeURI(url_message[1]) : 'mandate creation failed, please try again later';
                  if (type == 1) {
                    _showToastMessage(url_status, url_message);
                    _onFinishMandate();
                  } else if (type == 3) {
                    setOrderStatus(2);
                    setOrderStatusModalVisible(true);
                  } else if (type == 4) {
                    _handleEsignSubmit();
                  }
                  statusUpdatedRef.current = true;
                }, 2000);
              }
            });
            return function (_x) {
              return _ref2.apply(this, arguments);
            };
          }())
        })
      }), (0, _jsxRuntime.jsx)(_Toast.ToastView, {}), orderStatusModalVisible == true && (0, _jsxRuntime.jsx)(_Modal.OrderStatusModal, {
        show: orderStatusModalVisible,
        type: orderStatus,
        amountType: props.route.params.amountType,
        apiLoading: apiLoading,
        onCancel: _handleStatusModalCancel,
        onSubmit: _handleStatusModalSubmit
      }), eSignModalVisible == true && (0, _jsxRuntime.jsx)(_Modal.KYCStatusModal, {
        show: eSignModalVisible,
        type: 3,
        onClose: _handleEsignSubmit,
        onSubmit: _handleEsignSubmit
      })]
    });
  }
