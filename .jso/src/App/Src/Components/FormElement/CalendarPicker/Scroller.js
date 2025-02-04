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
  var _propTypes = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[8]));
  var _recyclerlistview = _$$_REQUIRE(_dependencyMap[9]);
  var _moment = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[10]));
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[11]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function _callSuper(t, o, e) { return o = (0, _getPrototypeOf2.default)(o), (0, _possibleConstructorReturn2.default)(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], (0, _getPrototypeOf2.default)(t).constructor) : o.apply(t, e)); }
  function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
  var CalendarScroller = exports.default = function (_Component) {
    function CalendarScroller(props) {
      var _this;
      (0, _classCallCheck2.default)(this, CalendarScroller);
      _this = _callSuper(this, CalendarScroller, [props]);
      _this.goToDate = function (date, delay) {
        var data = _this.state.data;
        var _loop = function _loop(i) {
          if (data[i].isSame(date, 'month')) {
            if (delay) {
              setTimeout(function () {
                return _this.rlv && _this.rlv.scrollToIndex(i, false);
              }, delay);
            } else {
              _this.rlv && _this.rlv.scrollToIndex(i, false);
            }
            return 1;
          }
        };
        for (var i = 0; i < data.length; i++) {
          if (_loop(i)) break;
        }
      };
      _this.scrollLeft = function () {
        var _this$state = _this.state,
          currentIndex = _this$state.currentIndex,
          numVisibleItems = _this$state.numVisibleItems;
        if (currentIndex === 0) {
          return;
        }
        var newIndex = Math.max(currentIndex - numVisibleItems, 0);
        _this.rlv && _this.rlv.scrollToIndex(newIndex, true);
      };
      _this.scrollRight = function () {
        var _this$state2 = _this.state,
          currentIndex = _this$state2.currentIndex,
          numVisibleItems = _this$state2.numVisibleItems,
          numMonths = _this$state2.numMonths;
        var newIndex = Math.min(currentIndex + numVisibleItems, numMonths - 1);
        _this.rlv && _this.rlv.scrollToIndex(newIndex, true);
      };
      _this.shiftMonthsForward = function (currentMonth) {
        _this.shiftMonths(currentMonth, _this.state.numMonths / 3);
      };
      _this.shiftMonthsBackward = function (currentMonth) {
        _this.shiftMonths(currentMonth, _this.state.numMonths * 2 / 3);
      };
      _this.shiftMonths = function (currentMonth, offset) {
        var prevVisMonth = currentMonth.clone();
        var newStartMonth = prevVisMonth.clone().subtract(Math.floor(offset), 'months');
        _this.updateMonths(prevVisMonth, newStartMonth);
      };
      _this.updateMonths = function (prevVisMonth, newStartMonth) {
        if (_this.shifting) {
          return;
        }
        var _this$props = _this.props,
          minDate = _this$props.minDate,
          maxDate = _this$props.maxDate,
          restrictMonthNavigation = _this$props.restrictMonthNavigation;
        var data = [];
        var _newStartMonth = newStartMonth;
        if (minDate && restrictMonthNavigation && newStartMonth.isBefore(minDate, 'month')) {
          _newStartMonth = (0, _moment.default)(minDate);
        }
        for (var i = 0; i < _this.state.numMonths; i++) {
          var date = _newStartMonth.clone().add(i, 'months');
          if (maxDate && restrictMonthNavigation && date.isAfter(maxDate, 'month')) {
            break;
          }
          data.push(date);
        }
        if (data.length < _this.props.maxSimultaneousMonths) {
          return;
        }
        var _loop2 = function _loop2(_i) {
          if (data[_i].isSame(prevVisMonth, 'month')) {
            _this.shifting = true;
            _this.rlv && _this.rlv.scrollToIndex(_i, false);
            setTimeout(function () {
              _this.rlv && _this.rlv.scrollToIndex(_i, false);
              _this.shifting = false;
            }, 800);
            return 1;
          }
        };
        for (var _i = 0; _i < data.length; _i++) {
          if (_loop2(_i)) break;
        }
        _this.setState({
          data: data,
          dataProvider: _this.dataProvider.cloneWithRows(data)
        });
      };
      _this.onVisibleIndicesChanged = function (all, now) {
        var _this$state3 = _this.state,
          data = _this$state3.data,
          numMonths = _this$state3.numMonths,
          _currentMonth = _this$state3.currentMonth;
        var _this$props2 = _this.props,
          updateMonthYear = _this$props2.updateMonthYear,
          onMonthChange = _this$props2.onMonthChange;
        var currentIndex = now[0] || all[0];
        var currentMonth = data[currentIndex];
        if (!_currentMonth || !_currentMonth.isSame(currentMonth, 'month')) {
          var currMonth = currentMonth && currentMonth.clone();
          onMonthChange && onMonthChange(currMonth);
        }
        updateMonthYear && updateMonthYear(currentMonth, true);
        if (currentIndex === 0) {
          _this.shiftMonthsBackward(currentMonth);
        } else if (currentIndex > numMonths - 3) {
          _this.shiftMonthsForward(currentMonth);
        }
        _this.setState({
          currentMonth: currentMonth,
          currentIndex: currentIndex
        });
      };
      _this.onLayout = function (event) {
        var containerWidth = event.nativeEvent.layout.width;
        _this.setState(Object.assign({
          numVisibleItems: Math.floor(containerWidth / _this.state.itemWidth)
        }, _this.updateLayout(_this.props.renderMonthParams.styles)));
      };
      _this.rowRenderer = function (type, rowMonth, i, extState) {
        var _this$props3 = _this.props,
          updateMonthYear = _this$props3.updateMonthYear,
          renderMonth = _this$props3.renderMonth;
        var _updateMonthYear = updateMonthYear(rowMonth),
          month = _updateMonthYear.currentMonth,
          year = _updateMonthYear.currentYear;
        return renderMonth && renderMonth(Object.assign({}, extState, {
          month: month,
          year: year
        }));
      };
      _this.updateLayout = function (dims) {
        var itemWidth = dims.containerWidth;
        var itemHeight = dims.containerHeight;
        if (dims.dayWrapper && dims.dayWrapper.height) {
          itemHeight = dims.dayWrapper.height * 6;
        }
        var layoutProvider = new _recyclerlistview.LayoutProvider(function () {
          return 0;
        }, function (type, dim) {
          dim.width = itemWidth;
          dim.height = itemHeight;
        });
        return {
          layoutProvider: layoutProvider,
          itemHeight: itemHeight,
          itemWidth: itemWidth
        };
      };
      _this.dataProvider = new _recyclerlistview.DataProvider(function (r1, r2) {
        return r1 !== r2;
      });
      _this.updateMonthsData = function (data) {
        return {
          data: data,
          numMonths: data.length,
          dataProvider: _this.dataProvider.cloneWithRows(data)
        };
      };
      _this.state = Object.assign({}, _this.updateLayout(props.renderMonthParams.styles), _this.updateMonthsData(props.data), {
        numVisibleItems: 1
      });
      return _this;
    }
    (0, _inherits2.default)(CalendarScroller, _Component);
    return (0, _createClass2.default)(CalendarScroller, [{
      key: "shouldComponentUpdate",
      value: function shouldComponentUpdate(prevProps, prevState) {
        return this.state.data !== prevState.data || this.state.itemHeight !== prevState.itemHeight || this.state.itemWidth !== prevState.itemWidth || this.props.renderMonthParams !== prevProps.renderMonthParams;
      }
    }, {
      key: "componentDidUpdate",
      value: function componentDidUpdate(prevProps) {
        var newState = {};
        var updateState = false;
        if (this.props.renderMonthParams.styles !== prevProps.renderMonthParams.styles) {
          updateState = true;
          newState = this.updateLayout(this.props.renderMonthParams.styles);
        }
        if (this.props.data !== prevProps.data) {
          updateState = true;
          newState = Object.assign({}, newState, this.updateMonthsData(this.props.data));
        }
        if (_reactNative.Platform.OS === 'android' && this.props.renderMonthParams.selectedStartDate !== prevProps.renderMonthParams.selectedStartDate) {
          this.goToDate(this.props.renderMonthParams.selectedStartDate, 100);
        }
        if (updateState) {
          this.setState(newState);
        }
      }
    }, {
      key: "render",
      value: function render() {
        var _this2 = this;
        var _this$state4 = this.state,
          data = _this$state4.data,
          numMonths = _this$state4.numMonths,
          height = _this$state4.itemHeight,
          width = _this$state4.itemWidth,
          layoutProvider = _this$state4.layoutProvider,
          dataProvider = _this$state4.dataProvider;
        if (!data || numMonths === 0 || !height) {
          return null;
        }
        return (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: {
            width: width,
            height: height
          },
          onLayout: this.onLayout,
          children: (0, _jsxRuntime.jsx)(_recyclerlistview.RecyclerListView, {
            ref: function ref(rlv) {
              return _this2.rlv = rlv;
            },
            layoutProvider: layoutProvider,
            dataProvider: dataProvider,
            rowRenderer: this.rowRenderer,
            extendedState: this.props.renderMonthParams,
            initialRenderIndex: this.props.initialRenderIndex,
            onVisibleIndicesChanged: this.onVisibleIndicesChanged,
            isHorizontal: this.props.horizontal,
            scrollViewProps: {
              showsHorizontalScrollIndicator: false,
              snapToInterval: this.props.horizontal ? width : height
            }
          })
        });
      }
    }]);
  }(_react.Component);
  CalendarScroller.propTypes = {
    data: _propTypes.default.array.isRequired,
    initialRenderIndex: _propTypes.default.number,
    renderMonth: _propTypes.default.func,
    renderMonthParams: _propTypes.default.object.isRequired,
    minDate: _propTypes.default.any,
    maxDate: _propTypes.default.any,
    maxSimultaneousMonths: _propTypes.default.number,
    horizontal: _propTypes.default.bool,
    updateMonthYear: _propTypes.default.func,
    onMonthChange: _propTypes.default.func
  };
  CalendarScroller.defaultProps = {
    data: [],
    renderMonthParams: {
      styles: {}
    }
  };
