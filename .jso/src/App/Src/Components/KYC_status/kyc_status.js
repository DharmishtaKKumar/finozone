  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = KycPersonalDetailStatus;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[5]);
  var _Theme = _$$_REQUIRE(_dependencyMap[6]);
  var _Button = _$$_REQUIRE(_dependencyMap[7]);
  var _native = _$$_REQUIRE(_dependencyMap[8]);
  var _Service = _$$_REQUIRE(_dependencyMap[9]);
  var _Store = _$$_REQUIRE(_dependencyMap[10]);
  var _Helper = _$$_REQUIRE(_dependencyMap[11]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[12]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  function KycPersonalDetailStatus(props) {
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(false),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      apiLoading = _useState2[0],
      setApiLoading = _useState2[1];
    var _useState3 = (0, _react.useState)(props.route.params.kycStatus),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      status = _useState4[0],
      setStatus = _useState4[1];
    var _useState5 = (0, _react.useState)(props.route.params.data),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      data = _useState6[0],
      setData = _useState6[1];
    var _useState7 = (0, _react.useState)(''),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      statusHeading = _useState8[0],
      setStatusHeading = _useState8[1];
    var _useState9 = (0, _react.useState)(null),
      _useState0 = (0, _slicedToArray2.default)(_useState9, 2),
      statusImage = _useState0[0],
      setStatusImage = _useState0[1];
    var _useState1 = (0, _react.useState)(''),
      _useState10 = (0, _slicedToArray2.default)(_useState1, 2),
      statusText = _useState10[0],
      setStatusText = _useState10[1];
    var _useState11 = (0, _react.useState)(''),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      buttonName = _useState12[0],
      setButtonName = _useState12[1];
    (0, _react.useEffect)(function () {
      setData(props.route.params.data);
    }, [props.route.params.data]);
    (0, _react.useEffect)(function () {
      setStatus(props.route.params.kycStatus);
      switch (props.route.params.kycStatus) {
        case 'success':
          setStatusImage(_$$_REQUIRE(_dependencyMap[13]));
          setStatusHeading('Success');
          setStatusText('Your KYC has been successfully submitted to KRA');
          setButtonName('Invest now');
          break;
        case 'failed':
          setStatusImage(_$$_REQUIRE(_dependencyMap[14]));
          setStatusHeading('Failed');
          setStatusText('Your KYC has been rejected by by KRA');
          setButtonName('Re-do KYC');
          break;
        case 'processing':
          setStatusImage(_$$_REQUIRE(_dependencyMap[15]));
          setStatusHeading('Pending');
          setStatusText("Account activation is pending");
          setButtonName('Continue');
          break;
      }
    });
    var _handlePrimaryButton = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        navigation.navigate('addressDetail');
      });
      return function _handlePrimaryButton() {
        return _ref.apply(this, arguments);
      };
    }();
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaContext.SafeAreaView, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
      edges: _Theme.CONSTANTS.edges,
      children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.WHITE
      }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.flexOne],
        children: [(0, _jsxRuntime.jsx)(_reactNative.ScrollView, {
          style: [_Theme.Styles.flexOne],
          contentContainerStyle: [_Theme.Styles.justifyCenter, _Theme.Styles.flexOne, _Theme.Styles.paddingHorizontal64],
          showsVerticalScrollIndicator: false,
          scrollEnabled: true,
          bounces: false,
          overScrollMode: 'never',
          children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.center, _Theme.Styles.alignItemsCenter, _Theme.Styles.justifyCenter, _Theme.Styles.alignCotentCenter],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Image, {
              source: statusImage,
              style: [_Theme.Styles.height164, _Theme.Styles.Width134, _Theme.Styles.marginBottom20]
            }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.fontSize18, _Theme.Styles.lineHeight24, _Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme],
              children: statusHeading
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginTop8],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize16, _Theme.Styles.lineHeight24, _Theme.Styles.manropeMedium, _Theme.Styles.colorLightishBlack, _Theme.Styles.textAlignCenter],
                children: statusText
              })
            })]
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.padding24],
          children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
            label: buttonName,
            loading: apiLoading,
            type: 2,
            onPress: _handlePrimaryButton
          })
        })]
      })]
    });
  }
