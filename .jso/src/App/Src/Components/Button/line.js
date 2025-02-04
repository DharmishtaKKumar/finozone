  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = LineButton;
  var _react = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[2]);
  var _Theme = _$$_REQUIRE(_dependencyMap[3]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[4]);
  function LineButton(props) {
    return (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
      style: [props.disabled && _Theme.Styles.opacity50, _Theme.Styles.borderRadius16, _Theme.Styles.center, _Theme.Styles.height56, _Theme.Styles.backgroundColorWhite, {
        borderColor: props.color
      }, props.btnStyle && props.btnStyle, props.border != true && _Theme.Styles.borderWidth1],
      activeOpacity: _Theme.CONSTANTS.activeOpacity,
      disabled: props.disabled || props.loading,
      onPress: function onPress() {
        return props.onPress();
      },
      children: props.loading ? (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.height24],
        children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
          color: _Theme.COLORS.PRIMARY_COLOR,
          size: 'small'
        })
      }) : (0, _jsxRuntime.jsx)(_reactNative.View, {
        children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24, _Theme.Styles.textAlignCenter, {
            color: props.color
          }, props.btnTextStyle && props.btnTextStyle],
          children: props.label
        })
      })
    });
  }
