  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _native = _$$_REQUIRE(_dependencyMap[4]);
  var _Theme = _$$_REQUIRE(_dependencyMap[5]);
  var _Button = _$$_REQUIRE(_dependencyMap[6]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[7]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  var _default = exports.default = (0, _react.memo)(DigiLockerStatusModal);
  function DigiLockerStatusModal(props) {
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(props.visible),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      visible = _useState2[0],
      setVisible = _useState2[1];
    var _useState3 = (0, _react.useState)(props.status),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      status = _useState4[0],
      setStatus = _useState4[1];
    var _useState5 = (0, _react.useState)(props.message),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      message = _useState6[0],
      setMessage = _useState6[1];
    var _handlePrimaryButton = function _handlePrimaryButton() {
      if (status == true) {
        var popAction = _native.StackActions.pop(1);
        navigation.dispatch(popAction);
        props.onCancel(true);
        navigation.replace('addressDetail');
      } else {
        props.onCancel(false);
      }
    };
    return (0, _jsxRuntime.jsx)(_reactNative.Modal, {
      animationType: "fade",
      transparent: true,
      statusBarTranslucent: true,
      visible: visible,
      children: (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.flexOne, _Theme.Styles.center, _Theme.Styles.backgroundColorModal],
        children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.borderRadius25, _Theme.Styles.backgroundColorWhite, _Theme.Styles.paddingVertical16],
          children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingBottom16],
            children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.center],
              children: (0, _jsxRuntime.jsx)(_reactNative.Image, {
                source: status == true ? _$$_REQUIRE(_dependencyMap[8]) : _$$_REQUIRE(_dependencyMap[9]),
                style: [_Theme.Styles.heightWidth116],
                resizeMode: "contain"
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.center, _Theme.Styles.marginTop8],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize16, _Theme.Styles.lineHeight24, _Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackOvile],
                children: status == true ? 'Aadhaar fetched successfully' : 'Unable to fetch Aadhaar'
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.center, _Theme.Styles.marginTop8],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.manropeMedium, _Theme.Styles.colorOuterSpace, _Theme.Styles.textAlignCenter],
                children: status == true ? 'Congratulations! Your Aadhaar has been successfully fetched.' : message
              })
            })]
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [],
            children: (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.alignSelfCenter],
              children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
                label: status == true ? "Continue" : "Go back",
                type: 1,
                onPress: _handlePrimaryButton
              })
            })
          })]
        })
      })
    });
  }
