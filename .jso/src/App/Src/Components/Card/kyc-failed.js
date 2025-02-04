  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _native = _$$_REQUIRE(_dependencyMap[4]);
  var _Theme = _$$_REQUIRE(_dependencyMap[5]);
  var _Store = _$$_REQUIRE(_dependencyMap[6]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[7]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  var _default = exports.default = (0, _react.memo)(KycFailed);
  function KycFailed(props) {
    var navigation = (0, _native.useNavigation)();
    var SIGNUP_PROGRESS_DATA = _Store.Store.getState().Reducer.SIGNUP_PROGRESS;
    var _useState = (0, _react.useState)(false),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      viewMore = _useState2[0],
      setViewMore = _useState2[1];
    var _useState3 = (0, _react.useState)(props.errors),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      errors = _useState4[0],
      setErrors = _useState4[1];
    (0, _react.useEffect)(function () {
      viewMore == false ? setErrors(errors) : setErrors(errors.slice(0, 2));
    }, [viewMore]);
    console.log('errors:', errors);
    var _kycFailed = function _kycFailed() {
      console.log('SIGNUP_PROGRESS_DATA:::', SIGNUP_PROGRESS_DATA);
      if (SIGNUP_PROGRESS_DATA.status == 'NOMINEE_ADDED') {
        navigation.navigate('documents');
      } else {
        navigation.navigate('personalDetail');
      }
    };
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius16],
      children: [(0, _jsxRuntime.jsx)(_reactNative.Image, {
        source: _$$_REQUIRE(_dependencyMap[8]),
        style: [_Theme.Styles.Width84, _Theme.Styles.height80, _Theme.Styles.alignSelfFlexEnd, _Theme.Styles.position, _Theme.Styles.borderTopRightRadius16]
      }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.paddingTop16, _Theme.Styles.row, _Theme.Styles.paddingLeft16],
        children: [(0, _jsxRuntime.jsx)(_reactNative.Image, {
          source: _$$_REQUIRE(_dependencyMap[9]),
          style: [_Theme.Styles.Width35, _Theme.Styles.height34, _Theme.Styles.paddingTop4],
          resizeMode: "contain"
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.Width230, _Theme.Styles.paddingLeft8],
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.fontSize16, _Theme.Styles.lineHeight24, _Theme.Styles.manropeSemiBold, _Theme.Styles.colorRaisinBlack],
            children: "Your request for KYC verification was rejected"
          })
        })]
      }), errors.length != 0 && (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.paddingTop14, _Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingBottom20],
        children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.backgroundColorCream, _Theme.Styles.borderRadius8],
          children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.padding8],
            children: [(0, _jsxRuntime.jsx)(Icon, {
              name: "note",
              size: _Theme.CONSTANTS.Width24,
              color: _Theme.COLORS.ERR_RED,
              style: [_Theme.Styles.paddingRight8]
            }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.manropeSemiBold, _Theme.Styles.colorErrorRed],
              children: "Reasons for rejection"
            })]
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            children: (0, _jsxRuntime.jsx)(_reactNative.FlatList, {
              data: errors,
              keyExtractor: function keyExtractor(item, i) {
                return "key-" + i;
              },
              renderItem: function renderItem(_ref) {
                var item = _ref.item,
                  index = _ref.index;
                return (0, _jsxRuntime.jsx)(_reactNative.View, {
                  children: (0, _jsxRuntime.jsx)(_reactNative.View, {
                    style: [_Theme.Styles.column, _Theme.Styles.paddingLeft10],
                    children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
                      style: [_Theme.Styles.row],
                      children: [(0, _jsxRuntime.jsxs)(_reactNative.Text, {
                        style: [_Theme.Styles.fontSize12, _Theme.Styles.manropeRegular, _Theme.Styles.lineHeight20, _Theme.Styles.colorRaisinBlack, _Theme.Styles.paddingRight4],
                        children: [index + 1, "."]
                      }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                        style: [_Theme.Styles.fontSize12, _Theme.Styles.manropeRegular, _Theme.Styles.lineHeight20, _Theme.Styles.colorRaisinBlack],
                        children: item
                      })]
                    })
                  })
                });
              },
              ListFooterComponent: function ListFooterComponent() {
                return (0, _jsxRuntime.jsx)(_reactNative.View, {
                  children: errors.length > 1 ? (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                    activeOpacity: _Theme.CONSTANTS.activeOpacity,
                    style: [_Theme.Styles.alignItemsCenter],
                    onPress: function onPress() {
                      return setViewMore(!viewMore);
                    },
                    children: (0, _jsxRuntime.jsx)(_reactNative.View, {
                      style: [_Theme.Styles.paddingTop12, _Theme.Styles.paddingBottom16],
                      children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
                        style: [_Theme.Styles.row],
                        children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                          style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.manropeSemiBold, _Theme.Styles.colorRaisinBlack, _Theme.Styles.textAlignCenter, _Theme.Styles.paddingRight16],
                          children: viewMore ? 'View more' : 'View less'
                        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                          activeOpacity: _Theme.CONSTANTS.activeOpacity,
                          style: [_Theme.Styles.center],
                          children: (0, _jsxRuntime.jsx)(Icon, {
                            name: "down",
                            size: _Theme.CONSTANTS.Width24,
                            color: _Theme.COLORS.RAISIN_BLACK,
                            style: [_Theme.Styles.alignItemsCenter, _Theme.Styles.position, viewMore ? null : _Theme.Styles.transForm180]
                          })
                        })]
                      })
                    })
                  }) : (0, _jsxRuntime.jsx)(_reactNative.View, {
                    style: [_Theme.Styles.paddingBottom16]
                  })
                });
              }
            })
          })]
        })
      }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
        style: [_Theme.Styles.backgroundColorPrimary, _Theme.Styles.paddingHorizontal32, _Theme.Styles.paddingVertical16, _Theme.Styles.alignSelfCenter, _Theme.Styles.borderRadius16],
        activeOpacity: _Theme.CONSTANTS.activeOpacity,
        onPress: function onPress() {
          return _kycFailed();
        },
        children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.fontSize16, _Theme.Styles.manropeBold, _Theme.Styles.lineHeight24, _Theme.Styles.colorWhite],
          children: "Finish set-up"
        })
      })]
    });
  }
  ;
