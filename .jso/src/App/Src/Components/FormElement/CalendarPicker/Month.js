  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Month;
  var _react = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[2]);
  var _propTypes = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[3]));
  var _Utils = _$$_REQUIRE(_dependencyMap[4]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[5]);
  function Month(props) {
    var months = props.months,
      month = props.currentMonth,
      year = props.currentYear,
      styles = props.styles,
      onSelectMonth = props.onSelectMonth,
      textStyle = props.textStyle,
      minDate = props.minDate,
      maxDate = props.maxDate;
    var MONTHS = months || _Utils.Utils.MONTHS;
    var monthName = MONTHS[month];
    var monthOutOfRange;
    var monthIsBeforeMin = false;
    var monthIsAfterMax = false;
    var monthIsDisabled = false;
    if (maxDate && maxDate.year() === year) {
      monthIsAfterMax = month > maxDate.month();
    }
    if (minDate && minDate.year() === year) {
      monthIsBeforeMin = month < minDate.month();
    }
    monthOutOfRange = monthIsAfterMax || monthIsBeforeMin || monthIsDisabled;
    var onSelect = function onSelect() {
      var _year = year;
      if (minDate && year < minDate.year()) {
        _year = minDate.year();
      }
      if (maxDate && year > maxDate.year()) {
        _year = maxDate.year();
      }
      onSelectMonth({
        month: month,
        year: _year
      });
    };
    return (0, _jsxRuntime.jsx)(_reactNative.View, {
      style: [styles.monthContainer],
      children: !monthOutOfRange ? (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
        onPress: onSelect,
        children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [styles.monthText, textStyle],
          children: monthName
        })
      }) : (0, _jsxRuntime.jsx)(_reactNative.Text, {
        style: [textStyle, styles.disabledText],
        children: monthName
      })
    });
  }
  Month.propTypes = {
    styles: _propTypes.default.shape({}),
    currentMonth: _propTypes.default.number,
    currentYear: _propTypes.default.number,
    onSelectMonth: _propTypes.default.func
  };
