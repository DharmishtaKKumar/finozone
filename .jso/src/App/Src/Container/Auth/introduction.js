  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Introduction;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[5]);
  var _reactNativeEncryptedStorage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[6]));
  var _reactNativeSplashScreen = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[7]));
  var _Theme = _$$_REQUIRE(_dependencyMap[8]);
  var _router = _$$_REQUIRE(_dependencyMap[9]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[10]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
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
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaContext.SafeAreaView, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
      edges: _Theme.CONSTANTS.edges,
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
