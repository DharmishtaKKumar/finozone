  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = DrawerContent;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeEncryptedStorage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _reactNativeConfig = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[6]));
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[7]));
  var _netinfo = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[8]));
  var _reactNativeVersionInfo = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[9]));
  var _Theme = _$$_REQUIRE(_dependencyMap[10]);
  var _Store = _$$_REQUIRE(_dependencyMap[11]);
  var _Service = _$$_REQUIRE(_dependencyMap[12]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[13]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  function DrawerContent(_ref) {
    var navigation = _ref.navigation;
    (0, _react.useEffect)(function () {
      _checkForUpdate();
      _handleUnlock();
    }, []);
    var _handleUnlock = function () {
      var _ref2 = (0, _asyncToGenerator2.default)(function* () {
        var net_info = yield _netinfo.default.fetch();
        if (_Store.Store.getState().Reducer.REFRESH_TOKEN != null) {
          if (net_info.isConnected == true) {
            setTimeout(function () {
              navigation.navigate('unlock', {
                isLoggedIn: true,
                token: _Store.Store.getState().Reducer.REFRESH_TOKEN
              });
            }, 100);
          }
        }
      });
      return function _handleUnlock() {
        return _ref2.apply(this, arguments);
      };
    }();
    var _goBack = function _goBack() {
      navigation.closeDrawer();
    };
    var _logout = function () {
      var _ref3 = (0, _asyncToGenerator2.default)(function* () {
        yield _reactNativeEncryptedStorage.default.clear();
        _Store.Store.dispatch({
          type: 'RESET'
        });
        yield _reactNativeEncryptedStorage.default.setItem('@NEW_USER', 'true');
        navigation.navigate('home');
      });
      return function _logout() {
        return _ref3.apply(this, arguments);
      };
    }();
    var _navigateToScreen = function _navigateToScreen(screen) {
      navigation.closeDrawer();
      if (screen == 'about-us' && _Store.Store.getState().Reducer.USER_TOKEN == null) {
        navigation.navigate('about-us');
      } else if (_Store.Store.getState().Reducer.USER_TOKEN == null) {
        navigation.navigate('signIn');
      } else if (screen == null && _Store.Store.getState().Reducer.USER_TOKEN != null) {
        _logout();
      } else if (screen == 'orders') {
        navigation.navigate('orders', {
          fund_tab: false
        });
      } else if (screen != null) {
        navigation.navigate(screen);
      }
    };
    var _openURL = function () {
      var _ref4 = (0, _asyncToGenerator2.default)(function* (url) {
        var supported = yield _reactNative.Linking.canOpenURL(url);
        yield _reactNative.Linking.openURL(url);
        if (supported) {
          yield _reactNative.Linking.openURL(url);
        } else {
          navigation.closeDrawer();
          null;
        }
      });
      return function _openURL(_x) {
        return _ref4.apply(this, arguments);
      };
    }();
    var DrawerItem = function DrawerItem(props) {
      return (0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
        activeOpacity: _Theme.CONSTANTS.activeOpacity,
        onPress: function onPress() {
          return _navigateToScreen(props.screen);
        },
        style: [_Theme.Styles.rowSpaceCenter, _Theme.Styles.paddingHorizontal16, _Theme.Styles.marginBottom32],
        children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.rowCenter],
          children: [(0, _jsxRuntime.jsx)(Icon, {
            name: props.icon,
            size: _Theme.CONSTANTS.Width24,
            color: _Theme.COLORS.THEME_BLACK,
            style: props.style
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.marginLeft8],
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeMedium, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight22],
              children: props.label
            })
          })]
        }), props.label == 'Logout' ? null : (0, _jsxRuntime.jsx)(Icon, {
          name: 'chevron-right',
          size: _Theme.CONSTANTS.Width20,
          color: _Theme.COLORS.THEME_BLACK
        })]
      });
    };
    function _checkForUpdate() {
      return _checkForUpdate2.apply(this, arguments);
    }
    function _checkForUpdate2() {
      _checkForUpdate2 = (0, _asyncToGenerator2.default)(function* () {
        var get = true;
        var api = 'general/latest-version';
        var params = null;
        try {
          var response = yield (0, _Service.Service)(get, api, params);
          if (response.status_code == 200) {
            var current_version = _reactNative.Platform.OS === 'ios' ? _reactNativeConfig.default.IOS_RELEASE_VERSION : _reactNativeConfig.default.ANDROID_RELEASE_VERSION;
            var new_version = _reactNative.Platform.OS === 'ios' ? response.data.ios : response.data.android;
            if (new_version != null && parseInt(new_version) > parseInt(current_version)) {
              navigation.navigate('update', {
                currentVersion: current_version,
                newVersion: new_version
              });
            }
            ;
          }
          ;
        } catch (err) {}
        ;
      });
      return _checkForUpdate2.apply(this, arguments);
    }
    ;
    return (0, _jsxRuntime.jsx)(_reactNativeSafeAreaContext.SafeAreaView, {
      style: [_Theme.Styles.flexGrowOne, _Theme.Styles.backgroundColorWhite],
      children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.flexOne, _Theme.Styles.borderTopRightRadius16, _Theme.Styles.borderBottomRightRadius16, _Theme.Styles.padding16],
        children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
          hitSlop: _Theme.Styles.hitSlop5,
          activeOpacity: _Theme.CONSTANTS.activeOpacity,
          onPress: function onPress() {
            return _goBack();
          },
          style: [_Theme.Styles.marginTop20],
          children: (0, _jsxRuntime.jsx)(Icon, {
            name: "arrow-left",
            size: _Theme.CONSTANTS.Width16,
            color: _Theme.COLORS.THEME_BLACK
          })
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.spaceBetween, _Theme.Styles.flexGrowOne],
          children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.marginTop28],
            children: [(0, _jsxRuntime.jsx)(DrawerItem, {
              label: 'Profile',
              screen: 'profile',
              icon: 'person'
            }), (0, _jsxRuntime.jsx)(DrawerItem, {
              label: 'Orders',
              screen: 'orders',
              icon: 'list'
            }), (0, _jsxRuntime.jsx)(DrawerItem, {
              label: 'Manage SIPs',
              screen: 'sip',
              icon: 'manage-sip'
            }), (0, _jsxRuntime.jsx)(DrawerItem, {
              label: 'Reports',
              screen: 'reports',
              icon: 'report-book'
            }), (0, _jsxRuntime.jsx)(DrawerItem, {
              label: 'Account settings',
              screen: 'settings',
              icon: 'account-settings'
            }), (0, _jsxRuntime.jsx)(DrawerItem, {
              label: 'About',
              screen: 'about-us',
              icon: 'note',
              style: [_Theme.Styles.transForm180]
            }), _Store.Store.getState().Reducer.USER_TOKEN != null && (0, _jsxRuntime.jsx)(DrawerItem, {
              label: 'Logout',
              screen: null,
              icon: 'login'
            }), (0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
              activeOpacity: _Theme.CONSTANTS.activeOpacity,
              hitSlop: _Theme.Styles.hitSlop5,
              style: [_Theme.Styles.marginLeft16],
              onPress: function onPress() {
                return _openURL('https://mfnxt.com/terms-and-conditions.php');
              },
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorPrimary, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight18, _Theme.Styles.underLine],
                children: "Terms & Conditions"
              }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.row, _Theme.Styles.marginBottom10],
                children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                  style: [_Theme.Styles.medium, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight18, _Theme.Styles.colorPrimary],
                  children: ["Version - ", _reactNative.Platform.OS == 'ios' ? _reactNativeConfig.default.APP_VERSION_IOS : _reactNativeConfig.default.APP_VERSION_ANDROID]
                })
              })]
            })]
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.marginBottom24]
          })]
        })]
      })
    });
  }
