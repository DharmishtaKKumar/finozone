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
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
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
