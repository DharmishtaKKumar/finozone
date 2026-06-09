  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = BasketCard;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[5]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  function BasketCard(props) {
    var _useState = (0, _react.useState)(props.goal),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      basket = _useState2[0],
      setBasket = _useState2[1];
    (0, _react.useEffect)(function () {
      setBasket(props.goal);
    }, [props.goal]);
    var _handlePress = function _handlePress(id) {
      props.onPress(id);
    };
    return (0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
      activeOpacity: _Theme.CONSTANTS.activeOpacity,
      style: [_Theme.Styles.backgroundColorGreyWhite, _Theme.Styles.borderRadius16, _Theme.Styles.paddingVertical16, _Theme.Styles.paddingHorizontal8, _Theme.Styles.marginTop16, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorGreyWhite],
      onPress: function onPress() {
        return _handlePress(basket.goal_id);
      },
      children: [(0, _jsxRuntime.jsx)(_reactNative.Image, {
        source: {
          uri: basket.icon
        },
        style: [_Theme.Styles.heightWidth36, _Theme.Styles.alignSelfCenter]
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.marginTop12, _Theme.Styles.alignSelfCenter, _Theme.Styles.marginBottom2],
        children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.manropeBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.textAlignCenter],
          children: basket == null ? undefined : basket.name
        })
      }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
        style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorLightBlack, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight20, _Theme.Styles.textAlignCenter],
        numberOfLines: 1,
        ellipsizeMode: "tail",
        children: "Ideal for"
      }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
        style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorLightBlack, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight20, _Theme.Styles.alignSelfCenter],
        numberOfLines: 1,
        ellipsizeMode: "tail",
        children: basket == null ? undefined : basket.ideal_for
      })]
    });
  }
