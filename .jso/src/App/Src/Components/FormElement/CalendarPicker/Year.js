  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Year;
  var _react = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[2]);
  var _propTypes = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[3]));
  var _moment = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[4]));
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[5]);
  function Year(props) {
    var year = props.year,
      currentMonth = props.currentMonth,
      currentYear = props.currentYear,
      styles = props.styles,
      onSelectYear = props.onSelectYear,
      textStyle = props.textStyle,
      minDate = props.minDate,
      maxDate = props.maxDate;
    var yearOutOfRange;
    var yearIsBeforeMin = false;
    var yearIsAfterMax = false;
    var yearIsDisabled = false;
    if (maxDate) {
      yearIsAfterMax = year > maxDate.year();
    }
    if (minDate) {
      yearIsBeforeMin = year < minDate.year();
    }
    yearOutOfRange = yearIsAfterMax || yearIsBeforeMin || yearIsDisabled;
    var onSelect = function onSelect() {
      var month = currentMonth;
      var currentMonthYear = (0, _moment.default)({
        year: currentYear,
        month: month
      });
      if (maxDate && currentMonthYear.isAfter(maxDate, 'month')) {
        month = maxDate.month();
      }
      if (minDate && currentMonthYear.isBefore(minDate, 'month')) {
        month = minDate.month();
      }
      onSelectYear({
        month: month,
        year: year
      });
    };
    return (0, _jsxRuntime.jsx)(_reactNative.View, {
      style: [styles.yearContainer],
      children: !yearOutOfRange ? (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
        onPress: onSelect,
        children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [styles.yearText, textStyle],
          children: year
        })
      }) : (0, _jsxRuntime.jsx)(_reactNative.Text, {
        style: [textStyle, styles.disabledText],
        children: year
      })
    });
  }
  Year.propTypes = {
    styles: _propTypes.default.shape({}),
    year: _propTypes.default.number,
    onSelectYear: _propTypes.default.func
  };
