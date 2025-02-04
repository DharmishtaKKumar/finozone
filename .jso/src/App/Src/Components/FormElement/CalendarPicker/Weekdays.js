  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Weekdays;
  var _react = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[2]);
  var _propTypes = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[3]));
  var _Utils = _$$_REQUIRE(_dependencyMap[4]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[5]);
  function Weekdays(props) {
    var styles = props.styles,
      firstDay = props.firstDay,
      month = props.currentMonth,
      year = props.currentYear,
      weekdays = props.weekdays,
      textStyle = props.textStyle,
      dayLabelsWrapper = props.dayLabelsWrapper,
      customDayHeaderStyles = props.customDayHeaderStyles;
    var dayOfWeekNums = _Utils.Utils.getISOWeekdaysOrder(firstDay);
    var wd = weekdays;
    if (!wd) {
      wd = firstDay ? _Utils.Utils.getWeekdays(firstDay) : _Utils.Utils.WEEKDAYS;
    }
    return (0, _jsxRuntime.jsx)(_reactNative.View, {
      style: [styles.dayLabelsWrapper, dayLabelsWrapper],
      children: wd.map(function (day, key) {
        var dayOfWeekTextStyle = [styles.dayLabels, textStyle];
        var customDayOfWeekStyles = {};
        if (customDayHeaderStyles instanceof Function) {
          var dayOfWeek = dayOfWeekNums[key];
          customDayOfWeekStyles = customDayHeaderStyles({
            dayOfWeek: dayOfWeek,
            month: month,
            year: year
          }) || {};
          dayOfWeekTextStyle.push(customDayOfWeekStyles.textStyle);
        }
        return (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: customDayOfWeekStyles.style,
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: dayOfWeekTextStyle,
            children: day
          })
        }, key);
      })
    });
  }
  Weekdays.propTypes = {
    firstDay: _propTypes.default.number,
    weekdays: _propTypes.default.array,
    customDayHeaderStyles: _propTypes.default.func
  };
