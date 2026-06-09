  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = GoalDetail;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[5]);
  var _native = _$$_REQUIRE(_dependencyMap[6]);
  var _Header = _$$_REQUIRE(_dependencyMap[7]);
  var _Theme = _$$_REQUIRE(_dependencyMap[8]);
  var _converter = _$$_REQUIRE(_dependencyMap[9]);
  var _Service = _$$_REQUIRE(_dependencyMap[10]);
  var _Button = _$$_REQUIRE(_dependencyMap[11]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[12]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  function GoalDetail(props) {
    var _summary$processing_a;
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(true),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      screenLoader = _useState2[0],
      setScreenLoader = _useState2[1];
    var _useState3 = (0, _react.useState)({}),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      data = _useState4[0],
      setData = _useState4[1];
    var _useState5 = (0, _react.useState)({}),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      summary = _useState6[0],
      setSummary = _useState6[1];
    var _useState7 = (0, _react.useState)([]),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      investedFunds = _useState8[0],
      setInvestedFunds = _useState8[1];
    (0, _react.useEffect)(function () {
      _getHoldingDetails();
    }, []);
    var _handleRedeem = function _handleRedeem() {
      navigation.navigate('redeem', {
        id: data.goal_id,
        type: 'Goal'
      });
    };
    var _handleInvestMore = function _handleInvestMore() {
      if (data.type == 'Goal') {
        navigation.navigate('invest-more-goal', {
          id: data.goal_id
        });
      } else {
        var mf_data = {
          id: data.basket_id,
          flow: 'BASKET',
          type: 'REINVEST',
          available_investments: {
            sip_invest: true,
            lumpsum_invest: true
          }
        };
        navigation.navigate('direct-investment', {
          data: mf_data
        });
      }
    };
    function _formatAmount(val) {
      var value = Math.floor(val * 100) / 100;
      value = value.toString().split('.');
      var lastThree = value[0].substring(value[0].length - 3);
      var otherNumbers = value[0].substring(0, value[0].length - 3);
      var decimalValue = '';
      if (Number(val) < 1000000) {
        decimalValue = value[1] != undefined ? Number('0.' + value[1]).toFixed(2).replace(/^0+/, '') : '.00';
      }
      if (otherNumbers != '' && otherNumbers != '-') lastThree = ',' + lastThree;
      var res = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree + decimalValue;
      return res;
    }
    ;
    var _getHoldingDetails = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        var api = 'dashboard/goal';
        var is_get = false;
        var params = {
          goal_id: props.route.params.id
        };
        try {
          setScreenLoader(true);
          var response = yield (0, _Service.Service)(is_get, api, params);
          if (response.status_code == 200) {
            var _data = response.data;
            setData(_data);
            setSummary(_data.summary);
            setInvestedFunds(_data.funds);
          }
          setScreenLoader(false);
        } catch (err) {
          setScreenLoader(false);
        }
      });
      return function _getHoldingDetails() {
        return _ref.apply(this, arguments);
      };
    }();
    var CardItem = function CardItem(card_props) {
      return (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.minWidthFull33, _Theme.Styles.marginBottom16],
        children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorSecondary, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
          children: card_props.label
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.marginTop4, _Theme.Styles.rowCenter],
          children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, card_props.valueStyle && card_props.valueStyle],
            children: card_props.value
          }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.marginLeft10, card_props.secondValueStyle && card_props.secondValueStyle],
            children: card_props.secondValue
          })]
        })]
      });
    };
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaContext.SafeAreaView, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
      edges: _Theme.CONSTANTS.edges,
      children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.WHITE
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.paddingHorizontal16],
        children: (0, _jsxRuntime.jsx)(_Header.CustomNavBar, {
          navigationEnabled: true,
          title: 'Portfolio detail',
          rightIcon: null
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
          contentContainerStyle: [_Theme.Styles.paddingBottom32],
          showsVerticalScrollIndicator: false,
          scrollEnabled: true,
          bounces: false,
          overScrollMode: 'never',
          children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.padding16, _Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius16, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorGreyishWhite, _Theme.Styles.boxShadow],
            children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.marginBottom24],
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight22, _Theme.Styles.flexOne],
                children: data.name
              }), (0, _jsxRuntime.jsx)(_reactNative.Image, {
                source: {
                  uri: data.icon
                },
                style: [_Theme.Styles.heightWidth44],
                resizeMode: "contain"
              })]
            }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.flexWrap],
              children: [(0, _jsxRuntime.jsx)(CardItem, {
                label: 'Curr. amount',
                value: "\u20B9" + _formatAmount(summary.current_amount)
              }), (0, _jsxRuntime.jsx)(CardItem, {
                label: 'Invt. amount',
                value: "\u20B9" + _formatAmount(summary.invested_amount)
              }), (0, _jsxRuntime.jsx)(CardItem, {
                label: 'XIRR',
                value: summary.xirr_text
              }), summary.achieved && (0, _jsxRuntime.jsx)(CardItem, {
                label: 'Achieved',
                value: summary.achieved
              }), summary.monthly_sip != null && (0, _jsxRuntime.jsx)(CardItem, {
                label: 'Monthly SIP',
                value: summary.monthly_sip
              }), (0, _jsxRuntime.jsx)(CardItem, {
                label: 'P&L',
                value: summary.returns_amount_text,
                valueStyle: [_Theme.Styles.manropeBold, summary.returns_amount == 0 ? _Theme.Styles.colorBlackTheme : summary.returns_amount > 0 ? _Theme.Styles.colorSuccessGreen : _Theme.Styles.colorRed]
              }), (0, _jsxRuntime.jsx)(CardItem, {
                label: 'P&L %',
                secondValue: summary.returns_percentage_text,
                secondValueStyle: [_Theme.Styles.manropeBold, summary.returns_percentage == 0 ? _Theme.Styles.colorBlackTheme : summary.returns_percentage > 0 ? _Theme.Styles.colorSuccessGreen : _Theme.Styles.colorRed]
              })]
            })]
          }), ((_summary$processing_a = summary.processing_amount) == null ? undefined : _summary$processing_a.total) != undefined && summary.processing_amount.total > 0 && (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.padding16, _Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius8, _Theme.Styles.marginTop16, _Theme.Styles.borderColorGreyishWhite, _Theme.Styles.borderWidth1, _Theme.Styles.boxShadow],
            children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.paddingBottom8],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize16, _Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.lineHeight20],
                children: "Processing amount"
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight24, _Theme.Styles.colorGreen],
              children: summary.processing_amount.total_text
            }), summary.processing_amount.purchase_amount > 0 && (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.marginTop8],
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.colorSecondaryGrey],
                children: "Purchase amount"
              }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeSemiBold, _Theme.Styles.lineHeight24, _Theme.Styles.colorBlackTheme],
                children: summary.processing_amount.purchase_amount_text
              })]
            }), summary.processing_amount.withdraw_amount > 0 && (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.marginTop8],
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.colorSecondaryGrey],
                children: "Withdraw amount"
              }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeSemiBold, _Theme.Styles.lineHeight24, _Theme.Styles.colorBlackTheme],
                children: summary.processing_amount.withdraw_amount_text
              })]
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.padding8, _Theme.Styles.backgroundColorGreyWhite, _Theme.Styles.borderRadius8, _Theme.Styles.marginTop16],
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
                    style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeBold, _Theme.Styles.lineHeight20, _Theme.Styles.colorSecondaryGrey],
                    children: "Wait for T+5 days to get reflected in your account."
                  })
                })]
              })
            })]
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.marginTop24, _Theme.Styles.marginBottom16],
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight24, _Theme.Styles.colorBlackTheme],
              children: "Investment fund detail"
            })
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.padding16, _Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius16, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorGreyishWhite, _Theme.Styles.boxShadow],
            children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.rowSpaceCenter, _Theme.Styles.marginBottom8],
              children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.width120],
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.colorBlackTheme],
                  children: "Fund name"
                })
              }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.flexTwo, _Theme.Styles.rowCenter],
                children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                  style: [_Theme.Styles.flexOne, _Theme.Styles.center, _Theme.Styles.paddingLeft6],
                  children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                    style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.colorBlackTheme, _Theme.Styles.marginRight16],
                    children: "Allocation"
                  })
                }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                  style: [_Theme.Styles.flexOne, _Theme.Styles.center],
                  children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                    style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.colorBlackTheme],
                    children: "Amount"
                  })
                })]
              })]
            }), (0, _jsxRuntime.jsx)(_reactNative.FlatList, {
              data: investedFunds,
              keyExtractor: function keyExtractor(item, i) {
                return "key-" + i;
              },
              bounces: false,
              overScrollMode: 'never',
              showsVerticalScrollIndicator: false,
              renderItem: function renderItem(_ref2) {
                var item = _ref2.item,
                  index = _ref2.index;
                return (0, _jsxRuntime.jsxs)(_reactNative.View, {
                  style: [_Theme.Styles.rowSpaceCenter, index != investedFunds.length - 1 && _Theme.Styles.marginBottom16],
                  children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                    style: [_Theme.Styles.width120],
                    children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                      style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight20, _Theme.Styles.colorBlackTheme],
                      children: item.scheme_name
                    })
                  }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
                    style: [_Theme.Styles.flexTwo, _Theme.Styles.rowCenter],
                    children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                      style: [_Theme.Styles.flexOne, _Theme.Styles.center, _Theme.Styles.paddingLeft6],
                      children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                        style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight20, _Theme.Styles.colorBlackTheme, _Theme.Styles.marginRight16],
                        children: [item.allocation, "%"]
                      })
                    }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                      style: [_Theme.Styles.flexOne, _Theme.Styles.center],
                      children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                        style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight20, _Theme.Styles.colorBlackTheme],
                        children: ["\u20B9", (0, _converter._formatToRupees)(item.invested_amount)]
                      })
                    })]
                  })]
                });
              }
            })]
          })]
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.backgroundColorWhite, _Theme.Styles.paddingTop16, _Theme.Styles.bottom24],
          children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.flexTwo, _Theme.Styles.marginRight16],
            children: (0, _jsxRuntime.jsx)(_Button.LineButton, {
              label: 'Redeem now',
              color: _Theme.COLORS.PRIMARY_COLOR,
              disabled: summary.current_amount <= 0,
              btnTextStyle: [_Theme.Styles.manropeBold, summary.current_amount <= 0 && _Theme.Styles.opacity50],
              onPress: _handleRedeem
            })
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.flexTwo],
            children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
              type: 2,
              label: "Invest more",
              loading: false,
              onPress: _handleInvestMore
            })
          })]
        })]
      })]
    });
  }
