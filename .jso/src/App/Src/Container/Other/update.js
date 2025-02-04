  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Update;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _native = _$$_REQUIRE(_dependencyMap[4]);
  var _Theme = _$$_REQUIRE(_dependencyMap[5]);
  var _Button = _$$_REQUIRE(_dependencyMap[6]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[7]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function Update(props) {
    var navigation = (0, _native.useNavigation)();
    (0, _react.useEffect)(function () {
      var backAction = function backAction() {
        if (!navigation.isFocused() && props.route.params.currentVersion >= props.route.params.newVersion) {
          return false;
        }
        if (navigation.isFocused() && props.route.params.currentVersion < props.route.params.newVersion) {
          return true;
        }
      };
      var backHandler = _reactNative.BackHandler.addEventListener("hardwareBackPress", backAction);
      return function () {
        return backHandler.removeEventListener("hardwareBackPress", backAction);
      };
    }, [navigation]);
    function _openUrl() {
      return _openUrl2.apply(this, arguments);
    }
    function _openUrl2() {
      _openUrl2 = (0, _asyncToGenerator2.default)(function* () {
        var android_url = 'https://finvesto.in/';
        var ios_url = 'https://finvesto.in/';
        var url = android_url;
        var supported = yield _reactNative.Linking.canOpenURL(url);
        yield _reactNative.Linking.openURL(url);
        if (supported) {
          yield _reactNative.Linking.openURL(url);
        }
      });
      return _openUrl2.apply(this, arguments);
    }
    return (0, _jsxRuntime.jsxs)(_reactNative.SafeAreaView, {
      style: [_Theme.Styles.flexGrowOne, _Theme.Styles.alignItemsCenter],
      forceInset: _Theme.CONSTANTS.forceInset,
      children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.paddingTop56],
        children: (0, _jsxRuntime.jsx)(_reactNative.Image, {
          style: [_Theme.Styles.width156, _Theme.Styles.height194, _Theme.Styles.marginTop56],
          resizeMode: 'center',
          source: _$$_REQUIRE(_dependencyMap[8])
        })
      }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.paddingTop16],
        children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight24, _Theme.Styles.colorBlackTheme, _Theme.Styles.textAlignCenter],
          children: "We're better than ever"
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.paddingHorizontal32, _Theme.Styles.paddingTop8],
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24, _Theme.Styles.colorRaisinBlack, _Theme.Styles.textAlignCenter],
            numberOfLines: 2,
            children: "The new version of the application is now available in play store. Update now."
          })
        })]
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.flexOne, _Theme.Styles.Width238, _Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingTop10, _Theme.Styles.paddingTop32],
        children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
          label: 'Update now',
          onPress: function onPress() {
            return _openUrl();
          }
        })
      })]
    });
  }
