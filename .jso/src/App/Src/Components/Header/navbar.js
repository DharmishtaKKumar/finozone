  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = CustomNavBar;
  var _react = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[2]);
  var _native = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _Store = _$$_REQUIRE(_dependencyMap[5]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[6]);
  function CustomNavBar(props) {
    var SIGNUP_PROGRESS_DATA = _Store.Store.getState().Reducer.SIGNUP_PROGRESS;
    var navigation = (0, _native.useNavigation)();
    var _goBack = function _goBack() {
      if (props.navigationEnabled == true) {
        if (SIGNUP_PROGRESS_DATA.status == 'NOMINEE_ADDED') {
          navigation.navigate('home');
        } else {
          navigation.goBack();
        }
      }
    };
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      style: [_Theme.Styles.rowSpaceCenter, _Theme.Styles.backgroundColorWhite, _Theme.Styles.paddingVertical16],
      children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter],
        children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
          activeOpacity: _Theme.CONSTANTS.activeOpacity,
          style: [_Theme.Styles.marginRight20],
          hitSlop: _Theme.Styles.hitSlop5,
          onPress: function onPress() {
            return _goBack();
          },
          children: (0, _jsxRuntime.jsx)(Icon, {
            name: "arrow-left",
            size: 16,
            color: _Theme.COLORS.THEME_BLACK
          })
        }), props.title != null && (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize24, _Theme.Styles.lineHeight30],
          children: props.title
        })]
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        children: props.rightIcon != null && (0, _jsxRuntime.jsx)(Icon, {
          name: props.rightIcon,
          size: 16,
          color: _Theme.COLORS.THEME_BLACK
        })
      })]
    });
  }
