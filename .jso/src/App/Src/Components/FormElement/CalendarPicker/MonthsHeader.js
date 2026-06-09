  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = MonthsHeader;
  var _react = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[2]);
  var _propTypes = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[3]));
  var _localPropTypes = _$$_REQUIRE(_dependencyMap[4]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[5]);
  function MonthsHeader(props) {
    var styles = props.styles,
      textStyle = props.textStyle,
      headingLevel = props.headingLevel,
      title = props.title;
    var accessibilityProps = {
      accessibilityRole: 'header'
    };
    if (_reactNative.Platform.OS === 'web') {
      accessibilityProps['aria-level'] = headingLevel;
    }
    return (0, _jsxRuntime.jsx)(_reactNative.View, {
      style: styles.headerWrapper,
      children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
        style: [styles.monthsHeaderText, textStyle],
        children: title
      })
    });
  }
  MonthsHeader.propTypes = {
    styles: _localPropTypes.stylePropType,
    textStyle: _localPropTypes.stylePropType,
    title: _propTypes.default.string
  };
