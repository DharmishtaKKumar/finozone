  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = ListEmptyComponent;
  var _react = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[2]);
  var _Theme = _$$_REQUIRE(_dependencyMap[3]);
  var _Button = _$$_REQUIRE(_dependencyMap[4]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[5]);
  function ListEmptyComponent(props) {
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.center],
      children: [(0, _jsxRuntime.jsx)(_reactNative.Image, {
        style: [_Theme.Styles.Width191, _Theme.Styles.height178],
        resizeMode: "contain",
        source: props.image
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.width218, _Theme.Styles.paddingTop16],
        children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.fontSize18, _Theme.Styles.lineHeight24, _Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.textAlignCenter],
          numberOfLines: 2,
          children: props.text
        })
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.Width196, _Theme.Styles.paddingTop8],
        children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.manropeRegular, _Theme.Styles.colorBlackTheme, _Theme.Styles.textAlignCenter],
          numberOfLines: 2,
          children: props.description
        })
      }), props.type == 1 ? (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.paddingTop24, _Theme.Styles.width222],
        children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
          label: props.label,
          loading: false,
          onPress: function onPress() {
            return props.onPress();
          }
        })
      }) : null]
    });
  }
