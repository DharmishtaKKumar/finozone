  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = CustomTab;
  var _react = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[2]);
  var _Theme = _$$_REQUIRE(_dependencyMap[3]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[4]);
  function CustomTab(props) {
    function _selectTab(item) {
      props.onSelectTab(item);
    }
    return (0, _jsxRuntime.jsx)(_reactNative.View, {
      style: [_Theme.Styles.paddingHorizontal16, props.type === 1 && _Theme.Styles.spaceBetween, _Theme.Styles.rowCenter, _Theme.Styles.backgroundColorWhite],
      children: props.data.map(function (item, index) {
        return (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
          activeOpacity: _Theme.CONSTANTS.activeOpacity,
          disabled: item.disabled,
          style: [props.type !== 1 && _Theme.Styles.flexTwo, _Theme.Styles.paddingVertical16, _Theme.Styles.alignItemsCenter],
          onPress: function onPress() {
            return _selectTab(item);
          },
          children: (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [item.id == props.activeTab && [_Theme.Styles.borderBottomColorPrimary, _Theme.Styles.borderBottomWidth2]],
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.fontSize14, _Theme.Styles.alignSelfCenter, _Theme.Styles.lineHeight20, _Theme.Styles.textAlignCenter, _Theme.Styles.paddingBottom8, item.id == props.activeTab ? [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme] : [_Theme.Styles.manropeRegular, _Theme.Styles.colorGunSmokeGrey]],
              children: item.name
            })
          })
        }, index);
      })
    });
  }
