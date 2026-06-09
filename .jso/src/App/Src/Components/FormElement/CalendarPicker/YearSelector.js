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
  var _YearsGridView = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[8]));
  var _YearsHeader = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[9]));
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[10]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  function _callSuper(t, o, e) { return o = (0, _getPrototypeOf2.default)(o), (0, _possibleConstructorReturn2.default)(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], (0, _getPrototypeOf2.default)(t).constructor) : o.apply(t, e)); }
  function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
  var YearSelector = exports.default = function (_Component) {
    function YearSelector(props) {
      var _this;
      (0, _classCallCheck2.default)(this, YearSelector);
      _this = _callSuper(this, YearSelector, [props]);
      _this.handleOnYearViewPrevious = function () {
        _this.setState({
          initialYear: parseInt(Math.max(_this.state.initialYear - 25, 0))
        });
      };
      _this.handleOnYearViewNext = function () {
        _this.setState({
          initialYear: parseInt(_this.state.initialYear + 25)
        });
      };
      _this.state = {
        initialYear: props.currentYear
      };
      return _this;
    }
    (0, _inherits2.default)(YearSelector, _Component);
    return (0, _createClass2.default)(YearSelector, [{
      key: "render",
      value: function render() {
        var _this$props = this.props,
          styles = _this$props.styles,
          textStyle = _this$props.textStyle,
          title = _this$props.title,
          initialDate = _this$props.initialDate,
          currentMonth = _this$props.currentMonth,
          currentYear = _this$props.currentYear,
          minDate = _this$props.minDate,
          maxDate = _this$props.maxDate,
          restrictNavigation = _this$props.restrictNavigation,
          previousComponent = _this$props.previousComponent,
          nextComponent = _this$props.nextComponent,
          previousTitle = _this$props.previousTitle,
          nextTitle = _this$props.nextTitle,
          previousTitleStyle = _this$props.previousTitleStyle,
          nextTitleStyle = _this$props.nextTitleStyle,
          headingLevel = _this$props.headingLevel,
          onSelectYear = _this$props.onSelectYear;
        return (0, _jsxRuntime.jsxs)(_reactNative.View, {
          styles: styles.calendar,
          children: [(0, _jsxRuntime.jsx)(_YearsHeader.default, {
            styles: styles,
            textStyle: textStyle,
            title: title,
            headingLevel: headingLevel,
            initialDate: initialDate,
            minDate: minDate,
            maxDate: maxDate,
            restrictNavigation: restrictNavigation,
            year: this.state.initialYear,
            previousComponent: previousComponent,
            nextComponent: nextComponent,
            previousTitle: previousTitle,
            nextTitle: nextTitle,
            previousTitleStyle: previousTitleStyle,
            nextTitleStyle: nextTitleStyle,
            onYearViewPrevious: this.handleOnYearViewPrevious,
            onYearViewNext: this.handleOnYearViewNext
          }), (0, _jsxRuntime.jsx)(_YearsGridView.default, {
            intialYear: this.state.initialYear,
            currentMonth: currentMonth,
            currentYear: currentYear,
            styles: styles,
            onSelectYear: onSelectYear,
            minDate: minDate,
            maxDate: maxDate,
            textStyle: textStyle
          })]
        });
      }
    }]);
  }(_react.Component);
