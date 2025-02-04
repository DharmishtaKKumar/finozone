  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = DrawerContent;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _reactNativeSafeAreaView = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[4]));
  var _reactNativeEncryptedStorage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _reactNativeConfig = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[6]));
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[7]));
  var _netinfo = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[8]));
  var _reactNativeVersionInfo = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[9]));
  var _Theme = _$$_REQUIRE(_dependencyMap[10]);
  var _Store = _$$_REQUIRE(_dependencyMap[11]);
  var _Service = _$$_REQUIRE(_dependencyMap[12]);
  var _typescript = _$$_REQUIRE(_dependencyMap[13]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[14]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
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
        console.log('logout');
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
            var current_version = _reactNativeConfig.default.ANDROID_RELEASE_VERSION;
            var new_version = response.data.android;
            if (new_version != null && parseInt(new_version) > parseInt(current_version)) {
              navigation.navigate('update', {
                currentVersion: current_version,
                newVersion: new_version
              });
            }
            ;
          }
          ;
        } catch (err) {
          console.log('err', err);
        }
        ;
      });
      return _checkForUpdate2.apply(this, arguments);
    }
    ;
    return (0, _jsxRuntime.jsx)(_reactNativeSafeAreaView.default, {
      style: [_Theme.Styles.flexGrowOne, _Theme.Styles.backgroundColorWhite],
      forceInset: _Theme.CONSTANTS.forceInset,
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
            })]
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.marginBottom24],
            children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.marginBottom10],
              children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                style: [_Theme.Styles.medium, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight18, _Theme.Styles.colorPrimary],
                children: ["Version - ", _reactNativeVersionInfo.default.appVersion]
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
              activeOpacity: _Theme.CONSTANTS.activeOpacity,
              hitSlop: _Theme.Styles.hitSlop5,
              onPress: function onPress() {
                return _openURL('https://finvesto.in/terms-conditions');
              },
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorPrimary, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight18, _Theme.Styles.underLine],
                children: "Terms & Conditions"
              })
            })]
          })]
        })]
      })
    });
  }
