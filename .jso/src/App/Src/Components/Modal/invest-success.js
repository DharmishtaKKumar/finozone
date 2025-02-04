  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = InvestSuccessModal;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _Button = _$$_REQUIRE(_dependencyMap[5]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[6]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function InvestSuccessModal(props) {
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
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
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
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.center, _Theme.Styles.paddingHorizontal16],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Image, {
              source: _$$_REQUIRE(_dependencyMap[7]),
              style: [_Theme.Styles.width104, _Theme.Styles.height126, _Theme.Styles.marginBottom14]
            }), (0, _jsxRuntime.jsxs)(_reactNative.Text, {
              style: [_Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize18, _Theme.Styles.manropeSemiBold, _Theme.Styles.lineHeight24, _Theme.Styles.textAlignCenter],
              children: [props.title, " "]
            }), (0, _jsxRuntime.jsxs)(_reactNative.Text, {
              style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeRegular, _Theme.Styles.colorLiteGrey, _Theme.Styles.lineHeight22, _Theme.Styles.textAlignCenter, _Theme.Styles.paddingTop4],
              children: [props.description, " "]
            })]
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.paddingHorizontal48, _Theme.Styles.paddingTop24, _Theme.Styles.paddingBottom32],
            children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
              type: 2,
              label: props.label,
              onPress: _handleOrderButton
            })
          })]
        })
      })]
    });
  }
