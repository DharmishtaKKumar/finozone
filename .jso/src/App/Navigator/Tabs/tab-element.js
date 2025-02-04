  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = TabElement;
  var _react = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[2]);
  var _Theme = _$$_REQUIRE(_dependencyMap[3]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[4]);
  var ICONS = ['home', 'life-goals', 'fund', 'portfolio'];
  var LABELS = ["Home", "Life goals", "Explore fund", "My portfolio"];
  function TabElement(props) {
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      style: [_Theme.Styles.center, _Theme.Styles.height72, _reactNative.Platform.OS === 'ios' ? [_Theme.Styles.paddingVertical4, _Theme.Styles.marginTop10] : [_Theme.Styles.paddingVertical8]],
      children: [(0, _jsxRuntime.jsx)(Icon, {
        name: ICONS[props.index],
        size: _Theme.CONSTANTS.Width24,
        color: props.isFocused ? _Theme.COLORS.PRIMARY_COLOR : _Theme.COLORS.LITE_LIGHT_GREY
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.marginTop4],
        children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.fontSize12, _Theme.Styles.lineHeight15, _Theme.Styles.manropeMedium, props.isFocused ? [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorPrimary] : [_Theme.Styles.manropeRegular, _Theme.Styles.colorLiteLightGrey]],
          children: LABELS[props.index]
        })
      })]
    });
  }
