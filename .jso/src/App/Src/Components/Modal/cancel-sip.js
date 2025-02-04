  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = SIPCancelModal;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[5]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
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
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.flexGrowOne, _Theme.Styles.justifyFlexEnd, _Theme.Styles.backgroundColorModal],
        children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.borderTopRightRadius16, _Theme.Styles.borderTopLeftRadius16, _Theme.Styles.paddingTop24],
          children: [(0, _jsxRuntime.jsxs)(_reactNative.Text, {
            style: [_Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize18, _Theme.Styles.manropeSemiBold, _Theme.Styles.lineHeight24, _Theme.Styles.paddingHorizontal68, _Theme.Styles.textAlignCenter],
            children: ["Are you sure to cancel the sip for ", props.name, "?"]
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.paddingHorizontal24, _Theme.Styles.paddingVertical24],
            children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
              activeOpacity: _Theme.CONSTANTS.activeOpacity,
              style: [_Theme.Styles.flexTwo, _Theme.Styles.paddingVertical16, _Theme.Styles.borderRadius16, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorPrimary, _Theme.Styles.marginRight24],
              onPress: function onPress() {
                return _onClose();
              },
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize16, _Theme.Styles.manropeBold, _Theme.Styles.textAlignCenter, _Theme.Styles.colorPrimary],
                children: "No, let it be"
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
              activeOpacity: _Theme.CONSTANTS.activeOpacity,
              style: [_Theme.Styles.flexTwo, _Theme.Styles.paddingVertical16, _Theme.Styles.borderRadius16, _Theme.Styles.backgroundColorPrimary],
              onPress: function onPress() {
                return _onCancel();
              },
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize16, _Theme.Styles.manropeBold, _Theme.Styles.textAlignCenter, _Theme.Styles.colorWhite],
                children: "Yes, cancel it"
              })
            })]
          })]
        })
      })]
    });
  }
