  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _native = _$$_REQUIRE(_dependencyMap[5]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[6]);
  var _reactNativePermissions = _$$_REQUIRE(_dependencyMap[7]);
  var _reactNativeOnesignal = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[8]));
  var _reactNativeReanimatedCarousel = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[9]));
  var _netinfo = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[10]));
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[11]));
  var _reactNativeSplashScreen = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[12]));
  var _Theme = _$$_REQUIRE(_dependencyMap[13]);
  var _Header = _$$_REQUIRE(_dependencyMap[14]);
  var _Card = _$$_REQUIRE(_dependencyMap[15]);
  var _converter = _$$_REQUIRE(_dependencyMap[16]);
  var _Service = _$$_REQUIRE(_dependencyMap[17]);
  var _Store = _$$_REQUIRE(_dependencyMap[18]);
  var _Helper = _$$_REQUIRE(_dependencyMap[19]);
  var _reactRedux = _$$_REQUIRE(_dependencyMap[20]);
  var _investmentSummary = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[21]));
  var _api = _$$_REQUIRE(_dependencyMap[22]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[23]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  var Home = function Home() {
    var _Store$getState$Reduc;
    var bannerRef = (0, _react.useRef)();
    var navigation = (0, _native.useNavigation)();
    var USER_TOKEN = (0, _reactRedux.useSelector)(function (state) {
      return state.Reducer.USER_TOKEN;
    });
    var SIGNUP_PROGRESS_DATA = (_Store$getState$Reduc = _Store.Store.getState().Reducer) == null ? undefined : _Store$getState$Reduc.SIGNUP_PROGRESS;
    var PROGRESS_DATA = _Store.Store.getState().Reducer.SIGNUP_PROGRESS;
    var _useState = (0, _react.useState)(true),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      screenLoading = _useState2[0],
      setScreenLoading = _useState2[1];
    var _useState3 = (0, _react.useState)({}),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      homeData = _useState4[0],
      setHomeData = _useState4[1];
    var _useState5 = (0, _react.useState)([]),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      goalsList = _useState6[0],
      setGoalsList = _useState6[1];
    var _useState7 = (0, _react.useState)(null),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      investmentData = _useState8[0],
      setInvestmentData = _useState8[1];
    var _useState9 = (0, _react.useState)([]),
      _useState0 = (0, _slicedToArray2.default)(_useState9, 2),
      mfData = _useState0[0],
      setMfData = _useState0[1];
    var _useState1 = (0, _react.useState)([]),
      _useState10 = (0, _slicedToArray2.default)(_useState1, 2),
      amcList = _useState10[0],
      setAmcList = _useState10[1];
    var _useState11 = (0, _react.useState)([]),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      basketsList = _useState12[0],
      setBasketsList = _useState12[1];
    var _useState13 = (0, _react.useState)([]),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      bannersData = _useState14[0],
      setBannersData = _useState14[1];
    var _useState15 = (0, _react.useState)(0),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      bannerIndex = _useState16[0],
      setBannerIndex = _useState16[1];
    var _useState17 = (0, _react.useState)(0),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 2),
      notificationCount = _useState18[0],
      setNotificationCount = _useState18[1];
    var _useState19 = (0, _react.useState)({}),
      _useState20 = (0, _slicedToArray2.default)(_useState19, 2),
      kyc = _useState20[0],
      setKyc = _useState20[1];
    (0, _react.useEffect)(function () {
      _reactNativeSplashScreen.default.hide();
      var unsubscribe = _netinfo.default.addEventListener(function (state) {
        if (!state.isConnected) {
          navigation.push('noInternet');
        }
      });
      return unsubscribe;
    }, []);
    (0, _react.useEffect)(function () {
      var unSubscribe = navigation.addListener('focus', function () {
        if (USER_TOKEN != null) {
          _getHomeData();
          (0, _Helper._getProfile)();
          _notificationCount();
          if (_reactNative.Platform.OS == 'android') {
            _checkPermission();
          }
        }
      });
      return unSubscribe;
    }, [navigation, USER_TOKEN]);
    (0, _react.useEffect)(function () {
      if (USER_TOKEN == null) {
        _getHomeData();
      }
    }, [USER_TOKEN]);
    var _checkPermission = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        var permission_check = yield (0, _reactNativePermissions.check)(_reactNativePermissions.PERMISSIONS.ANDROID.POST_NOTIFICATIONS);
        if (permission_check == 'granted' || permission_check == 'unavailable') {
          _savePlayerId();
        } else if (permission_check == 'denied' || permission_check == 'blocked' || permission_check == 'limited') {
          return _requestPermission();
        }
      });
      return function _checkPermission() {
        return _ref.apply(this, arguments);
      };
    }();
    var _requestPermission = function () {
      var _ref2 = (0, _asyncToGenerator2.default)(function* () {
        var permission_request = yield request(_reactNativePermissions.PERMISSIONS.ANDROID.POST_NOTIFICATIONS);
        if (permission_request == 'granted' || permission_request == 'unavailable') {
          _savePlayerId();
        }
      });
      return function _requestPermission() {
        return _ref2.apply(this, arguments);
      };
    }();
    var _handleGoalPress = function () {
      var _ref3 = (0, _asyncToGenerator2.default)(function* (id, screen) {
        var user_status = yield (0, _Helper._getProfile)();
        if (user_status.status == true) {
          navigation.navigate(screen, {
            goal_id: id
          });
        } else {
          navigation.navigate('signIn');
        }
      });
      return function _handleGoalPress(_x, _x2) {
        return _ref3.apply(this, arguments);
      };
    }();
    var _handleBasketPress = function () {
      var _ref4 = (0, _asyncToGenerator2.default)(function* (id) {
        var user_status = yield (0, _Helper._getProfile)();
        if (user_status.status == true) {
          navigation.navigate('basket-detail', {
            id: id
          });
        } else {
          navigation.navigate('signIn');
        }
      });
      return function _handleBasketPress(_x3) {
        return _ref4.apply(this, arguments);
      };
    }();
    var _notificationCount = function () {
      var _ref5 = (0, _asyncToGenerator2.default)(function* () {
        yield (0, _api._getNotificationCount)();
      });
      return function _notificationCount() {
        return _ref5.apply(this, arguments);
      };
    }();
    var _handleViewMore = function _handleViewMore(screen) {
      navigation.navigate(screen);
    };
    var _navigateToExplore = function _navigateToExplore(value, type) {
      var filter_data = {
        category_code: type == 1 ? [value] : [null],
        amc_code: type == 2 ? [value] : [null]
      };
      _Store.Store.dispatch({
        type: 'EXPLORE_FUNDS_FILTER',
        payload: filter_data
      });
      navigation.navigate('explore-stack', {
        screen: 'explore-fund'
      });
    };
    var _handleBannerPress = function () {
      var _ref6 = (0, _asyncToGenerator2.default)(function* (url) {
        if (url != null && url.length != 0) {
          navigation.navigate('webview', {
            url: url,
            type: 2
          });
        } else {
          _reactNativeToastMessage.default.show({
            type: 'failure',
            text1: 'unable to open'
          });
        }
      });
      return function _handleBannerPress(_x4) {
        return _ref6.apply(this, arguments);
      };
    }();
    var _handleAccountNavigation = function () {
      var _ref7 = (0, _asyncToGenerator2.default)(function* () {
        var user_status = yield (0, _Helper._getProfile)();
        if (user_status.status == true) {
          navigation.navigate('personalDetail');
        } else {
          navigation.navigate('signIn');
        }
      });
      return function _handleAccountNavigation() {
        return _ref7.apply(this, arguments);
      };
    }();
    var _getHomeData = function () {
      var _ref8 = (0, _asyncToGenerator2.default)(function* () {
        var api = 'home/get';
        var is_get = true;
        var params = null;
        try {
          setScreenLoading(true);
          var response = yield (0, _Service.Service)(is_get, api, params);
          if (response.status_code == 200) {
            var _response$data;
            setHomeData(response.data);
            setGoalsList(response.data.goal);
            setBasketsList(((_response$data = response.data) == null ? undefined : _response$data.basket) || []);
            setBannersData(response.data.banner_data);
            setNotificationCount(response.data.notification_count);
            setKyc(response.data.kyc);
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
          }
          setScreenLoading(false);
        } catch (error) {
          setScreenLoading(false);
        }
      });
      return function _getHomeData() {
        return _ref8.apply(this, arguments);
      };
    }();
    var _savePlayerId = function () {
      var _ref9 = (0, _asyncToGenerator2.default)(function* () {
        if (_reactNative.Platform.OS == 'ios') {
          return;
        }
        var device_state = yield _reactNativeOnesignal.default.getDeviceState();
        var is_get = false;
        var api = 'notification/save-id';
        var params = {
          player_id: device_state.userId,
          platform: _reactNative.Platform.OS
        };
        try {
          var response = yield (0, _Service.Service)(is_get, api, params);
        } catch (error) {}
      });
      return function _savePlayerId() {
        return _ref9.apply(this, arguments);
      };
    }();
    var MutualFundCard = function MutualFundCard(_ref0) {
      var item = _ref0.item;
      return (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
        activeOpacity: _Theme.CONSTANTS.activeOpacity,
        style: [_Theme.Styles.flexOne, _Theme.Styles.width160, _Theme.Styles.backgroundColorGreyWhite, _Theme.Styles.borderRadius16, _Theme.Styles.marginBottom8, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorGreyWhite],
        onPress: function onPress() {
          return _navigateToExplore(item.category_code, 1);
        },
        children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.backgroundColorClhartGreen, _Theme.Styles.paddingVertical14],
          children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.Width32, _Theme.Styles.height32, _Theme.Styles.marginBottom4, _Theme.Styles.borderRadius16],
            children: (0, _jsxRuntime.jsx)(_reactNative.Image, {
              source: {
                uri: item.icon
              },
              style: [_Theme.Styles.fullWidth, _Theme.Styles.fullHeight],
              resizeMode: "contain"
            })
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter, _Theme.Styles.spaceBetween],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.fontSize16, _Theme.Styles.lineHeight24, _Theme.Styles.manropeBold, _Theme.Styles.colorBlackTheme],
              children: item.name
            }), (0, _jsxRuntime.jsx)(Icon, {
              name: "chevron-right",
              size: _Theme.CONSTANTS.Width20,
              color: _Theme.COLORS.THEME_BLACK
            })]
          })]
        })
      });
    };
    var AMCCard = function AMCCard(_ref1) {
      var item = _ref1.item,
        index = _ref1.index;
      return (0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
        activeOpacity: _Theme.CONSTANTS.activeOpacity,
        onPress: function onPress() {
          return _navigateToExplore(item.amc_code, 2);
        },
        style: [_Theme.Styles.height84, _Theme.Styles.Width72, _Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius16, _Theme.Styles.center, index == homeData.amc_list.length - 1 ? _Theme.Styles.marginRight16 : _Theme.Styles.marginRight8],
        children: [(0, _jsxRuntime.jsx)(_reactNative.Image, {
          source: {
            uri: item.image
          },
          style: [_Theme.Styles.heightWidth32],
          resizeMode: "contain"
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.marginTop8, _Theme.Styles.alignItemsCenter],
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeRegular, _Theme.Styles.textAlignCenter, _Theme.Styles.fontSize10, _Theme.Styles.lineHeight17, _Theme.Styles.colorBlackTheme],
            children: item.name
          })
        })]
      });
    };
    var KycCards = function KycCards(kyc_props) {
      var data = kyc_props.data;
      if (data.status == 0) {
        return (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
          activeOpacity: _Theme.CONSTANTS.activeOpacity,
          onPress: function onPress() {
            return _handleAccountNavigation();
          },
          children: (0, _jsxRuntime.jsxs)(_reactNative.ImageBackground, {
            source: _$$_REQUIRE(_dependencyMap[24]),
            style: [_Theme.Styles.width328, _Theme.Styles.height144, _Theme.Styles.borderRadius16, _Theme.Styles.paddingHorizontal16],
            resizeMode: "contain",
            children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize24, _Theme.Styles.lineHeight32, _Theme.Styles.colorWhite, _Theme.Styles.paddingTop24],
              children: "Start your wealth creation today"
            }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter, _Theme.Styles.marginTop8],
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.colorPrimary, _Theme.Styles.marginRight10],
                children: "Create your account"
              }), (0, _jsxRuntime.jsx)(Icon, {
                name: 'arrow-left',
                size: _Theme.CONSTANTS.Width14,
                color: _Theme.COLORS.PRIMARY_COLOR,
                style: [_Theme.Styles.transForm180]
              })]
            })]
          })
        });
      } else if (data.status == 1) {
        return (0, _jsxRuntime.jsx)(_Card.KYCResume, {});
      } else if (data.status == 2) {
        return (0, _jsxRuntime.jsx)(_Card.KycFailed, {
          data: kyc,
          errors: data.errors
        });
        return (0, _jsxRuntime.jsx)(_Card.KycVerification, {
          data: kyc
        });
      } else if (data.status == 3) {
        return (0, _jsxRuntime.jsx)(_Card.KycVerification, {
          data: kyc
        });
      } else if (data.status == 4) {
        return (0, _jsxRuntime.jsx)(_Card.KYCSuccess, {
          data: kyc
        });
      } else if (data.status == 5) {}
    };
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaContext.SafeAreaView, {
      style: [_Theme.Styles.flexGrowOne, _Theme.Styles.backgroundColorWhite],
      edges: _Theme.CONSTANTS.edges,
      children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.WHITE
      }), (0, _jsxRuntime.jsx)(_Header.TabHeader, {
        title: '',
        type: 2,
        notificationCount: notificationCount
      }), screenLoading == true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.flexOne, _Theme.Styles.center],
        children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
          size: 'small',
          color: _Theme.COLORS.PRIMARY_COLOR
        })
      }) : (0, _jsxRuntime.jsxs)(_reactNative.ScrollView, {
        style: [_Theme.Styles.flexGrowOne],
        showsVerticalScrollIndicator: false,
        scrollEnabled: true,
        contentContainerStyle: [_Theme.Styles.flexGrowOne],
        bounces: false,
        overScrollMode: 'never',
        children: [bannersData.length != 0 && (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.marginTop16],
          children: [(0, _jsxRuntime.jsx)(_reactNativeReanimatedCarousel.default, {
            loop: bannersData.length > 1,
            autoPlayInterval: 2000,
            width: _Theme.CONSTANTS.Width,
            height: _Theme.CONSTANTS.Width178,
            autoPlay: bannersData.length > 1,
            data: bannersData,
            scrollAnimationDuration: 500,
            onSnapToItem: function onSnapToItem(index) {
              return setBannerIndex(index);
            },
            ref: bannerRef,
            autoFillData: false,
            renderItem: function renderItem(_ref10) {
              var item = _ref10.item,
                index = _ref10.index;
              return (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                activeOpacity: _Theme.CONSTANTS.activeOpacity,
                disabled: item.redirection_url == null,
                onPress: function onPress() {
                  return _handleBannerPress(item.redirection_url);
                },
                style: [_Theme.Styles.flexOne, _Theme.Styles.alignItemsCenter],
                children: (0, _jsxRuntime.jsx)(_reactNative.Image, {
                  source: {
                    uri: item.image_url
                  },
                  style: [_Theme.Styles.width328, _Theme.Styles.height178, _Theme.Styles.borderRadius16]
                })
              });
            }
          }), bannersData.length > 1 && (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.rowCenter, _Theme.Styles.justifyCenter, _Theme.Styles.marginTopMinus20],
            children: bannersData.map(function (_, index) {
              return (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.borderRadius8, _Theme.Styles.marginRight4, index == bannerIndex ? [_Theme.Styles.heightWidth8, _Theme.Styles.backgroundColorWhite] : [_Theme.Styles.heightWidth5, _Theme.Styles.backgroundColorGreyWhite]]
              }, index);
            })
          })]
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.flexGrowOne, _Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingTop24],
          children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
            children: homeData.investment_data != null && kyc.status == 6 && (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.marginBottom8],
              children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.row, _Theme.Styles.spaceBetween],
                children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight26, _Theme.Styles.colorBlackTheme],
                  children: "My investments"
                }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                  activeOpacity: _Theme.CONSTANTS.activeOpacity,
                  onPress: function onPress() {
                    return _handleViewMore('portfolio-stack');
                  },
                  children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                    style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.colorPrimary],
                    children: "View details"
                  })
                })]
              }), (0, _jsxRuntime.jsx)(_investmentSummary.default, {
                data: {
                  'summary': homeData.investment_data
                }
              })]
            })
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.marginBottom24],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight26, _Theme.Styles.colorBlackTheme],
              children: "Explore mutual funds"
            }), (0, _jsxRuntime.jsx)(_reactNative.FlatList, {
              data: homeData.mf_categories,
              style: [_Theme.Styles.paddingTop24],
              bounces: false,
              overScrollMode: 'never',
              showsVerticalScrollIndicator: false,
              keyExtractor: function keyExtractor(item, i) {
                return "key-" + i;
              },
              numColumns: 2,
              renderItem: function renderItem(_ref11) {
                var item = _ref11.item,
                  index = _ref11.index;
                return (0, _jsxRuntime.jsx)(_reactNative.View, {
                  style: [_Theme.Styles.flexOne, index % 2 == 0 ? _Theme.Styles.marginRight8 : null],
                  children: (0, _jsxRuntime.jsx)(MutualFundCard, {
                    item: item
                  })
                });
              }
            })]
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.spaceBetween],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize18, _Theme.Styles.colorBlackTheme],
              children: "Explore baskets"
            }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
              activeOpacity: _Theme.CONSTANTS.activeOpacity,
              onPress: function onPress() {
                return _handleViewMore('life-goals-stack');
              },
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.colorPrimary],
                children: "View more"
              })
            })]
          }), (0, _jsxRuntime.jsx)(_reactNative.FlatList, {
            data: basketsList.slice(0, 2),
            bounces: false,
            overScrollMode: 'never',
            showsVerticalScrollIndicator: false,
            keyExtractor: function keyExtractor(item, i) {
              return "key-" + i;
            },
            numColumns: 2,
            contentContainerStyle: [_Theme.Styles.marginBottom24],
            renderItem: function renderItem(_ref12) {
              var item = _ref12.item,
                index = _ref12.index;
              return (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.flexOne, index % 2 != 0 ? _Theme.Styles.marginLeft8 : null],
                children: (0, _jsxRuntime.jsx)(_Card.BasketCard, {
                  goal: item,
                  onPress: _handleBasketPress
                })
              });
            }
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [kyc.status != 6 && _Theme.Styles.marginBottom24],
            children: (0, _jsxRuntime.jsx)(KycCards, {
              data: kyc
            })
          })]
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.paddingBottom80],
          children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.marginBottom8, _Theme.Styles.paddingHorizontal16],
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight26, _Theme.Styles.colorBlackTheme],
              children: "Explore funds of top AMC's"
            })
          }), (0, _jsxRuntime.jsx)(_reactNative.FlatList, {
            data: homeData.amc_list,
            bounces: false,
            overScrollMode: 'never',
            showsHorizontalScrollIndicator: false,
            keyExtractor: function keyExtractor(item, i) {
              return "key-" + i;
            },
            horizontal: true,
            contentContainerStyle: [_Theme.Styles.paddingLeft16],
            renderItem: AMCCard
          })]
        })]
      })]
    });
  };
  var _default = exports.default = Home;
