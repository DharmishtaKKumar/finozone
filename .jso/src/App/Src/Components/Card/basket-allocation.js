  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[5]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  var _default = exports.default = (0, _react.memo)(BasketAllocationCard);
  function BasketAllocationCard(props) {
    var _useState = (0, _react.useState)((props == null ? undefined : props.data) || []),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      chartDetails = _useState2[0],
      setChartDetails = _useState2[1];
    (0, _react.useEffect)(function () {
      setChartDetails(props == null ? undefined : props.data);
    }, [props == null ? undefined : props.data]);
    return (0, _jsxRuntime.jsx)(_react.Fragment, {
      children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.overFlow],
        children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.row, _Theme.Styles.backgroundColorRed, _Theme.Styles.height40, _Theme.Styles.borderRadius12, _Theme.Styles.overFlow, _Theme.Styles.marginTop4],
          children: chartDetails.map(function (item, index) {
            return (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: {
                width: (item == null ? undefined : item.percentage) + "%",
                backgroundColor: item == null ? undefined : item.color,
                height: '100%'
              }
            }, index);
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.flexOne, _Theme.Styles.row, _Theme.Styles.marginTop8],
          children: chartDetails.map(function (item, index) {
            return (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter],
              children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.heightWidth12, _Theme.Styles.borderRadius12, _Theme.Styles.marginRight8, {
                  backgroundColor: item == null ? undefined : item.color
                }]
              }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [],
                children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.colorSecondaryGrey, _Theme.Styles.marginRight16],
                  children: [item == null ? undefined : item.asset_class, ' ', (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                    style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.colorBlackTheme, _Theme.Styles.marginRight16],
                    children: [item == null ? undefined : item.percentage, "%"]
                  })]
                })
              })]
            }, index);
          })
        })]
      })
    });
  }
