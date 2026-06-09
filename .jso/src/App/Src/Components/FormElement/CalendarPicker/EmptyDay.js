  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = EmptyDay;
  var _react = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[2]);
  var _propTypes = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[3]));
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[4]);
  function EmptyDay(props) {
    var styles = props.styles;
    return (0, _jsxRuntime.jsx)(_reactNative.View, {
      style: styles.dayWrapper,
      children: (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: styles.dayButton
      })
    });
  }
  EmptyDay.propTypes = {
    styles: _propTypes.default.shape({})
  };
