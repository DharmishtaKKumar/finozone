  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = YearsHeader;
  var _react = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[2]);
  var _propTypes = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[3]));
  var _localPropTypes = _$$_REQUIRE(_dependencyMap[4]);
  var _Controls = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[6]);
  function YearsHeader(props) {
    var title = props.title,
      year = props.year,
      maxDate = props.maxDate,
      minDate = props.minDate,
      restrictNavigation = props.restrictNavigation,
      styles = props.styles,
      textStyle = props.textStyle,
      previousComponent = props.previousComponent,
      nextComponent = props.nextComponent,
      previousTitle = props.previousTitle,
      nextTitle = props.nextTitle,
      previousTitleStyle = props.previousTitleStyle,
      nextTitleStyle = props.nextTitleStyle,
      onYearViewPrevious = props.onYearViewPrevious,
      onYearViewNext = props.onYearViewNext,
      headingLevel = props.headingLevel;
    var disablePrevious = restrictNavigation && minDate && minDate.year() >= year;
    var disableNext = restrictNavigation && maxDate && maxDate.year() <= year;
    var accessibilityProps = {
      accessibilityRole: 'header'
    };
    if (_reactNative.Platform.OS === 'web') {
      accessibilityProps['aria-level'] = headingLevel;
    }
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      style: styles.headerWrapper,
      children: [(0, _jsxRuntime.jsx)(_Controls.default, {
        disabled: disablePrevious,
        label: previousTitle,
        component: previousComponent,
        onPressControl: onYearViewPrevious,
        styles: styles.previousContainer,
        textStyles: [styles.navButtonText, textStyle, previousTitleStyle]
      }), (0, _jsxRuntime.jsx)(_reactNative.Text, Object.assign({
        style: [styles.yearsHeaderText, textStyle]
      }, accessibilityProps, {
        children: title
      })), (0, _jsxRuntime.jsx)(_Controls.default, {
        disabled: disableNext,
        label: nextTitle,
        component: nextComponent,
        onPressControl: onYearViewNext,
        styles: styles.nextContainer,
        textStyles: [styles.navButtonText, textStyle, nextTitleStyle]
      })]
    });
  }
  YearsHeader.propTypes = {
    styles: _localPropTypes.stylePropType,
    textStyle: _localPropTypes.stylePropType,
    title: _propTypes.default.string,
    onYearViewNext: _propTypes.default.func,
    onYearViewPrevious: _propTypes.default.func
  };
