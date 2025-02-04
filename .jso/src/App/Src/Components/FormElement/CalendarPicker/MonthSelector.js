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
  var _MonthsGridView = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[8]));
  var _MonthsHeader = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[9]));
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[10]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function _callSuper(t, o, e) { return o = (0, _getPrototypeOf2.default)(o), (0, _possibleConstructorReturn2.default)(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], (0, _getPrototypeOf2.default)(t).constructor) : o.apply(t, e)); }
  function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
  var MonthSelector = exports.default = function (_Component) {
    function MonthSelector(props) {
      var _this;
      (0, _classCallCheck2.default)(this, MonthSelector);
      _this = _callSuper(this, MonthSelector, [props]);
      _this.state = {
        currentYear: props.currentYear
      };
      return _this;
    }
    (0, _inherits2.default)(MonthSelector, _Component);
    return (0, _createClass2.default)(MonthSelector, [{
      key: "render",
      value: function render() {
        var _this$props = this.props,
          styles = _this$props.styles,
          textStyle = _this$props.textStyle,
          title = _this$props.title,
          headingLevel = _this$props.headingLevel,
          currentYear = _this$props.currentYear,
          months = _this$props.months,
          minDate = _this$props.minDate,
          maxDate = _this$props.maxDate,
          onSelectMonth = _this$props.onSelectMonth;
        return (0, _jsxRuntime.jsxs)(_reactNative.View, {
          styles: styles.calendar,
          children: [(0, _jsxRuntime.jsx)(_MonthsHeader.default, {
            styles: styles,
            textStyle: textStyle,
            title: title + currentYear,
            headingLevel: headingLevel
          }), (0, _jsxRuntime.jsx)(_MonthsGridView.default, {
            styles: styles,
            textStyle: textStyle,
            currentYear: currentYear,
            months: months,
            minDate: minDate,
            maxDate: maxDate,
            onSelectMonth: onSelectMonth
          })]
        });
      }
    }]);
  }(_react.Component);
