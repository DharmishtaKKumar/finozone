  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _moment = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[4]));
  var _CalendarPicker = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _Theme = _$$_REQUIRE(_dependencyMap[6]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[7]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  var _default = exports.default = (0, _react.memo)(CalendarInput);
  function CalendarInput(props) {
    var calendarRef = (0, _react.useRef)();
    var firstRun = (0, _react.useRef)(true);
    var _useState = (0, _react.useState)(''),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      dateSelected = _useState2[0],
      setDateSelected = _useState2[1];
    var _useState3 = (0, _react.useState)(props.maxDate),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      maxDate = _useState4[0],
      setMaxDate = _useState4[1];
    var _useState5 = (0, _react.useState)(props.minDate),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      minDate = _useState6[0],
      setMinDate = _useState6[1];
    (0, _react.useEffect)(function () {
      setMaxDate(props.maxDate);
    }, [props.maxDate]);
    (0, _react.useEffect)(function () {
      setMinDate(props.minDate);
    }, [props.minDate]);
    (0, _react.useEffect)(function () {
      var date = props.dateSelected;
      if (date && typeof date === 'string' && date.length > 0) {
        var parts = date.split('-');
        if (parts.length === 3) {
          var day = Number(parts[0]);
          var month = Number(parts[1]);
          var year = Number(parts[2]);
          if (!isNaN(day) && !isNaN(month) && !isNaN(year)) {
            var _calendarRef$current;
            var now = new Date();
            var calendarDate = new Date(year, month - 1, day, now.getHours() - 6, now.getMinutes() - 30, now.getSeconds());
            setDateSelected(calendarDate);
            (_calendarRef$current = calendarRef.current) == null ? undefined : _calendarRef$current.handleOnPressDay(calendarDate);
            return;
          }
        }
      } else {
        firstRun.current = false;
      }
    }, [props.dateSelected]);
    var _onClose = function _onClose() {
      props.onClose();
    };
    var _onConfirm = function _onConfirm() {
      var data = {
        date: dateSelected,
        string: _getJsDate(dateSelected)
      };
      props.onConfirm(data);
    };
    function _getJsDate(dt) {
      var formatDate = new Date(dt);
      var responseDate = (0, _moment.default)(formatDate).format("DD-MM-YYYY");
      return responseDate;
    }
    var _handleNavButtons = function _handleNavButtons(type) {
      if (type == 1) {
        calendarRef.current.handleOnPressPrevious();
      } else {
        calendarRef.current.handleOnPressNext();
      }
    };
    var NavButtons = function NavButtons(_ref) {
      var type = _ref.type;
      return (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
        activeOpacity: _Theme.CONSTANTS.activeOpacity,
        onPress: function onPress() {
          return _handleNavButtons(type);
        },
        children: (0, _jsxRuntime.jsx)(Icon, {
          name: 'chevron-right',
          size: _Theme.CONSTANTS.Width20,
          color: _Theme.COLORS.PRIMARY_COLOR,
          style: [type == 1 && _Theme.Styles.transForm180]
        })
      });
    };
    var customDatesStyles = function customDatesStyles(date) {
      return {
        textStyle: {
          fontFamily: 'Manrope-Medium',
          color: _Theme.COLORS.THEME_BLACK,
          fontSize: _Theme.CONSTANTS.Width12
        }
      };
    };
    return (0, _jsxRuntime.jsx)(_reactNative.Modal, {
      animationType: 'fade',
      statusBarTranslucent: true,
      transparent: true,
      visible: true,
      onRequestClose: function onRequestClose() {
        return _onClose();
      },
      children: (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.flexOne, _Theme.Styles.justifyCenter, _Theme.Styles.paddingHorizontal10, _Theme.Styles.backgroundColorModal],
        children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.borderRadius16, _Theme.Styles.padding20, _Theme.Styles.backgroundColorWhite],
          children: [(0, _jsxRuntime.jsx)(_CalendarPicker.default, {
            selectedStartDate: dateSelected,
            maxDate: maxDate,
            initialDate: dateSelected.length == 0 ? props.initialDate.length != 0 ? props.initialDate : new Date() : dateSelected,
            minDate: minDate,
            ref: calendarRef,
            todayBackgroundColor: "transparent",
            restrictMonthNavigation: false,
            previousComponent: (0, _jsxRuntime.jsx)(NavButtons, {
              type: 1
            }),
            nextComponent: (0, _jsxRuntime.jsx)(NavButtons, {
              type: 2
            }),
            width: _Theme.CONSTANTS.Width328,
            dayLabelsWrapper: {
              borderColor: 'transparent'
            },
            textStyle: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize14, _Theme.Styles.colorBlackTheme],
            todayTextStyle: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize22, _Theme.Styles.colorRed],
            customDatesStyles: customDatesStyles,
            dayShape: 'square',
            headerWrapperStyle: [_Theme.Styles.paddingHorizontal6],
            selectedDayStyle: [_Theme.Styles.backgroundColorPrimary, _Theme.Styles.borderRadius8],
            selectedDayTextStyle: [_Theme.Styles.manropeMedium, _Theme.Styles.colorWhite, _Theme.Styles.fontSize12],
            onDateChange: function onDateChange(day) {
              if (firstRun.current == false) {
                setDateSelected(new Date(day));
              } else {
                firstRun.current = false;
              }
            }
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.alignItemsFlexEnd, _Theme.Styles.marginTop16],
            children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.rowCenter],
              children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                activeOpacity: _Theme.CONSTANTS.activeOpacity,
                onPress: function onPress() {
                  return _onClose();
                },
                disabled: false,
                style: [_Theme.Styles.paddingVertical8, _Theme.Styles.paddingHorizontal16, _Theme.Styles.borderRadius8, _Theme.Styles.borderColorPrimary, _Theme.Styles.borderWidth1, _Theme.Styles.marginRight16],
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeBold, _Theme.Styles.colorPrimary, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                  children: "Cancel"
                })
              }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                activeOpacity: _Theme.CONSTANTS.activeOpacity,
                onPress: function onPress() {
                  return _onConfirm();
                },
                disabled: dateSelected.length == 0,
                style: [_Theme.Styles.backgroundColorPrimary, _Theme.Styles.paddingVertical8, _Theme.Styles.paddingHorizontal16, _Theme.Styles.borderRadius8],
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.colorWhite],
                  children: "Confirm"
                })
              })]
            })
          })]
        })
      })
    });
  }
