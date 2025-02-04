  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = DateRangePicker;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[5]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[6]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function DateRangePicker(props) {
    var _useState = (0, _react.useState)(false),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      calendarVisible = _useState2[0],
      setCalendarVisible = _useState2[1];
    var _useState3 = (0, _react.useState)(''),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      initialDate = _useState4[0],
      setInitialDate = _useState4[1];
    var _useState5 = (0, _react.useState)(''),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      maxDate = _useState6[0],
      setMaxDate = _useState6[1];
    var _useState7 = (0, _react.useState)(''),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      minDate = _useState8[0],
      setMinDate = _useState8[1];
    var _useState9 = (0, _react.useState)(props.startDate),
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      startDate = _useState10[0],
      setStartDate = _useState10[1];
    var _useState11 = (0, _react.useState)(props.endDate),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      endDate = _useState12[0],
      setEndDate = _useState12[1];
    var _useState13 = (0, _react.useState)(true),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      isStartDate = _useState14[0],
      setIsStartDate = _useState14[1];
    (0, _react.useEffect)(function () {
      var today = new Date();
      var year = today.getFullYear();
      var month = today.getMonth();
      var day = today.getDate();
      var max_date = new Date(year, month, day);
      var initial_date = startDate;
      setMaxDate(max_date);
      setInitialDate(initial_date);
    }, []);
    (0, _react.useEffect)(function () {
      setStartDate(props.startDate);
      if (props.startDate != '') {
        var min_date = new Date(props.startDate.split("-").reverse().join("-"));
        var year = min_date.getFullYear();
        var month = min_date.getMonth();
        var day = min_date.getDate();
        var formatted_min_date = new Date(year, month, day);
        setMinDate(formatted_min_date);
      }
    }, [props.startDate]);
    (0, _react.useEffect)(function () {
      setEndDate(props.endDate);
    }, [props.endDate]);
    var _openCalendar = function _openCalendar(type) {
      setCalendarVisible(true);
      setIsStartDate(type);
    };
    var _closeCalendar = function _closeCalendar() {
      setCalendarVisible(false);
    };
    var _confirmDate = function _confirmDate(data) {
      setCalendarVisible(false);
      if (isStartDate == true) {
        setStartDate(data.string);
        props.onSetStartDate(data.string);
      } else {
        setEndDate(data.string);
        props.onSetEndDate(data.string);
      }
    };
    return (0, _jsxRuntime.jsxs)(_reactNative.SafeAreaView, {
      children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.paddingTop8, _Theme.Styles.paddingBottom24],
        children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.row],
          children: [(0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
            activeOpacity: _Theme.CONSTANTS.activeOpacity,
            onPress: function onPress() {
              return _openCalendar(true);
            },
            style: [_Theme.Styles.flexTwo, _Theme.Styles.marginRight16],
            children: [(0, _jsxRuntime.jsx)(_reactNative.TextInput, {
              value: startDate,
              placeholder: 'Start date',
              placeholderTextColor: _Theme.COLORS.LIGHT_SILVER,
              editable: false,
              style: [_Theme.Styles.height52, _Theme.Styles.backgroundColorWhite, _Theme.Styles.colorBlackTheme, _Theme.Styles.manropeRegular, _Theme.Styles.fontSize14, _Theme.Styles.borderRadius8, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorLiteLightGreyish, _Theme.Styles.paddingHorizontal16],
              pointerEvents: "none"
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.position, _Theme.Styles.right16, _Theme.Styles.top14],
              children: (0, _jsxRuntime.jsx)(Icon, {
                name: "calendar",
                size: _Theme.CONSTANTS.Width24,
                color: _Theme.COLORS.GUN_SMOKE_GREY
              })
            })]
          }), (0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
            activeOpacity: _Theme.CONSTANTS.activeOpacity,
            onPress: function onPress() {
              return _openCalendar(false);
            },
            disabled: startDate == '',
            style: [_Theme.Styles.flexTwo],
            children: [(0, _jsxRuntime.jsx)(_reactNative.TextInput, {
              value: endDate,
              placeholder: 'End date',
              placeholderTextColor: _Theme.COLORS.LIGHT_SILVER,
              editable: false,
              style: [_Theme.Styles.height52, _Theme.Styles.backgroundColorWhite, _Theme.Styles.colorBlackTheme, _Theme.Styles.manropeRegular, _Theme.Styles.fontSize14, _Theme.Styles.borderRadius8, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorLiteLightGreyish, _Theme.Styles.paddingHorizontal16],
              pointerEvents: "none"
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.position, _Theme.Styles.right16, _Theme.Styles.top14],
              children: (0, _jsxRuntime.jsx)(Icon, {
                name: "calendar",
                size: _Theme.CONSTANTS.Width24,
                color: _Theme.COLORS.GUN_SMOKE_GREY
              })
            })]
          })]
        })
      }), calendarVisible == true && (0, _jsxRuntime.jsx)(_FormElement.CalendarInput, {
        show: calendarVisible,
        dateSelected: isStartDate ? startDate : endDate,
        initialDate: maxDate,
        maxDate: maxDate,
        minDate: isStartDate ? '' : minDate,
        onClose: _closeCalendar,
        onConfirm: _confirmDate
      })]
    });
  }
