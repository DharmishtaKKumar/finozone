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
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  var _default = exports.default = (0, _react.memo)(RadioGroup);
  function RadioGroup(props) {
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
        children: props.error.length != 0 && (0, _jsxRuntime.jsxs)(_reactNative.Text, {
          style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight20, _Theme.Styles.colorRed],
          numberOfLines: 1,
          children: ['* ', props.error]
        })
      })]
    });
  }
