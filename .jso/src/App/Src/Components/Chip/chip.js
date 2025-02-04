  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[0]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[1]);
  var _Theme = _$$_REQUIRE(_dependencyMap[2]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[3]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  var _default = exports.default = (0, _react.memo)(Chip);
  function Chip(props) {
    var _handlePress = function _handlePress() {};
    return (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
      activeOpacity: _Theme.CONSTANTS.activeOpacity,
      disabled: props.disabled,
      onPress: function onPress() {
        return _handlePress();
      },
      children: (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.borderRadius16, _Theme.Styles.borderWidth1, props.type == 1 ? [_Theme.Styles.paddingVertical4, _Theme.Styles.borderColorLiteRed, _Theme.Styles.paddingHorizontal8] : [_Theme.Styles.paddingVertical2, _Theme.Styles.borderColorQuickSilver, _Theme.Styles.paddingHorizontal8, _Theme.Styles.backgroundColorWhiteOut], props.type == 4 && [_Theme.Styles.paddingVertical4, _Theme.Styles.paddingHorizontal8, _Theme.Styles.borderColorPrimary, _Theme.Styles.backgroundColorWhite], props.type == 3 && [_Theme.Styles.paddingVertical2, _Theme.Styles.paddingHorizontal8, _Theme.Styles.backgroundColorBlack, _Theme.Styles.borderColorDarkerishGrey]],
        children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [props.type == 3 ? [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize12, _Theme.Styles.colorGraniteGray] : [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize12, _Theme.Styles.colorPrimary], props.type == 2 && [_Theme.Styles.lineHeight18, _Theme.Styles.colorSecondaryGrey], props.type == 4 && [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize12, _Theme.Styles.colorPrimary]],
          children: props.name
        })
      })
    });
  }
