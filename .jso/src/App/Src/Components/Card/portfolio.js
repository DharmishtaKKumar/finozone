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
  var _Chip = _$$_REQUIRE(_dependencyMap[6]);
  var _converter = _$$_REQUIRE(_dependencyMap[7]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[8]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  var _default = exports.default = (0, _react.memo)(PortfolioCard);
  function PortfolioCard(props) {
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(props.data),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      data = _useState2[0],
      setData = _useState2[1];
    (0, _react.useEffect)(function () {
      setData(props.data);
    }, [props.data]);
    var _handleInvest = function _handleInvest() {
      if (data.type == 'Goal') {
        navigation.navigate('invest-more-goal', {
          id: data.goal_id
        });
      } else {
        var mf_data = {
          id: data.type == 'Basket' ? data.basket_id : data.mf_id,
          flow: data.type == 'Basket' ? 'BASKET' : 'FUND',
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
    var _handleRedeem = function _handleRedeem() {
      navigation.navigate('redeem', {
        id: data.type == 'Fund' ? data.mf_id : data.goal_id,
        type: data.type == 'Fund' ? 'Fund' : 'Goal'
      });
    };
    var _handleDetail = function _handleDetail() {
      if (data.type == 'Goal' && data.current_amount != 0 || data.type == 'Basket' && data.current_amount != 0) {
        navigation.navigate('goalDetail', {
          id: data.goal_id
        });
      } else if (data.type == 'Fund' && data.current_amount != 0) {
        navigation.navigate('fundInvestmentDetail', {
          id: data.mf_id
        });
      }
    };
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius16, _Theme.Styles.padding16, _Theme.Styles.marginBottom16, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorGreyishWhite, _Theme.Styles.boxShadow],
      children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
        style: [_Theme.Styles.marginBottom16],
        activeOpacity: _Theme.CONSTANTS.activeOpacity,
        onPress: function onPress() {
          return _handleDetail();
        },
        children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.row, _Theme.Styles.width296],
          children: [(0, _jsxRuntime.jsx)(_reactNative.Image, {
            source: {
              uri: data.icon
            },
            style: [_Theme.Styles.heightWidth44, _Theme.Styles.marginRight8],
            resizeMode: "contain"
          }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24, _Theme.Styles.flexOne],
            children: data.name
          }), data.current_amount != 0 && (0, _jsxRuntime.jsx)(Icon, {
            name: 'chevron-right',
            size: _Theme.CONSTANTS.Width24,
            color: _Theme.COLORS.THEME_BLACK
          })]
        })
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.row, _Theme.Styles.marginBottom16],
        children: (0, _jsxRuntime.jsx)(_Chip.Chip, {
          name: data.type,
          type: 2,
          disabled: true
        })
      }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.rowCenter, _Theme.Styles.marginBottom16],
        children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.flexTwo],
          children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorSecondaryGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
            children: "Curr. amount"
          }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
            children: "\u20B9" + (0, _converter._amountFormat)(data.current_amount)
          })]
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.flexTwo],
          children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorSecondaryGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
            children: "Invt. amount"
          }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
            children: "\u20B9" + (0, _converter._amountFormat)(data.invested_amount)
          })]
        })]
      }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.rowCenter, _Theme.Styles.marginBottom16],
        children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.flexTwo],
          children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeRegular, _Theme.Styles.lineHeight20, _Theme.Styles.colorSecondaryGrey],
            children: "P&L"
          }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, [data.returns_amount == 0 ? _Theme.Styles.colorBlackTheme : data.returns_amount >= 0 ? _Theme.Styles.colorSuccessGreen : _Theme.Styles.colorRed]],
            children: data.returns_amount_text
          })]
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.flexTwo],
          children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorSecondaryGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
            children: "P&L %"
          }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight20, [data.returns_percentage == 0 ? _Theme.Styles.colorBlackTheme : data.returns_percentage >= 0 ? _Theme.Styles.colorSuccessGreen : _Theme.Styles.colorRed]],
            children: data.returns_percentage_text
          })]
        })]
      }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.rowCenter],
        children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
          style: [_Theme.Styles.flexTwo, _Theme.Styles.borderColorButton, _Theme.Styles.borderWidth1, _Theme.Styles.borderRadius10, _Theme.Styles.marginRight16, _Theme.Styles.paddingVertical8, data.current_amount <= 0 && _Theme.Styles.opacity50],
          activeOpacity: _Theme.CONSTANTS.activeOpacity,
          onPress: function onPress() {
            return _handleRedeem();
          },
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeBold, _Theme.Styles.colorButton, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24, _Theme.Styles.textAlignCenter],
            children: "Redeem"
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
          style: [_Theme.Styles.flexTwo, _Theme.Styles.borderRadius10, _Theme.Styles.paddingVertical8, _Theme.Styles.backgroundColorPrimary],
          activeOpacity: _Theme.CONSTANTS.activeOpacity,
          onPress: function onPress() {
            return _handleInvest();
          },
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeBold, _Theme.Styles.colorWhite, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24, _Theme.Styles.textAlignCenter],
            children: "Invest more"
          })
        })]
      })]
    });
  }
