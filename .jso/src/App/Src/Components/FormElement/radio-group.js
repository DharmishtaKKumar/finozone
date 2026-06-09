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
  var _default = exports.default = (0, _react.memo)(RadioGroup);
  function RadioGroup(props) {
    var _props$error;
    var _useState = (0, _react.useState)(''),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      selectedId = _useState2[0],
      setSelectedId = _useState2[1];
    (0, _react.useEffect)(function () {
      setSelectedId(props.selectedId);
    }, [props.selectedId]);
    var _handlePress = function _handlePress(id) {
      props.onChange(id);
    };
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      children: [props.label && (0, _jsxRuntime.jsxs)(_reactNative.Text, {
        style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorSecondaryGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24],
        children: [props.label, props.isMandatory == true && (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.colorRed],
          children: "*"
        })]
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.rowCenter, _Theme.Styles.marginTop8, _Theme.Styles.flexWrap],
        children: props.data.map(function (item, index) {
          return (0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
            activeOpacity: _Theme.CONSTANTS.activeOpacity,
            style: [_Theme.Styles.rowCenter, _Theme.Styles.marginRight16, _Theme.Styles.marginBottom8],
            onPress: function onPress() {
              return _handlePress(item.id);
            },
            children: [(0, _jsxRuntime.jsx)(Icon, {
              name: item.id == selectedId ? 'radio-checked' : 'radio-unchecked',
              size: _Theme.CONSTANTS.Width24,
              color: item.id == selectedId ? _Theme.COLORS.PRIMARY_COLOR : _Theme.COLORS.LITE_GREY,
              style: [_Theme.Styles.marginRight4]
            }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeMedium, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight19, item.id == selectedId ? _Theme.Styles.colorPrimary : _Theme.Styles.colorLiteGrey],
              children: item.display_name
            })]
          }, index);
        })
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.height24],
        children: (props == null ? undefined : (_props$error = props.error) == null ? undefined : _props$error.length) != 0 && (0, _jsxRuntime.jsxs)(_reactNative.Text, {
          style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight20, _Theme.Styles.colorRed],
          numberOfLines: 1,
          children: ['* ', props.error]
        })
      })]
    });
  }
