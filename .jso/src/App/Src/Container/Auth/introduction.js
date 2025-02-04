  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Introduction;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaView = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _reactNativeEncryptedStorage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[6]));
  var _reactNativeSplashScreen = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[7]));
  var _Theme = _$$_REQUIRE(_dependencyMap[8]);
  var _router = _$$_REQUIRE(_dependencyMap[9]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[10]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function Introduction() {
    var _React$useContext = _react.default.useContext(_router.AuthContext),
      oldUer = _React$useContext.oldUer;
    var _useState = (0, _react.useState)(false),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      apiLoader = _useState2[0],
      setApiLoader = _useState2[1];
    (0, _react.useEffect)(function () {
      _reactNativeSplashScreen.default.hide();
    }, []);
    var _handleNext = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        setApiLoader(true);
        yield _reactNativeEncryptedStorage.default.setItem('@NEW_USER', 'true');
        oldUer();
        setApiLoader(false);
      });
      return function _handleNext() {
        return _ref.apply(this, arguments);
      };
    }();
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaView.default, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
      forceInset: _Theme.CONSTANTS.forceInset,
      children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.WHITE
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.paddingTop36],
        children: (0, _jsxRuntime.jsx)(_reactNative.Image, {
          source: _$$_REQUIRE(_dependencyMap[11]),
          style: [_Theme.Styles.width, _Theme.Styles.height495]
        })
      }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.positionAbsoluteBottom, _Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingBottom32],
        children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize32, _Theme.Styles.colorSecondary],
          children: "Welcome"
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.marginTop4, _Theme.Styles.marginBottom16],
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight26, _Theme.Styles.colorSecondary],
            children: "Login using your registered phone number and stride to your wealth creation."
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
          activeOpacity: _Theme.CONSTANTS.activeOpacity,
          style: [_Theme.Styles.heightWidth56, _Theme.Styles.backgroundColorPrimary, _Theme.Styles.borderRadius30, _Theme.Styles.center],
          onPress: function onPress() {
            return _handleNext();
          },
          children: apiLoader == true ? (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
            color: _Theme.COLORS.WHITE,
            size: 'small'
          }) : (0, _jsxRuntime.jsx)(Icon, {
            name: 'arrow-left',
            size: _Theme.CONSTANTS.Width16,
            color: _Theme.COLORS.WHITE,
            style: [_Theme.Styles.transForm180]
          })
        })]
      })]
    });
  }
