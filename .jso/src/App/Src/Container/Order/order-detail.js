  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = OrderDetail;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaView = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _native = _$$_REQUIRE(_dependencyMap[6]);
  var _Header = _$$_REQUIRE(_dependencyMap[7]);
  var _Theme = _$$_REQUIRE(_dependencyMap[8]);
  var _Card = _$$_REQUIRE(_dependencyMap[9]);
  var _converter = _$$_REQUIRE(_dependencyMap[10]);
  var _Chip = _$$_REQUIRE(_dependencyMap[11]);
  var _Service = _$$_REQUIRE(_dependencyMap[12]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[13]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function OrderDetail(props) {
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(props.route.params.order_id),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      orderId = _useState2[0],
      setOrderId = _useState2[1];
    var _useState3 = (0, _react.useState)(true),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      screenLoading = _useState4[0],
      setScreenLoading = _useState4[1];
    var _useState5 = (0, _react.useState)({}),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      orderDetails = _useState6[0],
      setOrderDetails = _useState6[1];
    var _useState7 = (0, _react.useState)([]),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      fundsData = _useState8[0],
      setFundsData = _useState8[1];
    (0, _react.useEffect)(function () {
      _getOrderDetails();
    }, []);
    (0, _react.useEffect)(function () {
      setOrderId(props.route.params.order_id);
    }, [props.route.params.order_id]);
    var _navigateToFund = function _navigateToFund(mf_id) {
      navigation.navigate('fundDetail', {
        can_invest: false,
        mf_id: mf_id
      });
    };
    var _getOrderDetails = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        var is_get = false;
        var api = 'order/detail';
        var params = {
          order_id: orderId
        };
        try {
          var response = yield (0, _Service.Service)(is_get, api, params);
          console.log(api, 'response |', JSON.stringify(response));
          if (response.status_code == 200) {
            setOrderDetails(response.data.summary);
            var is_goal = response.data.summary.is_goal;
            if (is_goal == true) {
              setFundsData(response.data.funds);
            } else {
              setFundsData([response.data.funds]);
            }
          }
          setScreenLoading(false);
        } catch (error) {}
      });
      return function _getOrderDetails() {
        return _ref.apply(this, arguments);
      };
    }();
    var CardItem = function CardItem(props) {
      return (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.flexOne],
        children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
          children: props.label
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.marginTop4, props.isChip == true && _Theme.Styles.row],
          children: props.isChip == true ? (0, _jsxRuntime.jsx)(_Chip.Chip, {
            name: props.value,
            type: 3,
            disabled: true
          }) : (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
            children: props.value
          })
        })]
      });
    };
    var FundStatusCard = function FundStatusCard(_ref2) {
      var data = _ref2.data,
        paymentStatus = _ref2.paymentStatus;
      return (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorGreyishWhite, _Theme.Styles.padding16, _Theme.Styles.borderRadius16, _Theme.Styles.marginBottom16],
        children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
          activeOpacity: _Theme.CONSTANTS.activeOpacity,
          onPress: function onPress() {
            return _navigateToFund(data.mf_id);
          },
          style: [_Theme.Styles.marginBottom16],
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeBold, _Theme.Styles.colorPrimary, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
            children: data.fund_name
          })
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.rowSpaceCenter, _Theme.Styles.marginBottom16],
          children: [(0, _jsxRuntime.jsx)(CardItem, {
            label: 'Amount',
            value: data.amount_text
          }), (0, _jsxRuntime.jsx)(CardItem, {
            label: 'Units',
            value: data.units
          }), (0, _jsxRuntime.jsx)(CardItem, {
            label: 'Transaction ID',
            value: data.transaction_id,
            isChip: true
          })]
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.rowSpaceCenter],
          children: [(0, _jsxRuntime.jsx)(CardItem, {
            label: 'NAV',
            value: data.nav_value_text
          }), (0, _jsxRuntime.jsx)(CardItem, {
            label: 'Allocated Date',
            value: data.nav_date
          }), (0, _jsxRuntime.jsx)(CardItem, {
            label: '',
            value: ''
          })]
        }), paymentStatus === 'Success' && (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.padding16, _Theme.Styles.borderRadius16, _Theme.Styles.backgroundColorZircon, _Theme.Styles.marginTop16],
          children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorSecondary, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
            children: "Transaction Status"
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.alignItemsFlexStart, _Theme.Styles.marginTop8, _Theme.Styles.flexOne],
            children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.marginRight6, _Theme.Styles.alignItemsCenter],
              children: [(0, _jsxRuntime.jsx)(Icon, {
                name: data.payment_received != null ? 'tick' : 'clock',
                size: _Theme.CONSTANTS.Width20,
                color: data.payment_received != null ? _Theme.COLORS.SUCCESS_GREEN : _Theme.COLORS.ALERT_ORANGE,
                style: [_Theme.Styles.activeZindex]
              }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.borderLeftColorSoftPeachGrey, _Theme.Styles.borderLeftWidth2, _Theme.Styles.fullHeight, _Theme.Styles.marginVerticalMinus2, _Theme.Styles.zeroZindex]
              })]
            }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.marginTop2, _Theme.Styles.marginBottom16],
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                children: "Payment recieved"
              }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.marginTop2],
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorSecondary, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight20],
                  children: data.payment_received != null ? data.payment_received : '-'
                })
              })]
            })]
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.alignItemsFlexStart, _Theme.Styles.flexOne],
            children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.marginRight6, _Theme.Styles.alignItemsCenter],
              children: [(0, _jsxRuntime.jsx)(Icon, {
                name: data.payment_received != null ? 'tick' : 'clock',
                size: _Theme.CONSTANTS.Width20,
                color: data.payment_received != null ? _Theme.COLORS.SUCCESS_GREEN : _Theme.COLORS.ALERT_ORANGE,
                style: [_Theme.Styles.activeZindex]
              }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.borderLeftColorSoftPeachGrey, _Theme.Styles.borderLeftWidth2, _Theme.Styles.fullHeight, _Theme.Styles.marginVerticalMinus2, _Theme.Styles.zeroZindex]
              })]
            }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.marginTop2, _Theme.Styles.marginBottom16, _Theme.Styles.paddingRight16],
              children: [(0, _jsxRuntime.jsxs)(_reactNative.Text, {
                style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.flexOne],
                children: ["Order accepted by ", data.amc != null && data.amc]
              }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.marginTop2],
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorSecondary, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight20],
                  children: data.payment_received != null ? data.payment_received : '-'
                })
              })]
            })]
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.alignItemsFlexStart],
            children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginRight6, _Theme.Styles.alignItemsCenter],
              children: (0, _jsxRuntime.jsx)(Icon, {
                name: data.portfolio_updated != null ? 'tick' : 'clock',
                size: _Theme.CONSTANTS.Width20,
                color: data.portfolio_updated != null ? _Theme.COLORS.SUCCESS_GREEN : _Theme.COLORS.ALERT_ORANGE,
                style: [_Theme.Styles.activeZindex]
              })
            }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.marginTop2],
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                children: "Portfolio updated"
              }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.marginTop2],
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorSecondary, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight20],
                  children: data.portfolio_updated != null ? data.portfolio_updated : '-'
                })
              })]
            })]
          })]
        })]
      });
    };
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaView.default, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
      forceInset: _Theme.CONSTANTS.forceInset,
      children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.WHITE
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.paddingHorizontal16],
        children: (0, _jsxRuntime.jsx)(_Header.CustomNavBar, {
          navigationEnabled: true,
          title: 'Order details',
          rightIcon: null
        })
      }), (0, _jsxRuntime.jsx)(_reactNative.ScrollView, {
        style: [_Theme.Styles.flexOne],
        contentContainerStyle: [_Theme.Styles.flexGrowOne],
        showsVerticalScrollIndicator: false,
        scrollEnabled: true,
        bounces: false,
        overScrollMode: 'never',
        children: screenLoading === true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.flexOne, _Theme.Styles.center],
          children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
            size: 'small',
            color: _Theme.COLORS.PRIMARY_COLOR
          })
        }) : (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.flexOne, _Theme.Styles.padding16],
          children: [(0, _jsxRuntime.jsx)(_Card.OrderCard, {
            data: orderDetails,
            type: 1,
            isDetails: true
          }), (0, _jsxRuntime.jsx)(_reactNative.FlatList, {
            data: fundsData,
            keyExtractor: function keyExtractor(item, i) {
              return "key-" + i;
            },
            showsVerticalScrollIndicator: false,
            ListHeaderComponent: function ListHeaderComponent() {
              return (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.paddingVertical8],
                children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight24],
                  children: [fundsData.length > 1 ? 'Funds' : 'Fund', "(", fundsData.length, ")"]
                })
              });
            },
            renderItem: function renderItem(_ref3) {
              var item = _ref3.item,
                index = _ref3.index;
              return (0, _jsxRuntime.jsx)(FundStatusCard, {
                paymentStatus: orderDetails.payment_status,
                data: item
              });
            }
          })]
        })
      })]
    });
  }
