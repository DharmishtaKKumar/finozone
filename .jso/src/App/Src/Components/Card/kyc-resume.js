  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = KYCResume;
  var _react = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[2]);
  var _native = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _Store = _$$_REQUIRE(_dependencyMap[5]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[6]);
  function KYCResume() {
    var SIGNUP_PROGRESS_DATA = _Store.Store.getState().Reducer.SIGNUP_PROGRESS;
    var progress = _Store.Store.getState().Reducer.USER_DATA;
    var navigation = (0, _native.useNavigation)();
    var _resumeKYC = function _resumeKYC() {
      navigation.navigate('personalDetail');
    };
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      style: [_Theme.Styles.backgroundColorLavender, _Theme.Styles.borderRadius16, _Theme.Styles.padding16],
      children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.alignSelfFlexEnd, _Theme.Styles.position],
        children: (0, _jsxRuntime.jsx)(_reactNative.Image, {
          source: _$$_REQUIRE(_dependencyMap[7]),
          style: [_Theme.Styles.width94, _Theme.Styles.height72, _Theme.Styles.borderTopRightRadius16]
        })
      }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.alignItemsCenter, _Theme.Styles.marginBottom8],
        children: [(0, _jsxRuntime.jsx)(_reactNative.Image, {
          source: _$$_REQUIRE(_dependencyMap[8]),
          style: [_Theme.Styles.Width60, _Theme.Styles.height72, _Theme.Styles.marginBottom20],
          resizeMode: "contain"
        }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.fontSize18, _Theme.Styles.lineHeight26, _Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.textAlignCenter],
          children: progress.signup_progress_status == 'NOMINEE_UPDATE' ? 'Authorization Pending' : 'Complete your KYC'
        })]
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.marginBottom38],
        children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeMedium, _Theme.Styles.lineHeight22, _Theme.Styles.colorBlackTheme, _Theme.Styles.textAlignCenter],
          children: 'You almost there. Complete your KYC to start investing.'
        })
      }), progress.signup_progress_status != 'NOMINEE_UPDATE' && (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
        style: [_Theme.Styles.backgroundColorPrimary, _Theme.Styles.marginTop16, _Theme.Styles.paddingHorizontal32, _Theme.Styles.paddingVertical16, _Theme.Styles.alignSelfCenter, _Theme.Styles.borderRadius16],
        activeOpacity: _Theme.CONSTANTS.activeOpacity,
        onPress: function onPress() {
          return _resumeKYC();
        },
        children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.fontSize16, _Theme.Styles.manropeBold, _Theme.Styles.lineHeight24, _Theme.Styles.colorWhite],
          children: "Finish set-up"
        })
      })]
    });
  }
  ;
