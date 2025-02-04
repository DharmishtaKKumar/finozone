  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = KYCSuccess;
  var _react = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[2]);
  var _native = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _Button = _$$_REQUIRE(_dependencyMap[5]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[6]);
  function KYCSuccess(props) {
    var navigation = (0, _native.useNavigation)();
    var _handleInvestment = function _handleInvestment() {
      navigation.navigate('life-goals-stack');
    };
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      style: [_Theme.Styles.backgroundColorLightishGreen, _Theme.Styles.borderRadius16],
      children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.alignSelfFlexEnd, _Theme.Styles.position],
        children: (0, _jsxRuntime.jsx)(_reactNative.Image, {
          source: _$$_REQUIRE(_dependencyMap[7]),
          style: [_Theme.Styles.width94, _Theme.Styles.height72, _Theme.Styles.alignSelfFlexEnd, _Theme.Styles.position, _Theme.Styles.borderTopRightRadius16]
        })
      }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.paddingTop12, _Theme.Styles.alignItemsCenter],
        children: [(0, _jsxRuntime.jsx)(_reactNative.Image, {
          source: _$$_REQUIRE(_dependencyMap[8]),
          style: [_Theme.Styles.Width80, _Theme.Styles.height72, _Theme.Styles.paddingTop4],
          resizeMode: "contain"
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.paddingHorizontal38],
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.fontSize18, _Theme.Styles.lineHeight26, _Theme.Styles.manropeSemiBold, _Theme.Styles.colorRaisinBlack, _Theme.Styles.textAlignCenter],
            children: "KYC approved successfully"
          })
        })]
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.paddingTop8, _Theme.Styles.paddingHorizontal18, _Theme.Styles.paddingBottom16],
        children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeMedium, _Theme.Styles.lineHeight22, _Theme.Styles.colorRaisinBlack, _Theme.Styles.textAlignCenter],
          children: "Your KYC application has been successfully approved by KRA. You can now start your wealth creation journey."
        })
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.paddingHorizontal64, _Theme.Styles.paddingBottom16],
        children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
          label: 'Start investment',
          onPress: function onPress() {
            return _handleInvestment();
          }
        })
      })]
    });
  }
  ;
