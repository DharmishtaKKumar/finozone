  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = KycVerification;
  var _react = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[2]);
  var _Theme = _$$_REQUIRE(_dependencyMap[3]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[4]);
  function KycVerification(props) {
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius16],
      children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.alignSelfFlexEnd, _Theme.Styles.position],
        children: (0, _jsxRuntime.jsx)(_reactNative.Image, {
          source: _$$_REQUIRE(_dependencyMap[5]),
          style: [_Theme.Styles.Width80, _Theme.Styles.height76, _Theme.Styles.alignSelfFlexEnd, _Theme.Styles.position, _Theme.Styles.borderTopRightRadius16]
        })
      }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.paddingTop12, _Theme.Styles.alignItemsCenter],
        children: [(0, _jsxRuntime.jsx)(_reactNative.Image, {
          source: _$$_REQUIRE(_dependencyMap[6]),
          style: [_Theme.Styles.Width80, _Theme.Styles.height72, _Theme.Styles.paddingTop4],
          resizeMode: "contain"
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.paddingHorizontal38],
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.fontSize18, _Theme.Styles.lineHeight26, _Theme.Styles.manropeSemiBold, _Theme.Styles.colorRaisinBlack, _Theme.Styles.textAlignCenter],
            children: "Your KYC has been submitted to KRA"
          })
        })]
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.paddingTop8, _Theme.Styles.paddingHorizontal18, _Theme.Styles.paddingBottom16],
        children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeMedium, _Theme.Styles.lineHeight22, _Theme.Styles.colorRaisinBlack, _Theme.Styles.textAlignCenter],
          children: "Your KYC application has been successfully submitted to the KRA. Once it has been approved, we will notify you."
        })
      })]
    });
  }
  ;
