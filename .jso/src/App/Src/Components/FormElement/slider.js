  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[2]);
  var _reactNativeMultiSlider = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[3]));
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _converter = _$$_REQUIRE(_dependencyMap[5]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[6]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  var _default = exports.default = (0, _react.memo)(Slider);
  function Slider(props) {
    var _handleSlider = function _handleSlider(data) {
      props.onValuesChange(data[0]);
    };
    var CustomMarker = function CustomMarker() {
      return (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.heightWidth44, _Theme.Styles.marginLeft10, props.max == props.values && _Theme.Styles.marginRight24],
        children: (0, _jsxRuntime.jsx)(_reactNative.Image, {
          source: _$$_REQUIRE(_dependencyMap[7]),
          style: [{
            height: '100%',
            width: '100%'
          }],
          resizeMode: "contain"
        })
      });
    };
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      style: [_Theme.Styles.marginBottom16],
      children: [(0, _jsxRuntime.jsx)(_reactNativeMultiSlider.default, {
        min: props.min,
        max: props.max,
        values: props.values,
        sliderLength: props.sliderLength,
        allowOverlap: true,
        isMarkersSeparated: false,
        trackStyle: [_Theme.Styles.borderRadius2, _Theme.Styles.height4],
        selectedStyle: [_Theme.Styles.backgroundColorPrimary],
        unselectedStyle: [_Theme.Styles.backgroundColorSoftPeachGrey],
        step: props.step,
        markerOffsetY: 8.5,
        containerStyle: [_Theme.Styles.height34],
        markerContainerStyle: [_Theme.Styles.heightWidth44],
        customMarker: CustomMarker,
        onValuesChange: _handleSlider
      }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.rowSpaceCenter],
        children: [(0, _jsxRuntime.jsxs)(_reactNative.Text, {
          style: [_Theme.Styles.manropeMedium, _Theme.Styles.colorSecondaryGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
          children: [props.type == 1 && '₹', (0, _converter._amountInWords)(props.min), props.type == 2 && (props.min > 1 ? ' years' : ' year'), props.type == 3 && '%']
        }), (0, _jsxRuntime.jsxs)(_reactNative.Text, {
          style: [_Theme.Styles.manropeMedium, _Theme.Styles.colorSecondaryGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
          children: [props.type == 1 && '₹', (0, _converter._amountInWords)(props.max), props.type == 2 && (props.max > 1 ? ' years' : ' year'), props.type == 3 && '%']
        })]
      }), props.error && (0, _jsxRuntime.jsxs)(_reactNative.Text, {
        style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight20, _Theme.Styles.colorRed],
        numberOfLines: 1,
        children: ['* ', props.error]
      })]
    });
  }
