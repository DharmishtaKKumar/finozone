  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Day;
  var _react = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[2]);
  var _propTypes = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[3]));
  var _moment = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[4]));
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[5]);
  function Day(props) {
    var day = props.day,
      month = props.month,
      year = props.year,
      styles = props.styles,
      customDatesStyles = props.customDatesStyles,
      onPressDay = props.onPressDay,
      selectedStartDate = props.selectedStartDate,
      selectedEndDate = props.selectedEndDate,
      allowRangeSelection = props.allowRangeSelection,
      allowBackwardRangeSelect = props.allowBackwardRangeSelect,
      propSelectedDayStyle = props.selectedDayStyle,
      selectedDisabledDatesTextStyle = props.selectedDisabledDatesTextStyle,
      selectedRangeStartStyle = props.selectedRangeStartStyle,
      selectedRangeStyle = props.selectedRangeStyle,
      selectedRangeEndStyle = props.selectedRangeEndStyle,
      textStyle = props.textStyle,
      todayTextStyle = props.todayTextStyle,
      propSelectedDayTextStyle = props.selectedDayTextStyle,
      selectedRangeStartTextStyle = props.selectedRangeStartTextStyle,
      selectedRangeEndTextStyle = props.selectedRangeEndTextStyle,
      minDate = props.minDate,
      maxDate = props.maxDate,
      disabledDates = props.disabledDates,
      disabledDatesTextStyle = props.disabledDatesTextStyle,
      minRangeDuration = props.minRangeDuration,
      maxRangeDuration = props.maxRangeDuration,
      enableDateChange = props.enableDateChange;
    var thisDay = (0, _moment.default)({
      year: year,
      month: month,
      day: day,
      hour: 12
    });
    var today = (0, _moment.default)();
    var dateOutOfRange;
    var computedSelectedDayStyle = styles.dayButton;
    var selectedDayTextStyle = {};
    var selectedDayStyle;
    var overrideOutOfRangeTextStyle;
    var dateIsBeforeMin = false;
    var dateIsAfterMax = false;
    var dateIsDisabled = false;
    var dateRangeLessThanMin = false;
    var dateRangeGreaterThanMax = false;
    if (maxDate) {
      dateIsAfterMax = thisDay.isAfter(maxDate, 'day');
    }
    if (minDate) {
      dateIsBeforeMin = thisDay.isBefore(minDate, 'day');
    }
    if (disabledDates) {
      if (Array.isArray(disabledDates) && disabledDates.indexOf(thisDay.valueOf()) >= 0) {
        dateIsDisabled = true;
      } else if (disabledDates instanceof Function) {
        dateIsDisabled = disabledDates(thisDay);
      }
    }
    if (allowRangeSelection && selectedStartDate && !selectedEndDate) {
      var daysDiff = thisDay.diff(selectedStartDate, 'days');
      daysDiff = allowBackwardRangeSelect ? Math.abs(daysDiff) : daysDiff;
      if (maxRangeDuration) {
        if (Array.isArray(maxRangeDuration)) {
          var maxRangeEntry = maxRangeDuration.find(function (mrd) {
            return selectedStartDate.isSame(mrd.date, 'day');
          });
          if (maxRangeEntry && daysDiff > maxRangeEntry.maxDuration) {
            dateRangeGreaterThanMax = true;
          }
        } else if (daysDiff > maxRangeDuration) {
          dateRangeGreaterThanMax = true;
        }
      }
      if (minRangeDuration) {
        if (Array.isArray(minRangeDuration)) {
          var minRangeEntry = minRangeDuration.find(function (mrd) {
            return selectedStartDate.isSame(mrd.date, 'day');
          });
          if (minRangeEntry && daysDiff < minRangeEntry.minDuration) {
            dateRangeLessThanMin = true;
          }
        } else if (daysDiff < minRangeDuration) {
          dateRangeLessThanMin = true;
        }
      }
      if (!allowBackwardRangeSelect && daysDiff < 0) {
        dateRangeLessThanMin = true;
      }
    }
    dateOutOfRange = dateIsAfterMax || dateIsBeforeMin || dateIsDisabled || dateRangeLessThanMin || dateRangeGreaterThanMax;
    var isThisDaySameAsSelectedStart = thisDay.isSame(selectedStartDate, 'day');
    var isThisDaySameAsSelectedEnd = thisDay.isSame(selectedEndDate, 'day');
    var isThisDateInSelectedRange = selectedStartDate && selectedEndDate && thisDay.isBetween(selectedStartDate, selectedEndDate, 'day', '[]');
    if (!dateOutOfRange || isThisDaySameAsSelectedStart || isThisDaySameAsSelectedEnd || isThisDateInSelectedRange) {
      var isToday = thisDay.isSame(today, 'day');
      if (isToday) {}
      var custom = getCustomDateStyle({
        customDatesStyles: customDatesStyles,
        date: thisDay
      });
      if (isToday && custom.style) {
        computedSelectedDayStyle = [styles.selectedToday, custom.style];
      }
      if (!allowRangeSelection && selectedStartDate && isThisDaySameAsSelectedStart) {
        computedSelectedDayStyle = styles.selectedDay;
        selectedDayTextStyle = [styles.selectedDayLabel, isToday && todayTextStyle, propSelectedDayTextStyle];
        selectedDayStyle = propSelectedDayStyle || styles.selectedDayBackground;
      }
      if (allowRangeSelection) {
        if (selectedStartDate && selectedEndDate) {
          if (isThisDaySameAsSelectedStart) {
            computedSelectedDayStyle = [styles.startDayWrapper, selectedRangeStyle, selectedRangeStartStyle];
            selectedDayTextStyle = [styles.selectedDayLabel, propSelectedDayTextStyle, selectedRangeStartTextStyle];
          }
          if (isThisDaySameAsSelectedEnd) {
            computedSelectedDayStyle = [styles.endDayWrapper, selectedRangeStyle, selectedRangeEndStyle];
            selectedDayTextStyle = [styles.selectedDayLabel, propSelectedDayTextStyle, selectedRangeEndTextStyle];
          }
          if (isThisDaySameAsSelectedEnd && isThisDaySameAsSelectedStart && selectedEndDate.isSame(selectedStartDate, 'day')) {
            computedSelectedDayStyle = [styles.selectedDay, styles.selectedDayBackground, selectedRangeStyle];
            selectedDayTextStyle = [styles.selectedDayLabel, propSelectedDayTextStyle, selectedRangeStartTextStyle];
          }
          if (thisDay.isBetween(selectedStartDate, selectedEndDate, 'day', '()')) {
            computedSelectedDayStyle = [styles.inRangeDay, selectedRangeStyle];
            selectedDayTextStyle = [styles.selectedDayLabel, propSelectedDayTextStyle];
          }
        }
        if (selectedStartDate && !selectedEndDate && isThisDaySameAsSelectedStart) {
          computedSelectedDayStyle = [styles.startDayWrapper, selectedRangeStyle, selectedRangeStartStyle];
          selectedDayTextStyle = [styles.selectedDayLabel, propSelectedDayTextStyle, selectedRangeStartTextStyle];
          overrideOutOfRangeTextStyle = selectedRangeStartTextStyle;
        }
      }
      if (dateOutOfRange) {
        return (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [styles.dayWrapper, custom.containerStyle],
          children: (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [custom.style, computedSelectedDayStyle, selectedDayStyle],
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [styles.dayLabel, textStyle, styles.disabledText, disabledDatesTextStyle, styles.selectedDisabledText, selectedDisabledDatesTextStyle, overrideOutOfRangeTextStyle],
              children: day
            })
          })
        });
      } else {
        return (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [styles.dayWrapper, custom.containerStyle],
          children: (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
            disabled: !enableDateChange,
            style: [custom.style, computedSelectedDayStyle, selectedDayStyle],
            onPress: function onPress() {
              return onPressDay({
                year: year,
                month: month,
                day: day
              });
            },
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [styles.dayLabel, textStyle, custom.textStyle, selectedDayTextStyle],
              children: day
            })
          })
        });
      }
    } else {
      var _custom = getCustomDateStyle({
        customDatesStyles: customDatesStyles,
        date: thisDay
      });
      if (!_custom.allowDisabled) {
        _custom.containerStyle = null;
        _custom.style = null;
        _custom.textStyle = null;
      }
      return (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [styles.dayWrapper, _custom.containerStyle],
        children: (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [styles.dayButton, _custom.style],
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [textStyle, styles.disabledText, disabledDatesTextStyle, _custom.textStyle],
            children: day
          })
        })
      });
    }
  }
  function getCustomDateStyle(_ref) {
    var customDatesStyles = _ref.customDatesStyles,
      date = _ref.date;
    if (Array.isArray(customDatesStyles)) {
      for (var cds of customDatesStyles) {
        if (date.isSame((0, _moment.default)(cds.date), 'day')) {
          return Object.assign({}, cds);
        }
      }
    } else if (customDatesStyles instanceof Function) {
      var _cds = customDatesStyles(date) || {};
      return Object.assign({}, _cds);
    }
    return {};
  }
  Day.defaultProps = {
    customDatesStyles: []
  };
  Day.propTypes = {
    styles: _propTypes.default.shape({}),
    day: _propTypes.default.number,
    onPressDay: _propTypes.default.func,
    disabledDates: _propTypes.default.oneOfType([_propTypes.default.array, _propTypes.default.func]),
    minRangeDuration: _propTypes.default.oneOfType([_propTypes.default.array, _propTypes.default.number]),
    maxRangeDuration: _propTypes.default.oneOfType([_propTypes.default.array, _propTypes.default.number])
  };
