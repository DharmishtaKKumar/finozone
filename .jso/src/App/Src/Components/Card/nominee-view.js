  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = NomineeViewCard;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[5]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function NomineeViewCard(props) {
    var _useState = (0, _react.useState)([props.data]),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      data = _useState2[0],
      setData = _useState2[1];
    (0, _react.useEffect)(function () {
      setData(props.data);
    }, [props.data]);
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      style: [_Theme.Styles.padding16, _Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius8, _Theme.Styles.marginTop8, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorSoftPeachGrey],
      children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
        style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight22, _Theme.Styles.manropeRegular, _Theme.Styles.colorSecondaryGrey],
        children: "Nominee"
      }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.row, _Theme.Styles.paddingTop4, _Theme.Styles.paddingRight8],
        children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.paddingRight8],
          children: data.name
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.paddingHorizontal8, _Theme.Styles.paddingVertical2, _Theme.Styles.borderRadius13, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorPrimary],
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.fontSize12, _Theme.Styles.lineHeight18, _Theme.Styles.manropeSemiBold, _Theme.Styles.colorPrimary],
            children: data.relation_name
          })
        })]
      }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.paddingTop16, _Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.paddingBottom8],
        children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight22, _Theme.Styles.manropeRegular, _Theme.Styles.colorSecondaryGrey],
          children: "Date of Birth"
        }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.paddingRight8],
          children: data.dob
        })]
      }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.paddingVertical12, _Theme.Styles.backgroundColorGreyWhite, _Theme.Styles.paddingHorizontal16, _Theme.Styles.borderRadius8],
        children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight22, _Theme.Styles.manropeRegular, _Theme.Styles.colorSecondaryGrey],
          children: "Allocation%"
        }), (0, _jsxRuntime.jsxs)(_reactNative.Text, {
          style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.manropeSemiBold, _Theme.Styles.colorPrimary],
          children: [data.allocation, "%"]
        })]
      })]
    });
  }
