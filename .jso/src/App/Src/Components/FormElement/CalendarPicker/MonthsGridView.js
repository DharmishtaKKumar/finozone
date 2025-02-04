  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = MonthsGridView;
  var _react = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[2]);
  var _propTypes = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[3]));
  var _Month = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[4]));
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[5]);
  function MonthsGridView(props) {
    var currentYear = props.currentYear,
      months = props.months,
      styles = props.styles,
      onSelectMonth = props.onSelectMonth,
      textStyle = props.textStyle,
      minDate = props.minDate,
      maxDate = props.maxDate;
    var _months = Array.from(Array(12).keys());
    var columnArray = [0, 1, 2];
    var rowArray = [0, 1, 2, 3];
    function generateColumns() {
      var column = columnArray.map(function (index) {
        var currentMonth = _months.shift();
        return (0, _jsxRuntime.jsx)(_Month.default, {
          currentMonth: currentMonth,
          currentYear: currentYear,
          months: months,
          styles: styles,
          onSelectMonth: onSelectMonth,
          minDate: minDate,
          maxDate: maxDate,
          textStyle: textStyle
        }, currentMonth + index);
      });
      return column;
    }
    return (0, _jsxRuntime.jsx)(_reactNative.View, {
      style: styles.monthsWrapper,
      children: rowArray.map(function (index) {
        return (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: styles.monthsRow,
          children: generateColumns()
        }, index);
      })
    });
  }
  MonthsGridView.propTypes = {
    styles: _propTypes.default.shape(),
    currentYear: _propTypes.default.number.isRequired,
    months: _propTypes.default.array,
    onSelectMonth: _propTypes.default.func
  };
