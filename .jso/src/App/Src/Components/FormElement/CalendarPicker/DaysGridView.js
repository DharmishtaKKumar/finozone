  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var _toConsumableArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _classCallCheck2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _createClass2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[3]));
  var _possibleConstructorReturn2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[4]));
  var _getPrototypeOf2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _inherits2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[6]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[7]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[8]);
  var _propTypes = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[9]));
  var _localPropTypes = _$$_REQUIRE(_dependencyMap[10]);
  var _Day = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[11]));
  var _EmptyDay = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[12]));
  var _Utils = _$$_REQUIRE(_dependencyMap[13]);
  var _moment = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[14]));
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[15]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function _callSuper(t, o, e) { return o = (0, _getPrototypeOf2.default)(o), (0, _possibleConstructorReturn2.default)(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], (0, _getPrototypeOf2.default)(t).constructor) : o.apply(t, e)); }
  function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
  var DaysGridView = exports.default = function (_Component) {
    function DaysGridView(props) {
      var _this;
      (0, _classCallCheck2.default)(this, DaysGridView);
      _this = _callSuper(this, DaysGridView, [props]);
      _this.generateDaysGrid = function (params) {
        var numDaysInWeek = params.numDaysInWeek,
          maxWeekRows = params.maxWeekRows,
          startIndex = params.startIndex,
          numDaysInMonth = params.numDaysInMonth,
          numDaysInPrevMonth = params.numDaysInPrevMonth;
        var daysGrid = [[]];
        var dayOfMonth = 1;
        var dayNextMonth = 1;
        var lastFilledRow = 0;
        for (var i = 0; i < maxWeekRows; i++) {
          daysGrid[i] = [];
          for (var j = 0; j < numDaysInWeek; j++) {
            if (i === 0) {
              if (j >= startIndex) {
                if (dayOfMonth <= numDaysInMonth) {
                  daysGrid[i].push(_this.renderDayInCurrentMonth(dayOfMonth++));
                }
              } else {
                var key = '' + i + j;
                daysGrid[i].push(_this.props.showDayStragglers ? _this.renderDayStraggler({
                  key: key,
                  day: numDaysInPrevMonth - startIndex + j + 1
                }) : _this.renderEmptyDay(key));
              }
            } else {
              if (dayOfMonth <= numDaysInMonth) {
                lastFilledRow = i;
                daysGrid[i].push(_this.renderDayInCurrentMonth(dayOfMonth++));
              } else {
                if (_this.props.showDayStragglers && i <= lastFilledRow) {
                  daysGrid[i].push(_this.renderDayStraggler({
                    key: '' + i + j,
                    day: dayNextMonth++
                  }));
                }
              }
            }
          }
        }
        return daysGrid;
      };
      _this.initMonthSettings = function (props) {
        var month = props.month,
          year = props.year,
          showDayStragglers = props.showDayStragglers,
          _props$firstDay = props.firstDay,
          firstDay = _props$firstDay === undefined ? 0 : _props$firstDay;
        var numDaysInMonth = _Utils.Utils.getDaysInMonth(month, year);
        var prevMonth, prevMonthYear;
        var numDaysInPrevMonth;
        if (showDayStragglers) {
          prevMonth = month - 1;
          prevMonthYear = year;
          if (prevMonth < 0) {
            prevMonth = 11;
            prevMonthYear--;
          }
          numDaysInPrevMonth = _Utils.Utils.getDaysInMonth(prevMonth, prevMonthYear);
        }
        var firstDayOfMonth = (0, _moment.default)({
          year: year,
          month: month,
          day: 1
        });
        var firstWeekDay = firstDayOfMonth.isoWeekday();
        var startIndex = firstDay > 0 ? (firstWeekDay + _Utils.Utils.FIRST_DAY_OFFSETS[firstDay]) % 7 : firstWeekDay;
        return {
          maxWeekRows: 6,
          numDaysInWeek: 7,
          numDaysInMonth: numDaysInMonth,
          numDaysInPrevMonth: numDaysInPrevMonth,
          firstDayOfMonth: firstDayOfMonth,
          firstWeekDay: firstWeekDay,
          startIndex: startIndex
        };
      };
      var monthSettings = _this.initMonthSettings(props);
      _this.state = {
        monthSettings: monthSettings,
        daysGrid: _this.generateDaysGrid(monthSettings)
      };
      return _this;
    }
    (0, _inherits2.default)(DaysGridView, _Component);
    return (0, _createClass2.default)(DaysGridView, [{
      key: "componentDidUpdate",
      value: function componentDidUpdate(prevProps) {
        var propDiffs = _Utils.Utils.shallowDiff(this.props, prevProps, ['selectedStartDate', 'selectedEndDate']);
        if (propDiffs.length) {
          var monthSettings = this.initMonthSettings(this.props);
          this.setState({
            monthSettings: monthSettings,
            daysGrid: this.generateDaysGrid(monthSettings)
          });
        } else {
          var _this$props = this.props,
            selectedStartDate = _this$props.selectedStartDate,
            selectedEndDate = _this$props.selectedEndDate;
          var prevSelStart = prevProps.selectedStartDate,
            prevSelEnd = prevProps.selectedEndDate;
          var firstDayOfMonth = this.state.monthSettings.firstDayOfMonth;
          var isSelectedDiff = !_Utils.Utils.compareDates(selectedStartDate, prevSelStart, 'day') || !_Utils.Utils.compareDates(selectedEndDate, prevSelEnd, 'day');
          if (isSelectedDiff && (_Utils.Utils.compareDates(selectedStartDate, firstDayOfMonth, 'month') || _Utils.Utils.compareDates(selectedEndDate, firstDayOfMonth, 'month') || _Utils.Utils.compareDates(prevSelStart, firstDayOfMonth, 'month') || _Utils.Utils.compareDates(prevSelEnd, firstDayOfMonth, 'month'))) {
            if (this.props.allowRangeSelection) {
              this.setState({
                daysGrid: this.generateDaysGrid(this.state.monthSettings)
              });
            } else {
              var daysGrid = (0, _toConsumableArray2.default)(this.state.daysGrid);
              var year = this.props.year;
              for (var i = 0; i < daysGrid.length; i++) {
                for (var j = 0; j < daysGrid[i].length; j++) {
                  var _daysGrid$i$j = daysGrid[i][j],
                    month = _daysGrid$i$j.month,
                    day = _daysGrid$i$j.day;
                  if (month === undefined) {
                    continue;
                  }
                  var thisDay = {
                    year: year,
                    month: month,
                    day: day
                  };
                  var isSelected = _Utils.Utils.compareDates(selectedStartDate, thisDay, 'day');
                  var isPrevSelected = _Utils.Utils.compareDates(prevSelStart, thisDay, 'day');
                  if (isSelected || isPrevSelected) {
                    daysGrid[i][j] = this.renderDayInCurrentMonth(day);
                  }
                }
              }
              this.setState({
                daysGrid: daysGrid
              });
            }
          }
        }
      }
    }, {
      key: "renderDayInCurrentMonth",
      value: function renderDayInCurrentMonth(day) {
        return {
          day: day,
          month: this.props.month,
          component: (0, _jsxRuntime.jsx)(_Day.default, Object.assign({
            day: day
          }, this.props), day)
        };
      }
    }, {
      key: "renderEmptyDay",
      value: function renderEmptyDay(key) {
        return {
          component: (0, _jsxRuntime.jsx)(_EmptyDay.default, {
            styles: this.props.styles
          }, 'empty' + key)
        };
      }
    }, {
      key: "renderDayStraggler",
      value: function renderDayStraggler(_ref) {
        var key = _ref.key,
          day = _ref.day;
        return {
          day: day,
          component: (0, _jsxRuntime.jsx)(_Day.default, {
            day: day,
            styles: this.props.styles,
            disabledDates: function disabledDates() {
              return true;
            },
            disabledDatesTextStyle: this.props.disabledDatesTextStyle,
            textStyle: this.props.textStyle
          }, key)
        };
      }
    }, {
      key: "render",
      value: function render() {
        var styles = this.props.styles;
        var daysGrid = this.state.daysGrid;
        var renderedDaysGrid = daysGrid.map(function (weekRow, i) {
          return (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: styles.weekRow,
            children: weekRow.map(function (day) {
              return day.component;
            })
          }, i);
        });
        return (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: styles.daysWrapper,
          children: renderedDaysGrid
        });
      }
    }]);
  }(_react.Component);
  DaysGridView.propTypes = {
    styles: _localPropTypes.stylePropType,
    month: _propTypes.default.number.isRequired,
    year: _propTypes.default.number.isRequired,
    onPressDay: _propTypes.default.func,
    firstDay: _propTypes.default.number,
    selectedDayStyle: _localPropTypes.stylePropType,
    selectedRangeStartStyle: _localPropTypes.stylePropType,
    selectedRangeStyle: _localPropTypes.stylePropType,
    selectedRangeEndStyle: _localPropTypes.stylePropType,
    todayTextStyle: _localPropTypes.stylePropType,
    selectedDayTextStyle: _localPropTypes.stylePropType,
    customDatesStyles: _propTypes.default.oneOfType([_propTypes.default.func, _propTypes.default.arrayOf(_propTypes.default.shape({
      date: _propTypes.default.oneOfType([_propTypes.default.string, _propTypes.default.instanceOf(Date), _propTypes.default.instanceOf(_moment.default)]),
      containerStyle: _localPropTypes.stylePropType,
      style: _localPropTypes.stylePropType,
      textStyle: _localPropTypes.stylePropType
    }))]),
    disabledDates: _propTypes.default.oneOfType([_propTypes.default.array, _propTypes.default.func]),
    disabledDatesTextStyle: _localPropTypes.stylePropType,
    minRangeDuration: _propTypes.default.oneOfType([_propTypes.default.array, _propTypes.default.number]),
    maxRangeDuration: _propTypes.default.oneOfType([_propTypes.default.array, _propTypes.default.number])
  };
