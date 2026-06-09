  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Controls;
  var _react = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[2]);
  var _propTypes = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[3]));
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[4]);
  function Controls(props) {
    var styles = props.styles,
      textStyles = props.textStyles,
      label = props.label,
      component = props.component,
      onPressControl = props.onPressControl,
      disabled = props.disabled;
    return (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
      onPress: function onPress() {
        return onPressControl();
      },
      style: styles,
      disabled: disabled,
      hitSlop: {
        top: 20,
        bottom: 20,
        left: 40,
        right: 40
      },
      children: (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: {
          opacity: disabled ? 0 : 1
        },
        children: component || (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [textStyles],
          children: label
        })
      })
    });
  }
  Controls.propTypes = {
    styles: _propTypes.default.oneOfType([_propTypes.default.array, _propTypes.default.object]),
    label: _propTypes.default.string,
    onPressControl: _propTypes.default.func.isRequired
  };
