  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = HeaderControls;
  var _react = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[2]);
  var _propTypes = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[3]));
  var _Utils = _$$_REQUIRE(_dependencyMap[4]);
  var _Controls = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[6]);
  function HeaderControls(props) {
    var styles = props.styles,
      currentMonth = props.currentMonth,
      currentYear = props.currentYear,
      onPressNext = props.onPressNext,
      onPressPrevious = props.onPressPrevious,
      onPressMonth = props.onPressMonth,
      onPressYear = props.onPressYear,
      months = props.months,
      previousComponent = props.previousComponent,
      nextComponent = props.nextComponent,
      previousTitle = props.previousTitle,
      nextTitle = props.nextTitle,
      previousTitleStyle = props.previousTitleStyle,
      nextTitleStyle = props.nextTitleStyle,
      monthTitleStyle = props.monthTitleStyle,
      yearTitleStyle = props.yearTitleStyle,
      textStyle = props.textStyle,
      restrictMonthNavigation = props.restrictMonthNavigation,
      maxDate = props.maxDate,
      minDate = props.minDate,
      headingLevel = props.headingLevel,
      monthYearHeaderWrapperStyle = props.monthYearHeaderWrapperStyle,
      headerWrapperStyle = props.headerWrapperStyle;
    var MONTHS = months || _Utils.Utils.MONTHS;
    var monthName = MONTHS[currentMonth];
    var year = currentYear;
    var disablePreviousMonth = restrictMonthNavigation && _Utils.Utils.isSameMonthAndYear(minDate, currentMonth, currentYear);
    var disableNextMonth = restrictMonthNavigation && _Utils.Utils.isSameMonthAndYear(maxDate, currentMonth, currentYear);
    var accessibilityProps = {
      accessibilityRole: 'header'
    };
    if (_reactNative.Platform.OS === 'web') {
      accessibilityProps['aria-level'] = headingLevel;
    }
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      style: [styles.headerWrapper, headerWrapperStyle],
      children: [(0, _jsxRuntime.jsx)(_Controls.default, {
        disabled: disablePreviousMonth,
        label: previousTitle,
        component: previousComponent,
        onPressControl: onPressPrevious,
        styles: styles.previousContainer,
        textStyles: [styles.navButtonText, textStyle, previousTitleStyle]
      }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [styles.monthYearHeaderWrapper, monthYearHeaderWrapperStyle],
        children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
          onPress: onPressMonth,
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, Object.assign({
            style: [styles.monthHeaderMainText, textStyle, monthTitleStyle]
          }, accessibilityProps, {
            children: monthName
          }))
        }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
          onPress: onPressYear,
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [styles.yearHeaderMainText, textStyle, yearTitleStyle],
            children: year
          })
        })]
      }), (0, _jsxRuntime.jsx)(_Controls.default, {
        disabled: disableNextMonth,
        label: nextTitle,
        component: nextComponent,
        onPressControl: onPressNext,
        styles: styles.nextContainer,
        textStyles: [styles.navButtonText, textStyle, nextTitleStyle]
      })]
    });
  }
  HeaderControls.propTypes = {
    currentMonth: _propTypes.default.number,
    currentYear: _propTypes.default.number,
    onPressNext: _propTypes.default.func,
    onPressPrevious: _propTypes.default.func,
    onPressMonth: _propTypes.default.func,
    onPressYear: _propTypes.default.func
  };
