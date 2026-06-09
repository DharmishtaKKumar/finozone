  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Authbanner;
  var _react = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[2]);
  var _native = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[5]);
  function Authbanner(props) {
    var navigation = (0, _native.useNavigation)();
    var _goBack = function _goBack() {
      if (props.navigationEnabled == true) {
        navigation.goBack();
      }
    };
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      children: [props.navigationEnabled == true && (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
        activeOpacity: _Theme.CONSTANTS.activeOpacity,
        style: [_Theme.Styles.padding16],
        hitSlop: _Theme.Styles.hitSlop5,
        onPress: function onPress() {
          return _goBack();
        },
        children: (0, _jsxRuntime.jsx)(Icon, {
          name: "arrow-left",
          size: _Theme.CONSTANTS.Width16,
          color: _Theme.COLORS.THEME_BLACK
        })
      }), (0, _jsxRuntime.jsx)(_reactNative.Image, {
        source: props.image,
        style: [_Theme.Styles.fullWidth, _Theme.Styles.heightVertical250, _Theme.Styles.marginBottom40],
        resizeMode: props.imageResizMode
      }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.paddingHorizontal16],
        children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.row],
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeBold, _Theme.Styles.lineHeight25, _Theme.Styles.fontSize22, _Theme.Styles.colorBlackTheme],
            children: props.title
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.row, _Theme.Styles.marginTop4],
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24, _Theme.Styles.colorBlackTheme],
            numberOfLines: 2,
            ellipsizeMode: "tail",
            children: props.description
          })
        })]
      })]
    });
  }
  ;
