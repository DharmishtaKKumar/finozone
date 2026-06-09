  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = SIPCancelModal;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[5]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[6]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  function SIPCancelModal(props) {
    var _useState = (0, _react.useState)(props.show),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      visible = _useState2[0],
      setVisible = _useState2[1];
    (0, _react.useEffect)(function () {
      setVisible(props.show);
    }, [props.show]);
    var _onClose = function _onClose() {
      props.onClose();
    };
    var _onCancel = function _onCancel() {
      props.onCancel();
    };
    return (0, _jsxRuntime.jsxs)(_reactNative.Modal, {
      animationType: 'fade',
      statusBarTranslucent: true,
      transparent: true,
      visible: visible,
      onRequestClose: function onRequestClose() {
        return _onClose();
      },
      children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableWithoutFeedback, {
        children: (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorModal]
        })
      }), (0, _jsxRuntime.jsx)(_reactNativeSafeAreaContext.SafeAreaView, {
        style: [_Theme.Styles.flexGrowOne, _Theme.Styles.justifyFlexEnd, _Theme.Styles.backgroundColorModal],
        children: (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.borderTopRightRadius16, _Theme.Styles.borderTopLeftRadius16, _Theme.Styles.paddingTop24],
          children: (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.paddingHorizontal24, _Theme.Styles.paddingVertical24],
            children: (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
              activeOpacity: _Theme.CONSTANTS.activeOpacity,
              style: [_Theme.Styles.flexTwo, _Theme.Styles.paddingVertical16, _Theme.Styles.borderRadius16, _Theme.Styles.backgroundColorPrimary],
              onPress: function onPress() {
                return _onCancel();
              },
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize16, _Theme.Styles.manropeBold, _Theme.Styles.textAlignCenter, _Theme.Styles.colorWhite],
                children: "Continue"
              })
            })
          })
        })
      })]
    });
  }
