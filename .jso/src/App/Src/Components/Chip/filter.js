  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = FilterChip;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[5]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  function FilterChip(props) {
    var _useState = (0, _react.useState)(props.chip),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      chip = _useState2[0],
      setChip = _useState2[1];
    var _useState3 = (0, _react.useState)(false),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      isActive = _useState4[0],
      setIsActive = _useState4[1];
    (0, _react.useEffect)(function () {
      setChip(props.chip);
    }, [props.chip]);
    (0, _react.useEffect)(function () {
      var is_active = props.selections.includes(props.type == 1 ? chip.category_code : props.type == 2 ? chip.amc_code : chip.id);
      setIsActive(is_active);
    }, [props.selections]);
    var _selectChip = function _selectChip() {
      props.onSelect(props.type == 1 ? chip.category_code : props.type == 2 ? chip.amc_code : chip.id, isActive);
    };
    return (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
      activeOpacity: _Theme.CONSTANTS.activeOpacity,
      onPress: function onPress() {
        return _selectChip();
      },
      style: [_Theme.Styles.borderRadius16, _Theme.Styles.paddingVertical2, _Theme.Styles.paddingHorizontal10, _Theme.Styles.marginRight8, isActive == true ? _Theme.Styles.backgroundColorPrimary : _Theme.Styles.backgroundColorGreyWhite],
      children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
        style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, isActive == true ? [_Theme.Styles.colorWhite, _Theme.Styles.manropeBold] : [_Theme.Styles.colorLiteGrey, _Theme.Styles.manropeRegular]],
        children: chip.name
      })
    });
  }
  ;
