  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = BasketDetail;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[5]);
  var _native = _$$_REQUIRE(_dependencyMap[6]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[7]));
  var _Header = _$$_REQUIRE(_dependencyMap[8]);
  var _Theme = _$$_REQUIRE(_dependencyMap[9]);
  var _converter = _$$_REQUIRE(_dependencyMap[10]);
  var _Service = _$$_REQUIRE(_dependencyMap[11]);
  var _Button = _$$_REQUIRE(_dependencyMap[12]);
  var _Card = _$$_REQUIRE(_dependencyMap[13]);
  var _Helper = _$$_REQUIRE(_dependencyMap[14]);
  var _Store = _$$_REQUIRE(_dependencyMap[15]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[16]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  function BasketDetail(props) {
    var _basketBasicData$sche;
    var navigation = (0, _native.useNavigation)();
    var SIGNUP_PROGRESS_DATA = _Store.Store.getState().Reducer.SIGNUP_PROGRESS;
    var _useState = (0, _react.useState)(true),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      screenLoader = _useState2[0],
      setScreenLoader = _useState2[1];
    var _useState3 = (0, _react.useState)(false),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      SIPLoader = _useState4[0],
      setSIPLoader = _useState4[1];
    var _useState5 = (0, _react.useState)(false),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      lumpsumLoader = _useState6[0],
      setLumpsumLoader = _useState6[1];
    var _useState7 = (0, _react.useState)({}),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      basketBasicData = _useState8[0],
      setBasketBasicData = _useState8[1];
    (0, _react.useEffect)(function () {
      _getBasketDetails();
    }, []);
    var _goBack = function _goBack() {
      navigation.goBack();
    };
    var _handleFund = function _handleFund(id) {
      navigation.navigate('fundDetail', {
        can_invest: false,
        mf_id: id
      });
    };
    var _handleInvestment = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* (tab) {
        if (tab == 1) setSIPLoader(true);else setLumpsumLoader(true);
        var user_status = yield (0, _Helper._getProfile)();
        if (user_status.status == false) {
          if (tab == 1) setSIPLoader(false);else setLumpsumLoader(false);
          navigation.navigate('signIn');
          return;
        }
        var kyc_status = yield (0, _Helper._checkKycStatus)();
        if (kyc_status == 3) {
          var data = {
            id: props.route.params.id,
            flow: 'BASKET',
            type: null,
            available_investments: {
              sip_invest: true,
              lumpsum_invest: true
            }
          };
          navigation.navigate('direct-investment', {
            data: data,
            activeTab: tab
          });
        } else if (kyc_status == 2) {
          _reactNativeToastMessage.default.show({
            type: 'success',
            text1: 'Your KYC is under verification. We will update you on the status soon.'
          });
        } else if (kyc_status == 1) {
          navigation.navigate('personalDetail');
        }
        if (tab == 1) setSIPLoader(false);else setLumpsumLoader(false);
      });
      return function _handleInvestment(_x) {
        return _ref.apply(this, arguments);
      };
    }();
    var _getBasketDetails = function () {
      var _ref2 = (0, _asyncToGenerator2.default)(function* () {
        var api = 'baskets/detail';
        var is_get = false;
        var params = {
          basket_id: props.route.params.id
        };
        try {
          setScreenLoader(true);
          var response = yield (0, _Service.Service)(is_get, api, params);
          if (response.status_code == 200) {
            setBasketBasicData(response.data);
            setScreenLoader(false);
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
            setTimeout(function () {
              navigation.goBack();
            }, 1000);
          }
        } catch (error) {}
      });
      return function _getBasketDetails() {
        return _ref2.apply(this, arguments);
      };
    }();
    var DetailData = function DetailData(props) {
      return (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.fullWidth50, _Theme.Styles.paddingTop10],
        children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorSecondaryGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
          children: props.title
        }), props.returns == true ? (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.manropeSemiBold, props.value >= '0' ? _Theme.Styles.colorSuccessGreen : _Theme.Styles.colorErrorRed, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
          children: props.value
        }) : (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
          children: props.value
        })]
      });
    };
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaContext.SafeAreaView, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorLightBlue],
      edges: _Theme.CONSTANTS.edges,
      children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.LIGHT_BLUE
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.backgroundColorLightBlue],
        children: (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
          activeOpacity: _Theme.CONSTANTS.activeOpacity,
          style: [_Theme.Styles.paddingVertical16],
          hitSlop: _Theme.Styles.hitSlop5,
          onPress: function onPress() {
            return _goBack();
          },
          children: (0, _jsxRuntime.jsx)(Icon, {
            name: "arrow-left",
            size: 16,
            color: _Theme.COLORS.THEME_BLACK
          })
        })
      }), screenLoader == true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.flexOne, _Theme.Styles.center],
        children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
          size: 'small',
          color: _Theme.COLORS.PRIMARY_COLOR
        })
      }) : (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.flexOne, _Theme.Styles.paddingHorizontal16],
        children: [(0, _jsxRuntime.jsxs)(_reactNative.ScrollView, {
          style: [_Theme.Styles.flexOne],
          contentContainerStyle: [_Theme.Styles.paddingBottom24],
          showsVerticalScrollIndicator: false,
          scrollEnabled: true,
          bounces: false,
          overScrollMode: 'never',
          children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius16, _Theme.Styles.bordelrWidth1, _Theme.Styles.borderColorGrelyishWhite, _Theme.Styles.boxShadow],
            children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.spaceBetween],
              children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.padding16, _Theme.Styles.flexOne],
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize24, _Theme.Styles.lineHeight30, _Theme.Styles.flexOne],
                  children: basketBasicData == null ? undefined : basketBasicData.name
                })
              }), (0, _jsxRuntime.jsx)(_reactNative.Image, {
                source: {
                  uri: basketBasicData == null ? undefined : basketBasicData.icon
                },
                style: [_Theme.Styles.height52, _Theme.Styles.Width52, _Theme.Styles.marginRight16, _Theme.Styles.marginTop20],
                resizeMode: "cover"
              })]
            }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingTop20],
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.flexOne],
                children: basketBasicData == null ? undefined : basketBasicData.content
              }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.backgroundColorLightBlue, _Theme.Styles.borderRadius8, _Theme.Styles.marginTop12, _Theme.Styles.paddingBottom8],
                children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
                  style: [_Theme.Styles.paddingHorizontal8, _Theme.Styles.paddingTop16],
                  children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                    style: [_Theme.Styles.manropeMedium, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.flexOne],
                    children: "Why invest in High yield basket?"
                  }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                    children: (0, _jsxRuntime.jsx)(_reactNative.FlatList, {
                      data: basketBasicData == null ? undefined : basketBasicData.why_invest,
                      bounces: false,
                      overScrollMode: 'never',
                      showsVerticalScrollIndicator: false,
                      keyboardShouldPersistTaps: 'always',
                      keyExtractor: function keyExtractor(item, i) {
                        return "key-" + i;
                      },
                      contentContainerStyle: [_Theme.Styles.paddingTop8, _Theme.Styles.paddingBottom16],
                      numColumns: 1,
                      renderItem: function renderItem(_ref3) {
                        var item = _ref3.item,
                          index = _ref3.index;
                        return (0, _jsxRuntime.jsxs)(_reactNative.View, {
                          style: [_Theme.Styles.row, _Theme.Styles.paddingBottom4],
                          children: [(0, _jsxRuntime.jsx)(Icon, {
                            name: 'done',
                            size: _Theme.CONSTANTS.Width20,
                            style: [_Theme.Styles.paddingRight4],
                            color: _Theme.COLORS.SUCCESS_GREEN
                          }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                            style: [_Theme.Styles.manropeMedium, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight18, _Theme.Styles.flexOne],
                            children: item
                          })]
                        });
                      }
                    })
                  }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                    style: [_Theme.Styles.width270, _Theme.Styles.height2, _Theme.Styles.backgroundColorLightGreyBlue]
                  }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
                    style: [_Theme.Styles.row, _Theme.Styles.flexWrap],
                    children: [(0, _jsxRuntime.jsx)(DetailData, {
                      title: 'Min. SIP',
                      value: "\u20B9" + (0, _converter._formatToRupees)(basketBasicData == null ? undefined : basketBasicData.min_invest_sip)
                    }), (0, _jsxRuntime.jsx)(DetailData, {
                      title: 'Min Lumpsum',
                      value: "\u20B9" + (0, _converter._formatToRupees)(basketBasicData == null ? undefined : basketBasicData.min_lumspum_invest)
                    }), (0, _jsxRuntime.jsx)(DetailData, {
                      title: 'Risk',
                      value: basketBasicData == null ? undefined : basketBasicData.risk
                    }), (0, _jsxRuntime.jsx)(DetailData, {
                      title: 'Ideal for',
                      value: basketBasicData == null ? undefined : basketBasicData.ideal_for
                    })]
                  })]
                })
              }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.paddingTop20],
                children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight20, _Theme.Styles.flexOne],
                  children: "Fund breakdown"
                }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                  style: [_Theme.Styles.paddingBottom12],
                  children: (0, _jsxRuntime.jsx)(_Card.BasketAllocationCard, {
                    data: (basketBasicData == null ? undefined : basketBasicData.asset_allocation) || []
                  })
                })]
              })]
            })]
          }), (basketBasicData == null ? undefined : (_basketBasicData$sche = basketBasicData.scheme_allocation) == null ? undefined : _basketBasicData$sche.length) != 0 && (0, _jsxRuntime.jsxs)(_react.Fragment, {
            children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.paddingTop24, _Theme.Styles.paddingBottom16],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight24],
                children: "Mutual funds & allocations"
              })
            }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius16, _Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingTop16],
              children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.row, _Theme.Styles.flexOne],
                children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                  style: [_Theme.Styles.flexThree],
                  children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                    style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorSecondaryGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24],
                    children: "Fund name"
                  })
                }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                  style: [_Theme.Styles.flexOne],
                  children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                    style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorSecondaryGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24],
                    children: "Allocation"
                  })
                })]
              }), (0, _jsxRuntime.jsx)(_reactNative.FlatList, {
                data: (basketBasicData == null ? undefined : basketBasicData.scheme_allocation) || [],
                bounces: false,
                overScrollMode: 'never',
                showsVerticalScrollIndicator: false,
                keyboardShouldPersistTaps: 'always',
                keyExtractor: function keyExtractor(item, i) {
                  return "key-" + i;
                },
                contentContainerStyle: [_Theme.Styles.paddingTop8],
                numColumns: 1,
                renderItem: function renderItem(_ref4) {
                  var item = _ref4.item,
                    index = _ref4.index;
                  return (0, _jsxRuntime.jsxs)(_reactNative.View, {
                    style: [_Theme.Styles.row, _Theme.Styles.flexOne, _Theme.Styles.paddingBottom16],
                    children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                      activeOpacity: _Theme.CONSTANTS.activeOpacity,
                      style: [_Theme.Styles.flexThree],
                      onPress: function onPress() {
                        return _handleFund(item.mf_id);
                      },
                      children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                        style: [_Theme.Styles.manropeMedium, _Theme.Styles.colorPrimary, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight18],
                        children: item == null ? undefined : item.scheme_name
                      })
                    }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                      style: [_Theme.Styles.flexOne],
                      children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                        style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.alignSelfCenter, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                        children: [item == null ? undefined : item.percentage, "%"]
                      })
                    })]
                  });
                }
              })]
            })]
          })]
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.row, _Theme.Styles.marginVertical16],
          children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.flexOne, _Theme.Styles.paddingRight8],
            children: (0, _jsxRuntime.jsx)(_Button.LineButton, {
              label: 'Lumpsum',
              loading: lumpsumLoader,
              onPress: function onPress() {
                return _handleInvestment(2);
              }
            })
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.flexOne],
            children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
              label: "SIP",
              loading: SIPLoader,
              onPress: function onPress() {
                return _handleInvestment(1);
              }
            })
          })]
        })]
      })]
    });
  }
