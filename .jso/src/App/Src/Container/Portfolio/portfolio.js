  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Portfolio;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaView = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _native = _$$_REQUIRE(_dependencyMap[6]);
  var _reactRedux = _$$_REQUIRE(_dependencyMap[7]);
  var _Theme = _$$_REQUIRE(_dependencyMap[8]);
  var _Header = _$$_REQUIRE(_dependencyMap[9]);
  var _Card = _$$_REQUIRE(_dependencyMap[10]);
  var _Modal = _$$_REQUIRE(_dependencyMap[11]);
  var _Service = _$$_REQUIRE(_dependencyMap[12]);
  var _ListEmptyComponent2 = _$$_REQUIRE(_dependencyMap[13]);
  var _investmentSummary = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[14]));
  var _converter = _$$_REQUIRE(_dependencyMap[15]);
  var _Store = _$$_REQUIRE(_dependencyMap[16]);
  var _Helper = _$$_REQUIRE(_dependencyMap[17]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[18]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  CATEGORIES = [{
    id: null,
    name: 'All'
  }, {
    id: 1,
    name: 'Goal Level'
  }, {
    id: 2,
    name: 'Fund Level'
  }];
  function Portfolio() {
    var _portfolio$summary;
    var navigation = (0, _native.useNavigation)();
    var initialRender = (0, _react.useRef)(true);
    var _useState = (0, _react.useState)(true),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      screenLoader = _useState2[0],
      setScreenLoader = _useState2[1];
    var _useState3 = (0, _react.useState)(true),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      holdingsLoader = _useState4[0],
      setHoldingsLoader = _useState4[1];
    var _useState5 = (0, _react.useState)(''),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      signupProgress = _useState6[0],
      setSignupProgress = _useState6[1];
    var _useState7 = (0, _react.useState)(false),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      filterModalVisible = _useState8[0],
      setFilterModalVisible = _useState8[1];
    var _useState9 = (0, _react.useState)({}),
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      portfolio = _useState10[0],
      setPortfolio = _useState10[1];
    var _useState11 = (0, _react.useState)([]),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      assetsAllocationData = _useState12[0],
      setAssetsAllocationData = _useState12[1];
    var _useState13 = (0, _react.useState)([]),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      holdingsData = _useState14[0],
      setHoldingData = _useState14[1];
    var _useState15 = (0, _react.useState)(null),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      holdingsTypeId = _useState16[0],
      setHoldingsTypeId = _useState16[1];
    var USER_TOKEN = (0, _reactRedux.useSelector)(function (state) {
      return state.Reducer.USER_TOKEN;
    });
    (0, _react.useEffect)(function () {
      var unSubscribe = navigation.addListener('focus', (0, _asyncToGenerator2.default)(function* () {
        setScreenLoader(true);
        var user_status = yield (0, _Helper._getProfile)();
        if (user_status.status == true) {
          _getDashboard();
        } else {
          setScreenLoader(false);
        }
        var progress = _Store.Store.getState().Reducer.USER_DATA;
        setSignupProgress(progress.signup_progress_status);
      }));
      return unSubscribe;
    }, [navigation]);
    (0, _react.useEffect)(function () {
      if (initialRender.current == false) {
        _getDashboardHoldings();
      }
    }, [holdingsTypeId, screenLoader]);
    (0, _react.useEffect)(function () {
      if (USER_TOKEN == null) {
        setSignupProgress('');
      }
    }, [USER_TOKEN]);
    var _closeModal = function _closeModal(status, id) {
      setFilterModalVisible(status);
    };
    var _handleFilterVisible = function _handleFilterVisible(status) {
      setFilterModalVisible(status);
    };
    var _handleChangeFilter = function () {
      var _ref2 = (0, _asyncToGenerator2.default)(function* (id) {
        console.log('id :::', id);
        setHoldingsTypeId(id);
      });
      return function _handleChangeFilter(_x) {
        return _ref2.apply(this, arguments);
      };
    }();
    var _handleSignIn = function _handleSignIn() {
      navigation.navigate('signIn');
    };
    var _handleInvestment = function _handleInvestment() {
      navigation.navigate('life-goals-stack');
    };
    function _handleProcessAmt() {
      navigation.navigate('orders');
    }
    function _getDashboard() {
      return _getDashboard2.apply(this, arguments);
    }
    function _getDashboard2() {
      _getDashboard2 = (0, _asyncToGenerator2.default)(function* () {
        var get = true;
        var api = 'dashboard/get';
        var params = null;
        try {
          setScreenLoader(true);
          var response = yield (0, _Service.Service)(get, api, params);
          if (response.status_code == 200) {
            setPortfolio(response.data);
            var asset_allocation = response.data.asset_allocation;
            setAssetsAllocationData(asset_allocation);
            initialRender.current = false;
          } else if (response.status_code == 400) {
            setPortfolio({});
          }
          setScreenLoader(false);
        } catch (err) {}
      });
      return _getDashboard2.apply(this, arguments);
    }
    ;
    function _getDashboardHoldings() {
      return _getDashboardHoldings2.apply(this, arguments);
    }
    function _getDashboardHoldings2() {
      _getDashboardHoldings2 = (0, _asyncToGenerator2.default)(function* () {
        var get = false;
        var api = 'dashboard/holdings';
        var params = {
          is_goal: holdingsTypeId == null ? null : holdingsTypeId == 1 ? true : false
        };
        try {
          setHoldingsLoader(true);
          var response = yield (0, _Service.Service)(get, api, params);
          console.log(api, 'response |', JSON.stringify(response), params);
          if (response.status_code == 200) {
            setHoldingData(response.data);
          } else if (response.status_code == 400) {
            setHoldingData([]);
          }
          setHoldingsLoader(false);
        } catch (err) {
          setHoldingsLoader(false);
        }
      });
      return _getDashboardHoldings2.apply(this, arguments);
    }
    ;
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaView.default, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
      forceInset: _Theme.CONSTANTS.forceInset,
      children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.WHITE
      }), signupProgress == 'INVESTED' || true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.padding16],
        children: (0, _jsxRuntime.jsx)(_Header.TabHeader, {
          title: 'Portfolio',
          type: 1
        })
      }) : null, screenLoader == true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.flexOne, _Theme.Styles.center],
        children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
          size: 'small',
          color: _Theme.COLORS.PRIMARY_COLOR
        })
      }) : (0, _jsxRuntime.jsx)(_reactNative.ScrollView, {
        style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite, _Theme.Styles.paddingHorizontal16],
        showsVerticalScrollIndicator: false,
        scrollEnabled: true,
        bounces: false,
        overScrollMode: 'never',
        children: USER_TOKEN != null ? signupProgress != 'INVESTED' && false ? (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.paddingTop182],
          children: (0, _jsxRuntime.jsx)(_ListEmptyComponent2.ListEmptyComponent, {
            type: 1,
            image: _$$_REQUIRE(_dependencyMap[19]),
            text: "Investment not yet done",
            description: "There is nothing to show right now ",
            label: "Start investing",
            onPress: function onPress() {
              return _handleInvestment();
            }
          })
        }) : (0, _jsxRuntime.jsxs)(_reactNative.View, {
          children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight24, _Theme.Styles.colorBlackTheme],
            children: "Summary"
          }), (0, _jsxRuntime.jsx)(_investmentSummary.default, {
            data: portfolio
          }), (portfolio == null ? undefined : (_portfolio$summary = portfolio.summary) == null ? undefined : _portfolio$summary.processing_amount.total) > 0 && (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius8, assetsAllocationData.length != 0 && _Theme.Styles.marginBottom16, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorGreyishWhite, _Theme.Styles.boxShadow],
            children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.paddingTop16, _Theme.Styles.paddingBottom8],
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize16, _Theme.Styles.manropeSemiBold, _Theme.Styles.colorRaisinBlack, _Theme.Styles.lineHeight20],
                children: "Processing amount"
              }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                activeOpacity: _Theme.CONSTANTS.activeOpacity,
                onPress: _handleProcessAmt,
                children: (0, _jsxRuntime.jsx)(Icon, {
                  name: 'chevron-right',
                  size: _Theme.CONSTANTS.Width24,
                  color: _Theme.COLORS.THEME_BLACK
                })
              })]
            }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight24, _Theme.Styles.colorGreen],
              children: portfolio.summary.processing_amount.total_text
            }), portfolio.summary.processing_amount.purchase_amount > 0 && (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.marginTop8],
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.colorSecondaryGrey],
                children: "Purchase amount"
              }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeSemiBold, _Theme.Styles.lineHeight24, _Theme.Styles.colorRaisinBlack],
                children: portfolio.summary.processing_amount.purchase_amount_text
              })]
            }), portfolio.summary.processing_amount.withdraw_amount > 0 && (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.marginTop8],
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.colorSecondaryGrey],
                children: "Withdraw amount"
              }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeSemiBold, _Theme.Styles.lineHeight24, _Theme.Styles.colorRaisinBlack],
                children: portfolio.summary.processing_amount.withdraw_amount_text
              })]
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.padding8, _Theme.Styles.backgroundColorGreyWhite, _Theme.Styles.borderRadius8, _Theme.Styles.marginVertical16],
              children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.row],
                children: [(0, _jsxRuntime.jsx)(Icon, {
                  name: 'info',
                  size: _Theme.CONSTANTS.Width19,
                  color: _Theme.COLORS.THEME_BLACK,
                  style: [_Theme.Styles.paddingHorizontal8]
                }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                  style: [_Theme.Styles.Width245],
                  children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                    style: [_Theme.Styles.fontSize12, _Theme.Styles.manropeMedium, _Theme.Styles.lineHeight18, _Theme.Styles.colorSecondaryGrey],
                    children: "Wait for T+5 days to get reflected in your account."
                  })
                })]
              })
            })]
          }), assetsAllocationData.length != 0 && (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.padding16, _Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius16, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorGreyishWhite, _Theme.Styles.boxShadow],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight20, _Theme.Styles.colorBlackTheme],
              children: "Scheme distribution"
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.height40, _Theme.Styles.row, _Theme.Styles.marginVertical16],
              children: assetsAllocationData.map(function (item, index) {
                return (0, _jsxRuntime.jsx)(_reactNative.View, {
                  style: [index == 0 && [_Theme.Styles.borderTopLeftRadius8, _Theme.Styles.borderBottomLeftRadius8], index == assetsAllocationData.length - 1 && [_Theme.Styles.borderTopRightRadius8, _Theme.Styles.borderBottomRightRadius8], _Theme.Styles.height40, {
                    backgroundColor: item.color,
                    width: (_Theme.CONSTANTS.Width - _Theme.CONSTANTS.Width64) * item.percentage / 100
                  }]
                }, index);
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.rowCenter, _Theme.Styles.alignContentCenter, _Theme.Styles.alignItemsCenter, _Theme.Styles.flexWrap],
              children: assetsAllocationData.map(function (item, index) {
                return (0, _jsxRuntime.jsxs)(_reactNative.View, {
                  style: [_Theme.Styles.rowCenter, _Theme.Styles.marginBottom8, _Theme.Styles.paddingRight16],
                  children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                    style: [_Theme.Styles.heightWidth12, _Theme.Styles.textAlignCenter, _Theme.Styles.alignItemsCenter, _Theme.Styles.borderRadius8, _Theme.Styles.marginRight8, {
                      backgroundColor: item.color
                    }]
                  }), (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                    style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.colorSecondaryGrey],
                    children: [item.asset_class, "  ", (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                      style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                      children: [Math.round(item.percentage * 100) / 100, "%"]
                    })]
                  })]
                }, index);
              })
            })]
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.rowSpaceCenter, _Theme.Styles.marginTop24, _Theme.Styles.marginBottom16],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight24, _Theme.Styles.colorBlackTheme],
              children: "My Holdings"
            }), (0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
              activeOpacity: _Theme.CONSTANTS.activeOpacity,
              style: [_Theme.Styles.rowCenter],
              disabled: holdingsLoader,
              onPress: function onPress() {
                return _handleFilterVisible(true);
              },
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight20, _Theme.Styles.colorPrimary],
                children: holdingsTypeId == null ? 'All' : holdingsTypeId == 1 ? 'Goal' : 'Fund'
              }), (0, _jsxRuntime.jsx)(Icon, {
                name: 'chevron-right',
                size: _Theme.CONSTANTS.Width14,
                color: _Theme.COLORS.PRIMARY_COLOR,
                style: [_Theme.Styles.transForm90, _Theme.Styles.marginLeft4]
              })]
            })]
          }), holdingsLoader == true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.height100, _Theme.Styles.center],
            children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
              size: 'small',
              color: _Theme.COLORS.PRIMARY_COLOR
            })
          }) : (0, _jsxRuntime.jsx)(_reactNative.FlatList, {
            data: holdingsData,
            bounces: false,
            overScrollMode: 'never',
            showsVerticalScrollIndicator: false,
            keyExtractor: function keyExtractor(item, i) {
              return "key-" + i;
            },
            renderItem: function renderItem(_ref3) {
              var item = _ref3.item,
                index = _ref3.index;
              return (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.flexOne],
                children: (0, _jsxRuntime.jsx)(_Card.PortfolioCard, {
                  data: item
                })
              });
            },
            ListEmptyComponent: function ListEmptyComponent() {
              return (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.marginVertical16, _Theme.Styles.center],
                children: (0, _jsxRuntime.jsx)(_ListEmptyComponent2.ListEmptyComponent, {
                  image: _$$_REQUIRE(_dependencyMap[19]),
                  text: "No data found",
                  description: "There is nothing to show right now "
                })
              });
            }
          })]
        }) : (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.paddingTop182],
          children: (0, _jsxRuntime.jsx)(_ListEmptyComponent2.ListEmptyComponent, {
            type: 1,
            image: _$$_REQUIRE(_dependencyMap[19]),
            text: "No result found",
            description: "There is nothing to show right now ",
            label: "SignIn",
            onPress: function onPress() {
              return _handleSignIn();
            }
          })
        })
      }), filterModalVisible == true && (0, _jsxRuntime.jsx)(_Modal.HoldingsFilterModal, {
        show: filterModalVisible,
        onClose: _closeModal,
        categories: CATEGORIES,
        selectedId: holdingsTypeId,
        onChangeFilter: _handleChangeFilter
      })]
    });
  }
