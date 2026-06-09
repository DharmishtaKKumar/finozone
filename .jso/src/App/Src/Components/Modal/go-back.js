  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = GoBackModal;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _Button = _$$_REQUIRE(_dependencyMap[5]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[6]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[7]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  function GoBackModal(props) {
    var _useState = (0, _react.useState)(props.show),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      visible = _useState2[0],
      setVisible = _useState2[1];
    (0, _react.useEffect)(function () {
      setVisible(props.show);
    }, [props.show]);
    var _onClose = function _onClose() {
      props.onCancel();
    };
    var _handleCancelButton = function _handleCancelButton() {
      props.onCancel();
    };
    function _handleOrderButton() {
      props.onPrimaryButton();
    }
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
        children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.borderTopRightRadius16, _Theme.Styles.borderTopLeftRadius16],
          children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
            activeOpacity: _Theme.CONSTANTS.activeOpacity,
            style: [_Theme.Styles.alignSelfFlexEnd, _Theme.Styles.padding16],
            onPress: function onPress() {
              return _onClose();
            },
            children: (0, _jsxRuntime.jsx)(Icon, {
              name: "close",
              size: _Theme.CONSTANTS.Width24,
              color: _Theme.COLORS.SECONDARY_COLOR
            })
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.center, _Theme.Styles.paddingHorizontal16, _Theme.Styles.marginBottom32],
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize18, _Theme.Styles.manropeSemiBold, _Theme.Styles.lineHeight24, _Theme.Styles.textAlignCenter],
              children: "Are you sure you want to exit?"
            })
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.paddingHorizontal16, _Theme.Styles.marginBottom24],
            children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
              activeOpacity: _Theme.CONSTANTS.activeOpacity,
              style: [_Theme.Styles.flexTwo, _Theme.Styles.paddingVertical16, _Theme.Styles.borderRadius16, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorPrimary, _Theme.Styles.marginRight24, _Theme.Styles.height56, _Theme.Styles.justifyCenter],
              onPress: function onPress() {
                return _handleCancelButton();
              },
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize16, _Theme.Styles.manropeBold, _Theme.Styles.textAlignCenter, _Theme.Styles.colorPrimary],
                children: "No"
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
              activeOpacity: _Theme.CONSTANTS.activeOpacity,
              style: [_Theme.Styles.flexTwo, _Theme.Styles.paddingVertical16, _Theme.Styles.borderRadius16, _Theme.Styles.backgroundColorPrimary, _Theme.Styles.height56, _Theme.Styles.justifyCenter],
              onPress: function onPress() {
                return _handleOrderButton();
              },
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize16, _Theme.Styles.manropeBold, _Theme.Styles.textAlignCenter, _Theme.Styles.colorWhite],
                children: "Yes, Please"
              })
            })]
          })]
        })
      })]
    });
  }
