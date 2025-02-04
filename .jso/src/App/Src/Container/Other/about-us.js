  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = AboutUs;
  var _react = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[2]);
  var _Theme = _$$_REQUIRE(_dependencyMap[3]);
  var _Header = _$$_REQUIRE(_dependencyMap[4]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[5]);
  function AboutUs() {
    return (0, _jsxRuntime.jsxs)(_reactNative.SafeAreaView, {
      style: [_Theme.Styles.flexGrowOne, _Theme.Styles.backgroundColorWhite, _Theme.Styles.paddingHorizontal16],
      children: [(0, _jsxRuntime.jsx)(_Header.CustomNavBar, {
        navigationEnabled: true,
        title: 'About'
      }), (0, _jsxRuntime.jsxs)(_reactNative.ScrollView, {
        style: [_Theme.Styles.flexOne],
        showsVerticalScrollIndicator: false,
        scrollEnabled: true,
        bounces: false,
        overScrollMode: 'never',
        children: [(0, _jsxRuntime.jsx)(_reactNative.ImageBackground, {
          source: _$$_REQUIRE(_dependencyMap[6]),
          style: [_Theme.Styles.height172, _Theme.Styles.borderRadius16]
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.paddingTop16, _Theme.Styles.width225],
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.fontSize24, _Theme.Styles.manropeSemiBold, _Theme.Styles.lineHeight32, _Theme.Styles.colorRaisinBlack],
            children: "Helping you to invest everyday"
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.paddingTop16],
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.fontSize16, _Theme.Styles.manropeRegular, _Theme.Styles.lineHeight24, _Theme.Styles.colorRaisinBlack],
            children: "The MFnxt app provides goal-based investment, SIP or Lumpsum investment amount recommendation, portfolio rebalancing, and e-KYC to smoothen the clients' investment journey. In addition, it provides features for individual investors to explore various mutual fund schemes based on their life goals and perform direct investments."
          })
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.column, _Theme.Styles.paddingTop24],
          children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeRegular, _Theme.Styles.lineHeight24, _Theme.Styles.colorGunSmokeGrey],
            children: "Send your feedbacks at"
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            children: (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
              activeOpacity: _Theme.CONSTANTS.activeOpacity,
              onPress: function onPress() {
                return _reactNative.Linking.openURL('mailto:connect@finozone.in');
              },
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.manropeRegular, _Theme.Styles.colorPrimary],
                children: "feedbacks@finozone.com"
              })
            })
          }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
            activeOpacity: _Theme.CONSTANTS.activeOpacity,
            onPress: function onPress() {
              return _reactNative.Linking.openURL("tel:{+91 8891 1154 20}");
            },
            style: [_Theme.Styles.marginBottom32],
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.manropeRegular, _Theme.Styles.colorPrimary],
              children: "+91 8891 1154 20"
            })
          })]
        })]
      })]
    });
  }
  ;
