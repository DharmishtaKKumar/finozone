  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = TabHeader;
  var _react = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[2]);
  var _native = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[5]);
  function TabHeader(props) {
    var navigation = (0, _native.useNavigation)();
    var _openDrawer = function _openDrawer() {
      navigation.openDrawer();
    };
    return (0, _jsxRuntime.jsx)(_reactNative.View, {
      children: props.type == 1 ? (0, _jsxRuntime.jsx)(_reactNative.View, {
        children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize24],
          children: props.title
        })
      }) : (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.rowSpaceCenter, _Theme.Styles.padding16, _Theme.Styles.marginTop8],
        children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
          activeOpacity: _Theme.CONSTANTS.activeOpacity,
          hitSlop: _Theme.Styles.hitSlop5,
          onPress: function onPress() {
            return _openDrawer();
          },
          children: (0, _jsxRuntime.jsx)(Icon, {
            name: "menu",
            size: _Theme.CONSTANTS.Width24,
            color: _Theme.COLORS.THEME_BLACK
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.Image, {
          source: _$$_REQUIRE(_dependencyMap[6]),
          style: [_Theme.Styles.width100, _Theme.Styles.height28],
          resizeMode: "cover"
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.row, _Theme.Styles.paddingRight6],
          children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
            activeOpacity: _Theme.CONSTANTS.activeOpacity,
            onPress: function onPress() {
              return navigation.navigate('notificationList');
            },
            hitSlop: _Theme.Styles.hitSlop5,
            children: (0, _jsxRuntime.jsx)(Icon, {
              name: "notification",
              size: _Theme.CONSTANTS.Width24,
              color: _Theme.COLORS.BLACK_DARK
            })
          }), props.notificationCount > 0 && (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.borderRadius20, _Theme.Styles.backgroundColorPrimary, _Theme.Styles.marginTopMinus8, _Theme.Styles.heightWidth22, _Theme.Styles.marginLeft14, _Theme.Styles.position],
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.colorWhite, _Theme.Styles.manropeMedium, _Theme.Styles.fontSize10, _Theme.Styles.lineHeight18, _Theme.Styles.alignSelfCenter, _Theme.Styles.paddingTop2],
              children: props.notificationCount <= 99 ? props.notificationCount : '99+'
            })
          })]
        })]
      })
    });
  }
  ;
