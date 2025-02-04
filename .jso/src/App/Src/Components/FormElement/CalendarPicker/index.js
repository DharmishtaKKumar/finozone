  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var _classCallCheck2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _createClass2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _possibleConstructorReturn2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[3]));
  var _getPrototypeOf2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[4]));
  var _inherits2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[6]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[7]);
  var _makeStyles = _$$_REQUIRE(_dependencyMap[8]);
  var _Utils = _$$_REQUIRE(_dependencyMap[9]);
  var _HeaderControls = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[10]));
  var _Weekdays = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[11]));
  var _DaysGridView = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[12]));
  var _MonthSelector = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[13]));
  var _YearSelector = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[14]));
  var _Scroller = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[15]));
  var _moment = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[16]));
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[17]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function _callSuper(t, o, e) { return o = (0, _getPrototypeOf2.default)(o), (0, _possibleConstructorReturn2.default)(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], (0, _getPrototypeOf2.default)(t).constructor) : o.apply(t, e)); }
  function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
  var CalendarPicker = exports.default = function (_Component) {
    function CalendarPicker(_props) {
      var _this;
      (0, _classCallCheck2.default)(this, CalendarPicker);
      _this = _callSuper(this, CalendarPicker, [_props]);
      _this.updateScaledStyles = function (props) {
        var scaleFactor = props.scaleFactor,
          selectedDayColor = props.selectedDayColor,
          selectedDayTextColor = props.selectedDayTextColor,
          todayBackgroundColor = props.todayBackgroundColor,
          width = props.width,
          height = props.height,
          dayShape = props.dayShape;
        var containerWidth = width ? width : _reactNative.Dimensions.get('window').width;
        var containerHeight = height ? height : _reactNative.Dimensions.get('window').height;
        return {
          styles: (0, _makeStyles.makeStyles)({
            containerWidth: containerWidth,
            containerHeight: containerHeight,
            scaleFactor: scaleFactor,
            selectedDayColor: selectedDayColor,
            selectedDayTextColor: selectedDayTextColor,
            todayBackgroundColor: todayBackgroundColor,
            dayShape: dayShape
          })
        };
      };
      _this.updateMonthYear = function () {
        var initialDate = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : _this.props.initialDate;
        var updateState = arguments.length > 1 ? arguments[1] : undefined;
        var newState = {
          currentMonth: parseInt((0, _moment.default)(initialDate).month()),
          currentYear: parseInt((0, _moment.default)(initialDate).year())
        };
        if (updateState) {
          _this.setState(newState);
        }
        return newState;
      };
      _this.updateDisabledDates = function () {
        var _disabledDates = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [];
        var disabledDates = [];
        if (_disabledDates) {
          if (Array.isArray(_disabledDates)) {
            _disabledDates.map(function (date) {
              var thisDate = (0, _moment.default)(date);
              thisDate.set({
                hour: 12,
                minute: 0,
                second: 0,
                millisecond: 0
              });
              disabledDates.push(thisDate.valueOf());
            });
          } else if (_disabledDates instanceof Function) {
            disabledDates = _disabledDates;
          }
        }
        return {
          disabledDates: disabledDates
        };
      };
      _this.updateMinMaxRanges = function (_minRangeDuration, _maxRangeDuration) {
        var minRangeDuration = [];
        var maxRangeDuration = [];
        if (_minRangeDuration) {
          if (Array.isArray(_minRangeDuration)) {
            _minRangeDuration.map(function (mrd) {
              var thisDate = (0, _moment.default)(mrd.date);
              thisDate.set({
                hour: 12,
                minute: 0,
                second: 0,
                millisecond: 0
              });
              minRangeDuration.push({
                date: thisDate.valueOf(),
                minDuration: mrd.minDuration
              });
            });
          } else {
            minRangeDuration = _minRangeDuration;
          }
        }
        if (_maxRangeDuration) {
          if (Array.isArray(_maxRangeDuration)) {
            _maxRangeDuration.map(function (mrd) {
              var thisDate = (0, _moment.default)(mrd.date);
              thisDate.set({
                hour: 12,
                minute: 0,
                second: 0,
                millisecond: 0
              });
              maxRangeDuration.push({
                date: thisDate.valueOf(),
                maxDuration: mrd.maxDuration
              });
            });
          } else {
            maxRangeDuration = _maxRangeDuration;
          }
        }
        return {
          minRangeDuration: minRangeDuration,
          maxRangeDuration: maxRangeDuration
        };
      };
      _this.handleOnPressDay = function (_ref) {
        var year = _ref.year,
          month = _ref.month,
          day = _ref.day;
        var _this$state = _this.state,
          prevSelectedStartDate = _this$state.selectedStartDate,
          prevSelectedEndDate = _this$state.selectedEndDate;
        var _this$props = _this.props,
          allowRangeSelection = _this$props.allowRangeSelection,
          allowBackwardRangeSelect = _this$props.allowBackwardRangeSelect,
          enableDateChange = _this$props.enableDateChange,
          onDateChange = _this$props.onDateChange;
        if (!enableDateChange) {
          return;
        }
        var date = (0, _moment.default)({
          year: year,
          month: month,
          day: day,
          hour: 12
        });
        if (allowRangeSelection && prevSelectedStartDate && !prevSelectedEndDate) {
          if (date.isSameOrAfter(prevSelectedStartDate, 'day')) {
            var selectedStartDate = prevSelectedStartDate;
            var selectedEndDate = date;
            _this.setState({
              selectedEndDate: selectedEndDate,
              renderMonthParams: _this.createMonthProps(Object.assign({}, _this.state, {
                selectedStartDate: selectedStartDate,
                selectedEndDate: selectedEndDate
              }))
            });
            onDateChange(date, _Utils.Utils.END_DATE);
          } else if (allowBackwardRangeSelect) {
            var _selectedEndDate = prevSelectedStartDate.clone();
            var _selectedStartDate = date;
            _this.setState({
              selectedStartDate: _selectedStartDate,
              selectedEndDate: _selectedEndDate,
              renderMonthParams: _this.createMonthProps(Object.assign({}, _this.state, {
                selectedStartDate: _selectedStartDate,
                selectedEndDate: _selectedEndDate
              }))
            }, function () {
              onDateChange(_this.state.selectedStartDate, _Utils.Utils.START_DATE);
              onDateChange(_this.state.selectedEndDate, _Utils.Utils.END_DATE);
            });
          }
        } else {
          var syncEndDate = !!prevSelectedEndDate;
          var _selectedStartDate2 = date;
          var _selectedEndDate2 = null;
          _this.setState({
            selectedStartDate: _selectedStartDate2,
            selectedEndDate: _selectedEndDate2,
            renderMonthParams: _this.createMonthProps(Object.assign({}, _this.state, {
              selectedStartDate: _selectedStartDate2,
              selectedEndDate: _selectedEndDate2
            }))
          }, function () {
            onDateChange(_this.state.selectedStartDate, _Utils.Utils.START_DATE);
            if (syncEndDate) {
              onDateChange(null, _Utils.Utils.END_DATE);
            }
          });
        }
      };
      _this.handleOnPressPrevious = function () {
        var _this$state2 = _this.state,
          currentMonth = _this$state2.currentMonth,
          currentYear = _this$state2.currentYear;
        var previousMonth = currentMonth - 1;
        var year = currentYear;
        if (previousMonth < 0) {
          previousMonth = 11;
          year--;
        }
        var scrollFinisher = _this.props.scrollable && _this.scroller.scrollLeft;
        _this.handleOnPressFinisher({
          year: year,
          month: previousMonth,
          scrollFinisher: scrollFinisher
        });
      };
      _this.handleOnPressNext = function () {
        var _this$state3 = _this.state,
          currentMonth = _this$state3.currentMonth,
          currentYear = _this$state3.currentYear;
        var nextMonth = currentMonth + 1;
        var year = currentYear;
        if (nextMonth > 11) {
          nextMonth = 0;
          year++;
        }
        var scrollFinisher = _this.props.scrollable && _this.scroller.scrollRight;
        _this.handleOnPressFinisher({
          year: year,
          month: nextMonth,
          scrollFinisher: scrollFinisher
        });
      };
      _this.handleOnPressFinisher = function (_ref2) {
        var year = _ref2.year,
          month = _ref2.month,
          scrollFinisher = _ref2.scrollFinisher,
          extraState = _ref2.extraState;
        if (scrollFinisher) {
          scrollFinisher();
        } else {
          var currentMonth = parseInt(month);
          var currentYear = parseInt(year);
          var renderMonthParams = extraState || {
            renderMonthParams: Object.assign({}, _this.state.renderMonthParams, {
              month: month,
              year: year
            })
          };
          _this.setState(Object.assign({
            currentMonth: currentMonth,
            currentYear: currentYear
          }, renderMonthParams));
        }
        var currentMonthYear = (0, _moment.default)({
          year: year,
          month: month,
          hour: 12
        });
        _this.props.onMonthChange && _this.props.onMonthChange(currentMonthYear);
      };
      _this.handleOnPressYear = function () {
        _this.setState({
          currentView: 'years'
        });
      };
      _this.handleOnPressMonth = function () {
        _this.setState({
          currentView: 'months'
        });
      };
      _this.handleOnSelectMonthYear = function (_ref3) {
        var month = _ref3.month,
          year = _ref3.year;
        var currentYear = year;
        var currentMonth = month;
        var scrollableState = _this.props.scrollable ? Object.assign({}, _this.createMonths(_this.props, {
          currentYear: currentYear,
          currentMonth: currentMonth
        })) : {};
        var extraState = Object.assign({
          renderMonthParams: Object.assign({}, _this.state.renderMonthParams, {
            month: month,
            year: year
          }),
          currentView: 'days'
        }, scrollableState);
        _this.handleOnPressFinisher({
          month: month,
          year: year,
          extraState: extraState
        });
      };
      _this.resetSelections = function () {
        _this.setState(function (state) {
          return {
            selectedStartDate: null,
            selectedEndDate: null,
            renderMonthParams: Object.assign({}, state.renderMonthParams, {
              selectedStartDate: null,
              selectedEndDate: null
            })
          };
        });
      };
      _this.createMonthProps = function (state) {
        return {
          onPressDay: _this.handleOnPressDay,
          month: state.currentMonth,
          year: state.currentYear,
          styles: state.styles,
          disabledDates: state.disabledDates,
          minDate: state.minDate,
          maxDate: state.maxDate,
          minRangeDuration: state.minRangeDuration,
          maxRangeDuration: state.maxRangeDuration,
          selectedStartDate: state.selectedStartDate,
          selectedEndDate: state.selectedEndDate,
          enableDateChange: _this.props.enableDateChange,
          firstDay: _this.props.startFromMonday ? 1 : _this.props.firstDay,
          allowRangeSelection: _this.props.allowRangeSelection,
          allowBackwardRangeSelect: _this.props.allowBackwardRangeSelect,
          showDayStragglers: _this.props.showDayStragglers,
          disabledDatesTextStyle: _this.props.disabledDatesTextStyle,
          textStyle: _this.props.textStyle,
          todayTextStyle: _this.props.todayTextStyle,
          selectedDayTextStyle: _this.props.selectedDayTextStyle,
          selectedRangeStartTextStyle: _this.props.selectedRangeStartTextStyle,
          selectedRangeEndTextStyle: _this.props.selectedRangeEndTextStyle,
          selectedDayStyle: _this.props.selectedDayStyle,
          selectedDisabledDatesTextStyle: _this.props.selectedDisabledDatesTextStyle,
          selectedRangeStartStyle: _this.props.selectedRangeStartStyle,
          selectedRangeStyle: _this.props.selectedRangeStyle,
          selectedRangeEndStyle: _this.props.selectedRangeEndStyle,
          customDatesStyles: _this.props.customDatesStyles
        };
      };
      _this.createMonths = function (props, _ref4) {
        var currentMonth = _ref4.currentMonth,
          currentYear = _ref4.currentYear;
        if (!props.scrollable) {
          return [];
        }
        var initialDate = props.initialDate,
          minDate = props.minDate,
          maxDate = props.maxDate,
          restrictMonthNavigation = props.restrictMonthNavigation;
        var monthsList = [];
        var numMonths = _this.numMonthsScroll;
        var initialScrollerIndex = 0;
        var _initialDate = Number.isInteger(currentMonth) && Number.isInteger(currentYear) && (0, _moment.default)({
          year: currentYear,
          month: currentMonth,
          hour: 12
        });
        _initialDate = _initialDate || initialDate;
        var firstScrollerMonth = _initialDate.clone().subtract(numMonths / 2, 'months');
        if (minDate && restrictMonthNavigation && firstScrollerMonth.isBefore(minDate, 'month')) {
          firstScrollerMonth = (0, _moment.default)(minDate);
        }
        for (var i = 0; i < numMonths; i++) {
          var month = firstScrollerMonth.clone().add(i, 'months');
          if (maxDate && restrictMonthNavigation && month.isAfter(maxDate, 'month')) {
            break;
          }
          if (month.isSame(_initialDate, 'month')) {
            initialScrollerIndex = i;
          }
          monthsList.push(month);
        }
        return {
          monthsList: monthsList,
          initialScrollerIndex: initialScrollerIndex
        };
      };
      _this.numMonthsScroll = 60;
      _this.state = Object.assign({
        currentMonth: null,
        currentYear: null,
        currentView: _props.initialView || 'days',
        selectedStartDate: _props.selectedStartDate && (0, _moment.default)(_props.selectedStartDate),
        selectedEndDate: _props.selectedEndDate && (0, _moment.default)(_props.selectedEndDate),
        minDate: _props.minDate && (0, _moment.default)(_props.minDate),
        maxDate: _props.maxDate && (0, _moment.default)(_props.maxDate),
        styles: {}
      }, _this.updateScaledStyles(_props), _this.updateMonthYear(_props.initialDate), _this.updateDisabledDates(_props.disabledDates), _this.updateMinMaxRanges(_props.minRangeDuration, _props.maxRangeDuration), _this.createMonths(_props, {}));
      _this.state.renderMonthParams = _this.createMonthProps(_this.state);
      return _this;
    }
    (0, _inherits2.default)(CalendarPicker, _Component);
    return (0, _createClass2.default)(CalendarPicker, [{
      key: "componentDidUpdate",
      value: function componentDidUpdate(prevProps) {
        var doStateUpdate = false;
        var newStyles = {};
        if (prevProps.width !== this.props.width || prevProps.height !== this.props.height) {
          newStyles = this.updateScaledStyles(this.props);
          doStateUpdate = true;
        }
        var newMonthYear = {};
        if (!(0, _moment.default)(prevProps.initialDate).isSame(this.props.initialDate, 'day')) {
          newMonthYear = this.updateMonthYear(this.props.initialDate);
          doStateUpdate = true;
        }
        var selectedDateRanges = {};
        var _this$props2 = this.props,
          selectedStartDate = _this$props2.selectedStartDate,
          selectedEndDate = _this$props2.selectedEndDate;
        if (selectedStartDate !== prevProps.selectedStartDate || selectedEndDate !== prevProps.selectedEndDate) {
          selectedDateRanges = {
            selectedStartDate: selectedStartDate && (0, _moment.default)(selectedStartDate),
            selectedEndDate: selectedEndDate && (0, _moment.default)(selectedEndDate)
          };
          doStateUpdate = true;
        }
        var disabledDates = {};
        if (prevProps.disabledDates !== this.props.disabledDates) {
          disabledDates = this.updateDisabledDates(this.props.disabledDates);
          doStateUpdate = true;
        }
        var rangeDurations = {};
        if (prevProps.minRangeDuration !== this.props.minRangeDuration || prevProps.maxRangeDuration !== this.props.maxRangeDuration) {
          var _this$props3 = this.props,
            minRangeDuration = _this$props3.minRangeDuration,
            maxRangeDuration = _this$props3.maxRangeDuration;
          rangeDurations = this.updateMinMaxRanges(minRangeDuration, maxRangeDuration);
          doStateUpdate = true;
        }
        var minMaxDates = {};
        if (prevProps.minDate !== this.props.minDate || prevProps.minDate !== this.props.minDate) {
          minMaxDates.minDate = this.props.minDate && (0, _moment.default)(this.props.minDate);
          minMaxDates.maxDate = this.props.maxDate && (0, _moment.default)(this.props.maxDate);
          doStateUpdate = true;
        }
        if (prevProps.customDatesStyles !== this.props.customDatesStyles) {
          doStateUpdate = true;
        }
        if (doStateUpdate) {
          var newState = Object.assign({}, newStyles, newMonthYear, selectedDateRanges, disabledDates, rangeDurations, minMaxDates);
          var renderMonthParams = {};
          var _state = Object.assign({}, this.state, newState);
          renderMonthParams = this.createMonthProps(_state);
          this.setState(Object.assign({}, newState, {
            renderMonthParams: renderMonthParams
          }));
        }
      }
    }, {
      key: "renderMonth",
      value: function renderMonth(props) {
        return (0, _jsxRuntime.jsx)(_DaysGridView.default, Object.assign({}, props));
      }
    }, {
      key: "render",
      value: function render() {
        var _this2 = this;
        var _this$state4 = this.state,
          currentView = _this$state4.currentView,
          currentMonth = _this$state4.currentMonth,
          currentYear = _this$state4.currentYear,
          minDate = _this$state4.minDate,
          maxDate = _this$state4.maxDate,
          styles = _this$state4.styles,
          monthsList = _this$state4.monthsList,
          renderMonthParams = _this$state4.renderMonthParams,
          initialScrollerIndex = _this$state4.initialScrollerIndex;
        var _this$props4 = this.props,
          startFromMonday = _this$props4.startFromMonday,
          firstDay = _this$props4.firstDay,
          initialDate = _this$props4.initialDate,
          weekdays = _this$props4.weekdays,
          months = _this$props4.months,
          previousComponent = _this$props4.previousComponent,
          nextComponent = _this$props4.nextComponent,
          previousTitle = _this$props4.previousTitle,
          nextTitle = _this$props4.nextTitle,
          previousTitleStyle = _this$props4.previousTitleStyle,
          nextTitleStyle = _this$props4.nextTitleStyle,
          monthTitleStyle = _this$props4.monthTitleStyle,
          yearTitleStyle = _this$props4.yearTitleStyle,
          textStyle = _this$props4.textStyle,
          restrictMonthNavigation = _this$props4.restrictMonthNavigation,
          headingLevel = _this$props4.headingLevel,
          dayLabelsWrapper = _this$props4.dayLabelsWrapper,
          customDayHeaderStyles = _this$props4.customDayHeaderStyles,
          selectMonthTitle = _this$props4.selectMonthTitle,
          selectYearTitle = _this$props4.selectYearTitle,
          monthYearHeaderWrapperStyle = _this$props4.monthYearHeaderWrapperStyle,
          headerWrapperStyle = _this$props4.headerWrapperStyle,
          onMonthChange = _this$props4.onMonthChange,
          scrollable = _this$props4.scrollable,
          horizontal = _this$props4.horizontal;
        var content;
        switch (currentView) {
          case 'months':
            content = (0, _jsxRuntime.jsx)(_MonthSelector.default, {
              styles: styles,
              textStyle: textStyle,
              title: selectMonthTitle,
              currentYear: currentYear,
              months: months,
              minDate: minDate,
              maxDate: maxDate,
              onSelectMonth: this.handleOnSelectMonthYear,
              headingLevel: headingLevel
            });
            break;
          case 'years':
            content = (0, _jsxRuntime.jsx)(_YearSelector.default, {
              styles: styles,
              textStyle: textStyle,
              title: selectYearTitle,
              initialDate: (0, _moment.default)(initialDate),
              currentMonth: currentMonth,
              currentYear: currentYear,
              minDate: minDate,
              maxDate: maxDate,
              restrictNavigation: restrictMonthNavigation,
              previousComponent: previousComponent,
              nextComponent: nextComponent,
              previousTitle: previousTitle,
              nextTitle: nextTitle,
              previousTitleStyle: previousTitleStyle,
              nextTitleStyle: nextTitleStyle,
              onSelectYear: this.handleOnSelectMonthYear,
              headingLevel: headingLevel
            });
            break;
          default:
            content = (0, _jsxRuntime.jsxs)(_reactNative.View, {
              styles: styles.calendar,
              children: [(0, _jsxRuntime.jsx)(_HeaderControls.default, {
                styles: styles,
                currentMonth: currentMonth,
                currentYear: currentYear,
                initialDate: (0, _moment.default)(initialDate),
                onPressPrevious: this.handleOnPressPrevious,
                onPressNext: this.handleOnPressNext,
                onPressMonth: this.handleOnPressMonth,
                onPressYear: this.handleOnPressYear,
                months: months,
                previousComponent: previousComponent,
                nextComponent: nextComponent,
                previousTitle: previousTitle,
                nextTitle: nextTitle,
                previousTitleStyle: previousTitleStyle,
                nextTitleStyle: nextTitleStyle,
                monthTitleStyle: monthTitleStyle,
                yearTitleStyle: yearTitleStyle,
                textStyle: textStyle,
                restrictMonthNavigation: restrictMonthNavigation,
                minDate: minDate,
                maxDate: maxDate,
                headingLevel: headingLevel,
                monthYearHeaderWrapperStyle: monthYearHeaderWrapperStyle,
                headerWrapperStyle: headerWrapperStyle
              }), (0, _jsxRuntime.jsx)(_Weekdays.default, {
                styles: styles,
                firstDay: startFromMonday ? 1 : firstDay,
                currentMonth: currentMonth,
                currentYear: currentYear,
                weekdays: weekdays,
                textStyle: textStyle,
                dayLabelsWrapper: dayLabelsWrapper,
                customDayHeaderStyles: customDayHeaderStyles
              }), scrollable ? (0, _jsxRuntime.jsx)(_Scroller.default, {
                ref: function ref(scroller) {
                  return _this2.scroller = scroller;
                },
                data: monthsList,
                renderMonth: this.renderMonth,
                renderMonthParams: renderMonthParams,
                maxSimultaneousMonths: this.numMonthsScroll,
                initialRenderIndex: initialScrollerIndex,
                minDate: minDate,
                maxDate: maxDate,
                restrictMonthNavigation: restrictMonthNavigation,
                updateMonthYear: this.updateMonthYear,
                onMonthChange: onMonthChange,
                horizontal: horizontal
              }) : this.renderMonth(renderMonthParams)]
            });
        }
        return content;
      }
    }]);
  }(_react.Component);
  CalendarPicker.defaultProps = {
    initialDate: (0, _moment.default)(),
    scaleFactor: 375,
    scrollable: false,
    onDateChange: function onDateChange() {},
    enableDateChange: true,
    headingLevel: 1,
    sundayColor: '#FFFFFF',
    customDatesStyles: [],
    previousTitle: 'Previous',
    nextTitle: 'Next',
    selectMonthTitle: 'Select Month in ',
    selectYearTitle: 'Select Year',
    horizontal: true,
    selectedDayStyle: null,
    selectedRangeStartStyle: null,
    selectedRangeEndStyle: null,
    selectedRangeStyle: null
  };
