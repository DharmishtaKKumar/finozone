  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = InvestmentSummaryCard;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _converter = _$$_REQUIRE(_dependencyMap[5]);
  var _reactNativeLinearGradient = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[6]));
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[7]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function InvestmentSummaryCard(props) {
    var _data$summary, _data$summary2, _data$summary3, _data$summary4, _data$summary5, _data$summary6, _data$summary7, _data$summary8, _data$summary9;
    var _useState = (0, _react.useState)(props.data),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      data = _useState2[0],
      setData = _useState2[1];
    (0, _react.useEffect)(function () {
      setData(props.data);
    }, [props.data]);
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      style: [_Theme.Styles.padding8, _Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius16, _Theme.Styles.marginTop8, _Theme.Styles.marginBottom16, _Theme.Styles.borderWidth1, _Theme.Styles.boxShadow, _Theme.Styles.borderColorGreyishWhite],
      children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.row, _Theme.Styles.spaceBetween],
        children: [(0, _jsxRuntime.jsxs)(_reactNative.ImageBackground, {
          source: _$$_REQUIRE(_dependencyMap[8]),
          resizeMode: "contain",
          style: [_Theme.Styles.height82, _Theme.Styles.Width152, _Theme.Styles.borderRadius16, _Theme.Styles.paddingTop8, _Theme.Styles.paddingHorizontal16],
          children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.colorSecondaryGrey],
            children: "Invested amount"
          }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight24, _Theme.Styles.colorBlackTheme, _Theme.Styles.marginTop8],
            children: data == null ? undefined : (_data$summary = data.summary) == null ? undefined : _data$summary.invested_amount_text
          })]
        }), (0, _jsxRuntime.jsxs)(_reactNative.ImageBackground, {
          source: _$$_REQUIRE(_dependencyMap[9]),
          resizeMode: "contain",
          style: [_Theme.Styles.height82, _Theme.Styles.Width152, _Theme.Styles.borderRadius16, _Theme.Styles.paddingTop8, _Theme.Styles.paddingHorizontal16],
          children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.colorSecondaryGrey],
            children: "Current value"
          }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight24, _Theme.Styles.marginTop8, (data == null ? undefined : (_data$summary2 = data.summary) == null ? undefined : _data$summary2.returns_percentage) >= 0 ? _Theme.Styles.colorBlackTheme : _Theme.Styles.colorRed],
            children: data == null ? undefined : (_data$summary3 = data.summary) == null ? undefined : _data$summary3.current_amount_text
          })]
        })]
      }), (0, _jsxRuntime.jsxs)(_reactNativeLinearGradient.default, {
        colors: [_Theme.COLORS.BLACK_DARK, _Theme.COLORS.BLACK_LIGHT],
        style: [_Theme.Styles.marginTop8, _Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingVertical19, _Theme.Styles.backgroundColorBlackGradient, _Theme.Styles.borderRadius16],
        start: {
          x: 0,
          y: 0
        },
        end: {
          x: 1,
          y: 1
        },
        children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.rowSpaceCenter],
          children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight24, _Theme.Styles.colorWhite],
            children: "P&L"
          }), (0, _jsxRuntime.jsxs)(_reactNative.Text, {
            style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight24, _Theme.Styles.colorBlackTheme, [(data == null ? undefined : (_data$summary4 = data.summary) == null ? undefined : _data$summary4.returns_amount) >= 0 ? _Theme.Styles.colorWhite : _Theme.Styles.colorErrorRed]],
            children: [data == null ? undefined : (_data$summary5 = data.summary) == null ? undefined : _data$summary5.returns_amount_text, (0, _jsxRuntime.jsxs)(_reactNative.Text, {
              style: [(data == null ? undefined : (_data$summary6 = data.summary) == null ? undefined : _data$summary6.returns_percentage) >= 0 ? _Theme.Styles.colorSuccessGreen : _Theme.Styles.colorRed],
              children: ["(", data == null ? undefined : (_data$summary7 = data.summary) == null ? undefined : _data$summary7.returns_percentage_text, ")"]
            })]
          })]
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.rowSpaceCenter, _Theme.Styles.marginTop16],
          children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight24, _Theme.Styles.colorWhite],
            children: "XIRR"
          }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight24, _Theme.Styles.colorBlackTheme, [(data == null ? undefined : (_data$summary8 = data.summary) == null ? undefined : _data$summary8.xirr) >= 0 ? _Theme.Styles.colorWhite : _Theme.Styles.colorErrorRed]],
            children: data == null ? undefined : (_data$summary9 = data.summary) == null ? undefined : _data$summary9.xirr_text
          })]
        })]
      })]
    });
  }
  ;
