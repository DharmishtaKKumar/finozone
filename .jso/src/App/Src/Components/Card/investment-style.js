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
  var INVESTMENT_STYLES = [{
    id: 1,
    name: 'Conservative',
    color: _Theme.COLORS.ELF_GREEN,
    icon: 'rupees'
  }, {
    id: 2,
    name: 'Balanced',
    color: _Theme.COLORS.TEAL_BLUE,
    icon: 'money'
  }, {
    id: 3,
    name: 'Aggressive',
    color: _Theme.COLORS.BUTTON_COLOR,
    icon: 'bank'
  }];
  var _default = exports.default = (0, _react.memo)(InvestmentStyle);
  function InvestmentStyle(props) {
    var _useState = (0, _react.useState)(''),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      selectedId = _useState2[0],
      setSelected = _useState2[1];
    (0, _react.useEffect)(function () {
      setSelected(props.selectedId);
    }, [props.selectedId]);
    var _handlePress = function _handlePress(id) {
      props.onChange(id);
    };
    return (0, _jsxRuntime.jsxs)(_react.Fragment, {
      children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.marginTop24, _Theme.Styles.marginBottom16],
        children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight24],
          children: "My investment style"
        })
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.rowSpaceCenter, _Theme.Styles.marginBottom16, _Theme.Styles.flexWrap],
        children: INVESTMENT_STYLES.map(function (item, index) {
          return (0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
            activeOpacity: _Theme.CONSTANTS.activeOpacity,
            onPress: function onPress() {
              return _handlePress(item.id);
            },
            style: [_Theme.Styles.padding8, _Theme.Styles.width104, _Theme.Styles.borderRadius16, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorSoftPeachGrey, _Theme.Styles.cardShadow, {
              backgroundColor: item.id == selectedId ? item.color : _Theme.COLORS.WHITE
            }],
            children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.rowSpaceCenter, _Theme.Styles.marginBottom12],
              children: [(0, _jsxRuntime.jsx)(Icon, {
                name: item.id == selectedId ? 'radio-checked' : 'radio-unchecked',
                size: _Theme.CONSTANTS.Width24,
                color: item.id == selectedId ? _Theme.COLORS.WHITE : _Theme.COLORS.GUN_SMOKE_GREY,
                style: [_Theme.Styles.marginRight4]
              }), item.id == selectedId && (0, _jsxRuntime.jsx)(Icon, {
                name: item.icon,
                size: _Theme.CONSTANTS.Width24,
                color: item.id == selectedId ? _Theme.COLORS.WHITE : item.color
              })]
            }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.fontSize12, _Theme.Styles.lineHeight24, item.id == selectedId ? [_Theme.Styles.colorWhite, _Theme.Styles.manropeSemiBold] : [_Theme.Styles.colorBlackTheme, _Theme.Styles.manropeRegular]],
              children: item.name
            })]
          }, index);
        })
      })]
    });
  }
