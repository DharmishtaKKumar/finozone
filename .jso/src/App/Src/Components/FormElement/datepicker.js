  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = CustomDatePicker;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[5]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[6]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function CustomDatePicker(props) {
    var _useState = (0, _react.useState)(false),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      calendarVisible = _useState2[0],
      setCalendarVisible = _useState2[1];
    var _useState3 = (0, _react.useState)(props.maxDate),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      maxDate = _useState4[0],
      setMaxDate = _useState4[1];
    var _useState5 = (0, _react.useState)(props.minDate),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      minDate = _useState6[0],
      setMinDate = _useState6[1];
    var _useState7 = (0, _react.useState)(props.value),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      date = _useState8[0],
      setDate = _useState8[1];
    (0, _react.useEffect)(function () {}, []);
    (0, _react.useEffect)(function () {
      setDate(props.value);
    }, [props.value]);
    (0, _react.useEffect)(function () {
      setMaxDate(props.maxDate);
    }, [props.maxDate]);
    (0, _react.useEffect)(function () {
      setMinDate(props.minDate);
    }, [props.minDate]);
    var _openCalendar = function _openCalendar() {
      setCalendarVisible(true);
    };
    var _closeCalendar = function _closeCalendar() {
      setCalendarVisible(false);
    };
    var _confirmDate = function _confirmDate(data) {
      props.onConfirm(props.type, data);
      setCalendarVisible(false);
    };
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      children: [props.label && (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.marginBottom8],
        children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
          style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.colorSecondaryGrey],
          children: [props.label, props.isMandatory == true && (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.colorRed],
            children: "*"
          })]
        })
      }), (0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
        activeOpacity: _Theme.CONSTANTS.activeOpacity,
        onPress: function onPress() {
          return _openCalendar(true);
        },
        children: [(0, _jsxRuntime.jsx)(_reactNative.TextInput, {
          value: date,
          placeholder: 'DD-MM-YYYY',
          placeholderTextColor: _Theme.COLORS.LIGHT_SILVER,
          editable: false,
          style: [_Theme.Styles.fullWidth, _Theme.Styles.height52, _Theme.Styles.backgroundColorWhite, _Theme.Styles.colorBlackTheme, _Theme.Styles.manropeRegular, _Theme.Styles.fontSize14, _Theme.Styles.borderRadius8, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorLiteLightGreyish, _Theme.Styles.paddingHorizontal16],
          pointerEvents: "none"
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.position, _Theme.Styles.alignSelfFlexEnd, _Theme.Styles.center, _Theme.Styles.paddingHorizontal16],
          children: (0, _jsxRuntime.jsx)(Icon, {
            name: "calendar",
            size: _Theme.CONSTANTS.Width24,
            color: _Theme.COLORS.GUN_SMOKE_GREY,
            style: [_Theme.Styles.paddingTop14]
          })
        })]
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.height24],
        children: props.error.length != 0 && (0, _jsxRuntime.jsxs)(_reactNative.Text, {
          style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight20, _Theme.Styles.colorRed],
          numberOfLines: 1,
          children: ['* ', props.error]
        })
      }), calendarVisible == true && (0, _jsxRuntime.jsx)(_FormElement.CalendarInput, {
        show: calendarVisible,
        dateSelected: date,
        selectedType: props.type,
        initialDate: maxDate,
        minDate: minDate,
        maxDate: maxDate,
        onClose: _closeCalendar,
        onConfirm: _confirmDate
      })]
    });
  }
  CustomDatePicker.defaultProps = {
    maxDate: '',
    minDate: '',
    initialDate: ''
  };
