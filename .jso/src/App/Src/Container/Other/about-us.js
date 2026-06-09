  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = AboutUs;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _Header = _$$_REQUIRE(_dependencyMap[5]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[6]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[7]);
  var _openURL = function () {
    var _ref = (0, _asyncToGenerator2.default)(function* (url) {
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
      return _ref.apply(this, arguments);
    };
  }();
  function AboutUs() {
    return ((0, _jsxRuntime.jsxs)(_reactNativeSafeAreaContext.SafeAreaView, {
        style: [_Theme.Styles.flexGrowOne, _Theme.Styles.backgroundColorWhite, _Theme.Styles.paddingHorizontal16],
        edges: _Theme.CONSTANTS.edges,
        children: [(0, _jsxRuntime.jsx)(_Header.CustomNavBar, {
          navigationEnabled: true,
          title: 'About'
        }), (0, _jsxRuntime.jsxs)(_reactNative.ScrollView, {
          style: [_Theme.Styles.flexOne, _Theme.Styles.marginBottom24],
          showsVerticalScrollIndicator: false,
          scrollEnabled: true,
          bounces: false,
          overScrollMode: 'never',
          children: [(0, _jsxRuntime.jsx)(_reactNative.ImageBackground, {
            source: _$$_REQUIRE(_dependencyMap[8]),
            style: [_Theme.Styles.height172, _Theme.Styles.borderRadius16]
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.paddingTop16, _Theme.Styles.widtkh225],
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.fontSize24, _Theme.Styles.manropeSemiBold, _Theme.Styles.lineHeight32, _Theme.Styles.colorRaisinBlack],
              children: "Index Fund Investing, Simplified"
            })
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.paddingTop16],
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.fontSize16, _Theme.Styles.manropeRegular, _Theme.Styles.lineHeight20, _Theme.Styles.colorOuterSpace],
              children: "Welcome to MFnxt \u2014 India\u2019s only index fund-only investment platform. We make your investment journey easier with curated baskets like Emergency, Secured, Stable, Growth, Growth Plus, and Momentum \u2014 each built to suit different risk levels and goals."
            })
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.paddingTop8, _Theme.Styles.paddingBottom8],
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.fontSize16, _Theme.Styles.manropeRegular, _Theme.Styles.lineHeight24, _Theme.Styles.colorOuterSpace],
              children: "Get started in just 5 simple steps with the flexibility to invest via SIP or lumpsum. Whether you prefer a DIY approach or want expert guidance, we\u2019re here to support you with our hybrid model."
            })
          }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeSemiBold, _Theme.Styles.lineHeight20, _Theme.Styles.colorRaisinBlack],
            children: "Key Features:"
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter, _Theme.Styles.marginTop8],
            children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginRight6, _Theme.Styles.alignItemsCenter],
              children: (0, _jsxRuntime.jsx)(Icon, {
                name: 'tick',
                size: _Theme.CONSTANTS.Width16,
                color: _Theme.COLORS.PRIMARY_COLOR,
                style: [_Theme.Styles.activeZindex]
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeMedium, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight18],
              children: "Curated Baskets"
            })]
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter, _Theme.Styles.marginTop8],
            children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginRight6, _Theme.Styles.alignItemsCenter],
              children: (0, _jsxRuntime.jsx)(Icon, {
                name: 'tick',
                size: _Theme.CONSTANTS.Width16,
                color: _Theme.COLORS.PRIMARY_COLOR,
                style: [_Theme.Styles.activeZindex]
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeMedium, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight18],
              children: "SIP & Lumpsum Options"
            })]
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter, _Theme.Styles.marginTop8],
            children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginRight6, _Theme.Styles.alignItemsCenter],
              children: (0, _jsxRuntime.jsx)(Icon, {
                name: 'tick',
                size: _Theme.CONSTANTS.Width16,
                color: _Theme.COLORS.PRIMARY_COLOR,
                style: [_Theme.Styles.activeZindex]
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeMedium, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight18],
              children: "DIY-Friendly & Expert Support"
            })]
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter, _Theme.Styles.marginTop8],
            children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginRight6, _Theme.Styles.alignItemsCenter],
              children: (0, _jsxRuntime.jsx)(Icon, {
                name: 'tick',
                size: _Theme.CONSTANTS.Width16,
                color: _Theme.COLORS.PRIMARY_COLOR,
                style: [_Theme.Styles.activeZindex]
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeMedium, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight18],
              children: "Risk-Based Investment Choices"
            })]
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter, _Theme.Styles.marginTop8],
            children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginRight6, _Theme.Styles.alignItemsCenter],
              children: (0, _jsxRuntime.jsx)(Icon, {
                name: 'tick',
                size: _Theme.CONSTANTS.Width16,
                color: _Theme.COLORS.PRIMARY_COLOR,
                style: [_Theme.Styles.activeZindex]
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeMedium, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight18],
              children: "100% Index Fund-Only Platform"
            })]
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.column, _Theme.Styles.paddingTop16],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeRegular, _Theme.Styles.lineHeight24, _Theme.Styles.colorGunSmokeGrey],
              children: "Send your feedbacks at"
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              children: (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                activeOpacity: _Theme.CONSTANTS.activeOpacity,
                onPress: function onPress() {
                  return _reactNative.Linking.openURL('mailto:mfnxt.com@gmail.com');
                },
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.manropeRegular, _Theme.Styles.colorPrimary],
                  children: "hello@mfnxt.com"
                })
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
              activeOpacity: _Theme.CONSTANTS.activeOpacity,
              onPress: function onPress() {
                return _reactNative.Linking.openURL("tel:{+91 9844 9969 61}");
              },
              style: [_Theme.Styles.marginBottom32],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.manropeRegular, _Theme.Styles.colorPrimary],
                children: "+91 9844 9969 61"
              })
            })]
          })]
        })]
      })
    );
  }
