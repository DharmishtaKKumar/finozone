  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _converter = _$$_REQUIRE(_dependencyMap[5]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[6]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  var _default = exports.default = (0, _react.memo)(GoalReturnsChart);
  function GoalReturnsChart(props) {
    var _useState = (0, _react.useState)(props.data),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      data = _useState2[0],
      setData = _useState2[1];
    var _useState3 = (0, _react.useState)({}),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      graphHeights = _useState4[0],
      setGraphHeights = _useState4[1];
    var _useState5 = (0, _react.useState)(true),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      loading = _useState6[0],
      setLoading = _useState6[1];
    var _useState7 = (0, _react.useState)('Conservative'),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      investmentStyle = _useState8[0],
      setInvestmentStyle = _useState8[1];
    (0, _react.useEffect)(function () {
      setData(props.data);
      setLoading(true);
      var max_retruns = Math.max.apply(Math, [props.data.finvesto, props.data.fd]);
      setGraphHeights({
        fd: _getGraphHeight(props.data.fd, max_retruns),
        finvesto: _getGraphHeight(props.data.finvesto, max_retruns)
      });
      var is_id = props.data.investment_style_id;
      if (is_id == 1) {
        setInvestmentStyle('Conservative');
      } else if (is_id == 2) {
        setInvestmentStyle('Balanced');
      } else {
        setInvestmentStyle('Aggressive');
      }
      setLoading(false);
    }, [props.data]);
    function _getGraphHeight(item_returns, max_returns) {
      var canvas_height = _Theme.CONSTANTS.Width75;
      var calculated_height = canvas_height * item_returns / max_returns;
      if (calculated_height > canvas_height) {
        return calculated_height = canvas_height;
      }
      return calculated_height;
    }
    return (0, _jsxRuntime.jsx)(_react.Fragment, {
      children: loading == false && (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.padding16, _Theme.Styles.borderRadius16, _Theme.Styles.marginBottom24, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorGreyishWhite, _Theme.Styles.boxShadow],
        children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24],
          children: "Your investment value at the end of tenure"
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.marginTop8],
          children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
            style: [_Theme.Styles.manropeBold, _Theme.Styles.colorGreen, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight28],
            children: ["\u20B9", (0, _converter._formatToRupees)(data.finvesto)]
          })
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.rowCenter, _Theme.Styles.marginTop4],
          children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
            children: "Approx. return"
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.paddingVertical2, _Theme.Styles.paddingHorizontal8, _Theme.Styles.borderRadius25, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorSuccessGreen, _Theme.Styles.marginLeft4],
            children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
              style: [_Theme.Styles.manropeBold, _Theme.Styles.colorSuccessGreen, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight18],
              children: [data.finvesto_returns_p, "%"]
            })
          })]
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.marginHorizontal20, _Theme.Styles.marginVertical16, _Theme.Styles.borderLeftBottomWidth1, _Theme.Styles.height173, _Theme.Styles.borderColorPaleGrey, _Theme.Styles.alignItemsFlexEnd, _Theme.Styles.row, _Theme.Styles.spaceAround],
          children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
            children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.paddingVertical2, _Theme.Styles.paddingHorizontal8, _Theme.Styles.borderRadius8, _Theme.Styles.backgroundColorGreyGradient],
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                children: "FD"
              }), (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                children: ["\u20B9 ", (data == null ? undefined : data.fd) < 1000000000 ? (0, _converter._formatToRupees)(data == null ? undefined : data.fd) : (0, _converter._amountInWords)(data == null ? undefined : data.fd)]
              })]
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginTop4, _Theme.Styles.borderTopLeftRadius8, _Theme.Styles.borderTopRightRadius8, _Theme.Styles.Width48, _Theme.Styles.alignSelfCenter, {
                backgroundColor: _Theme.COLORS.DARKISH_GREY,
                height: data.corpus > 0 ? graphHeights.fd + "%" : '10%'
              }]
            })]
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.paddingVertical2, _Theme.Styles.paddingHorizontal8, _Theme.Styles.borderRadius8, _Theme.Styles.backgroundColorGradientGreen],
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorGreen, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                children: investmentStyle
              }), (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorGreen, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                children: ["\u20B9 ", (data == null ? undefined : data.finvesto) < 1000000000 ? (0, _converter._formatToRupees)(data == null ? undefined : data.finvesto) : (0, _converter._amountInWords)(data == null ? undefined : data.finvesto)]
              })]
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginTop4, _Theme.Styles.borderTopLeftRadius8, _Theme.Styles.borderTopRightRadius8, _Theme.Styles.Width48, _Theme.Styles.alignSelfCenter, {
                backgroundColor: _Theme.COLORS.GREEN,
                height: data.corpus > 0 ? graphHeights.finvesto + "%" : '10%'
              }]
            })]
          })]
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.padding8, _Theme.Styles.row, _Theme.Styles.borderRadius8, _Theme.Styles.backgroundColorGreyWhite],
          children: [(0, _jsxRuntime.jsx)(Icon, {
            name: "info",
            size: _Theme.CONSTANTS.Width24,
            color: _Theme.COLORS.THEME_BLACK,
            style: [_Theme.Styles.marginRight8]
          }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorSecondaryGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.flexOne],
            children: "The returns calculation is based on historical performance of the fund."
          })]
        })]
      })
    });
  }
