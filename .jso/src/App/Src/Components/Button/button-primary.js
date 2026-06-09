  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = PrimaryButton;
  var _react = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[2]);
  var _Theme = _$$_REQUIRE(_dependencyMap[3]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[4]);
  function PrimaryButton(props) {
    return (0, _jsxRuntime.jsx)(_reactNative.View, {
      style: [_Theme.Styles.backgroundColorWhite, props.type === 3 ? _Theme.Styles.borderRadius10 : _Theme.Styles.borderRadius16],
      children: (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
        activeOpacity: _Theme.CONSTANTS.activeOpacity,
        disabled: props.disabled || props.loading,
        onPress: function onPress() {
          return props.onPress();
        },
        style: [_Theme.Styles.padding16, _Theme.Styles.borderRadius16, _Theme.Styles.center, _Theme.Styles.backgroundColorPrimary, props.type === 2 && [_Theme.Styles.height56], props.type === 3 && [_Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingVertical8, _Theme.Styles.borderRadius10], props.disabled === true && [_Theme.Styles.opacity50], props.btnStyle != undefined && props.btnStyle],
        children: props.loading ? (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.height24],
          children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
            color: _Theme.COLORS.WHITE,
            size: 'small'
          })
        }) : (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24, _Theme.Styles.colorWhite, props.textStyle],
          children: props.label
        })
      })
    });
  }
