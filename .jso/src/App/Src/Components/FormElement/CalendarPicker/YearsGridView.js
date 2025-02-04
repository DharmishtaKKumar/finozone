  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = YearsGridView;
  var _react = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[2]);
  var _propTypes = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[3]));
  var _Year = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[4]));
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[5]);
  function YearsGridView(props) {
    var intialYear = props.intialYear,
      currentMonth = props.currentMonth,
      currentYear = props.currentYear,
      styles = props.styles,
      onSelectYear = props.onSelectYear,
      textStyle = props.textStyle,
      minDate = props.minDate,
      maxDate = props.maxDate;
    var guideArray = [0, 1, 2, 3, 4];
    var year = intialYear - 13;
    function generateColumns() {
      var column = guideArray.map(function () {
        year++;
        return (0, _jsxRuntime.jsx)(_Year.default, {
          year: year,
          currentMonth: currentMonth,
          currentYear: currentYear,
          styles: styles,
          onSelectYear: onSelectYear,
          minDate: minDate,
          maxDate: maxDate,
          textStyle: textStyle
        }, year);
      });
      return column;
    }
    return (0, _jsxRuntime.jsx)(_reactNative.View, {
      style: styles.yearsWrapper,
      children: guideArray.map(function (index) {
        return (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: styles.yearsRow,
          children: generateColumns(index)
        }, year);
      })
    });
  }
  YearsGridView.propTypes = {
    styles: _propTypes.default.shape(),
    intialYear: _propTypes.default.number.isRequired,
    onSelectYear: _propTypes.default.func
  };
