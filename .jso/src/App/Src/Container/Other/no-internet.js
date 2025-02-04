  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = NoInternet;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _native = _$$_REQUIRE(_dependencyMap[4]);
  var _netinfo = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _Theme = _$$_REQUIRE(_dependencyMap[6]);
  var _Store = _$$_REQUIRE(_dependencyMap[7]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[8]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function NoInternet(props) {
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(false),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      loading = _useState2[0],
      setLoading = _useState2[1];
    var _useState3 = (0, _react.useState)(null),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      isNetworkAvailable = _useState4[0],
      setIsNetworkAvailable = _useState4[1];
    var _useState5 = (0, _react.useState)(false),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      isCheckAvailability = _useState6[0],
      setIsCheckAvailability = _useState6[1];
    (0, _react.useEffect)(function () {
      var unsubscribe = _netinfo.default.addEventListener(function (state) {
        if (state.isConnected) {
          setIsNetworkAvailable(state.isConnected);
        }
      });
      return function () {
        return unsubscribe();
      };
    }, [isCheckAvailability]);
    (0, _react.useEffect)(function () {
      if (isNetworkAvailable == true) {
        if (_Store.Store.getState().Reducer.REFRESH_TOKEN != null) {
          navigation.push('unlock', {
            isLoggedIn: true,
            token: _Store.Store.getState().Reducer.REFRESH_TOKEN,
            from: 'noInternet'
          });
        } else {
          navigation.navigate('home');
        }
      }
    }, [isNetworkAvailable]);
    (0, _react.useEffect)(function () {
      return navigation.addListener('beforeRemove', function (e) {
        if (isNetworkAvailable == true) {
          return;
        }
        e.preventDefault();
      });
    }, []);
    function _tryAgain() {
      setLoading(true);
      setIsCheckAvailability(!isCheckAvailability);
      setTimeout(function () {
        setLoading(false);
      }, 500);
    }
    return (0, _jsxRuntime.jsx)(_reactNative.SafeAreaView, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.center, _Theme.Styles.backgroundColorAliceBlue],
      forceInset: _Theme.CONSTANTS.forceInset,
      children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.center],
        children: [(0, _jsxRuntime.jsx)(_reactNative.Image, {
          style: [_Theme.Styles.Width191, _Theme.Styles.height178],
          resizeMode: "contain",
          source: _$$_REQUIRE(_dependencyMap[9])
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.paddingTop16],
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.semiBold, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight24, _Theme.Styles.colorRaisinBlack, _Theme.Styles.textAlignCenter],
            numberOfLines: 1,
            children: "No internet connection"
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.paddingHorizontal92, _Theme.Styles.paddingTop8],
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.manropeRegular, _Theme.Styles.colorBlackTheme, _Theme.Styles.textAlignCenter],
            numberOfLines: 2,
            children: "Check your connection or try again later"
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.paddingTop24],
          children: (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
            activeOpacity: _Theme.CONSTANTS.activeOpacity,
            disabled: loading,
            onPress: function onPress() {
              _tryAgain();
            },
            style: [_Theme.Styles.borderRadius16, _Theme.Styles.width222, _Theme.Styles.center, _Theme.Styles.paddingHorizontal68, _Theme.Styles.backgroundColorPrimary, _Theme.Styles.height56],
            children: loading ? (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.height24],
              children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
                color: _Theme.COLORS.WHITE,
                size: 'small'
              })
            }) : (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.semiBold, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24, _Theme.Styles.colorWhite, _Theme.Styles.textAlignCenter],
              children: "Try again"
            })
          })
        })]
      })
    });
  }
