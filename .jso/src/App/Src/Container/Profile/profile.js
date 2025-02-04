  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Profile;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _native = _$$_REQUIRE(_dependencyMap[5]);
  var _Theme = _$$_REQUIRE(_dependencyMap[6]);
  var _Header = _$$_REQUIRE(_dependencyMap[7]);
  var _Store = _$$_REQUIRE(_dependencyMap[8]);
  var _Helper = _$$_REQUIRE(_dependencyMap[9]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[10]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function Profile() {
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(true),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      apiLoading = _useState2[0],
      setApiLoading = _useState2[1];
    var _useState3 = (0, _react.useState)(_Store.Store.getState().Reducer.USER_DATA),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      userData = _useState4[0],
      setUserData = _useState4[1];
    (0, _react.useEffect)(function () {
      _getUserData();
    }, []);
    console.log('profile data :', userData);
    var _getUserData = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        if (Object.keys(userData).length == 0) {
          yield (0, _Helper._getProfile)();
          setUserData(_Store.Store.getState().Reducer.USER_DATA);
          setApiLoading(false);
        } else {
          setApiLoading(false);
        }
      });
      return function _getUserData() {
        return _ref.apply(this, arguments);
      };
    }();
    return (0, _jsxRuntime.jsxs)(_reactNative.SafeAreaView, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
      children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.paddingHorizontal16],
        children: (0, _jsxRuntime.jsx)(_Header.CustomNavBar, {
          navigationEnabled: true,
          title: 'Profile'
        })
      }), apiLoading == true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.flexOne, _Theme.Styles.center],
        children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
          size: 'small',
          color: _Theme.COLORS.PRIMARY_COLOR
        })
      }) : (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.flexOne],
        children: [(0, _jsxRuntime.jsxs)(_reactNative.ImageBackground, {
          source: _$$_REQUIRE(_dependencyMap[11]),
          defaultSource: _$$_REQUIRE(_dependencyMap[11]),
          style: [_Theme.Styles.padding16, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorGreyishWhite, _Theme.Styles.borderRadius16],
          imageStyle: [_Theme.Styles.flexOne, _Theme.Styles.borderRadius16],
          children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.marginRight32],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Image, {
              source: _$$_REQUIRE(_dependencyMap[12]),
              style: [_Theme.Styles.height48, _Theme.Styles.Width48]
            }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.paddingLeft8, _Theme.Styles.paddingTop10, _Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight22],
              children: userData.name
            })]
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.paddingTop16, _Theme.Styles.spaceBetween, _Theme.Styles.row],
            children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.column],
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.colorSecondaryGrey, _Theme.Styles.fontSize14, _Theme.Styles.manropeMedium, _Theme.Styles.lineHeight22],
                children: "Date of birth"
              }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight22, _Theme.Styles.manropeBold],
                children: userData.dob != null ? userData.dob : '-'
              })]
            })
          })]
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.paddingTop24, _Theme.Styles.paddingBottom8],
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.fontSize18, _Theme.Styles.lineHeight24, _Theme.Styles.manropeBold, _Theme.Styles.colorBlackTheme],
            children: "Contact details"
          })
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.paddingTop16, _Theme.Styles.paddingBottom16, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorGreyishWhite, _Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius16],
          children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.paddingLeft16],
            children: [(0, _jsxRuntime.jsx)(Icon, {
              name: "phone",
              style: [_Theme.Styles.paddingTop4],
              size: _Theme.CONSTANTS.Width24,
              color: _Theme.COLORS.PRIMARY_COLOR
            }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.alignContentStart, _Theme.Styles.paddingLeft8],
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize14, _Theme.Styles.paddingLeft8, _Theme.Styles.manropeMedium, _Theme.Styles.lineHeight22, _Theme.Styles.colorSecondaryGrey],
                children: "Phone number"
              }), (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeBold, _Theme.Styles.lineHeight22, _Theme.Styles.colorBlackTheme, _Theme.Styles.paddingLeft4],
                children: [userData.phone.country_code != null ? userData.phone.country_code : '-', " ", userData.phone.number != null ? userData.phone.number : '-']
              })]
            })]
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.paddingLeft18, _Theme.Styles.paddingTop16],
            children: [(0, _jsxRuntime.jsx)(Icon, {
              name: "email",
              size: _Theme.CONSTANTS.Width24,
              color: _Theme.COLORS.PRIMARY_COLOR
            }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.alignContentStart, _Theme.Styles.paddingLeft12],
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeMedium, _Theme.Styles.lineHeight22, _Theme.Styles.colorSecondaryGrey],
                children: "Email"
              }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeBold, _Theme.Styles.lineHeight22, _Theme.Styles.colorBlackTheme],
                children: userData.email != null ? userData.email : '-'
              })]
            })]
          })]
        })]
      })]
    });
  }
