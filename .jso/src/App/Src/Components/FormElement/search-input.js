  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = SearchTextInput;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _reactNativeAutocompleteInput = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[4]));
  var _Theme = _$$_REQUIRE(_dependencyMap[5]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[6]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  function SearchTextInput(props) {
    var _useState = (0, _react.useState)(props.list),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      fundsData = _useState2[0],
      setFundsData = _useState2[1];
    (0, _react.useEffect)(function () {
      setFundsData(props.list);
    }, [props.list]);
    var _handleQuery = function _handleQuery(val) {
      props.onChange(val);
    };
    var _handleFund = function _handleFund(id) {
      props.onPressFund(id);
    };
    return (0, _jsxRuntime.jsx)(_reactNativeAutocompleteInput.default, {
      value: props.value,
      data: fundsData,
      onChangeText: function onChangeText(val) {
        return _handleQuery(val);
      },
      renderTextInput: function renderTextInput(inputProps) {
        return (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter, _Theme.Styles.spaceBetween, _Theme.Styles.borderWidth1, _Theme.Styles.borderRadius8, _Theme.Styles.paddingHorizontal16, _Theme.Styles.borderColorGeyser, _Theme.Styles.backgroundColorWhite, {
            width: _Theme.CONSTANTS.Width - _Theme.CONSTANTS.Width32
          }],
          children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter],
            children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_reactNative.Platform.OS == 'ios' && _Theme.Styles.marginRight4],
              children: (0, _jsxRuntime.jsx)(Icon, {
                name: 'search',
                size: _Theme.CONSTANTS.Width24,
                color: _Theme.COLORS.LIGHT_SILVER
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.TextInput, Object.assign({}, inputProps, {
              cursorColor: 'red',
              style: [_Theme.Styles.height56, _Theme.Styles.manropeRegular, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.fullWidth80]
            }))]
          }), props.value != null && props.value.length != 0 && (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
            activeOpacity: _Theme.CONSTANTS.activeOpacity,
            onPress: function onPress() {
              return _handleQuery('');
            },
            style: [_Theme.Styles.paddingLeft18],
            children: (0, _jsxRuntime.jsx)(Icon, {
              name: 'close',
              size: _Theme.CONSTANTS.Width20,
              color: _Theme.COLORS.THEME_BLACK
            })
          })]
        });
      },
      placeholder: "Search with fund name",
      placeholderTextColor: _Theme.COLORS.LIGHT_SILVER,
      selectionColor: _Theme.COLORS.LITE_LIGHT_GREY,
      inputContainerStyle: [_Theme.Styles.borderWidth1, _Theme.Styles.borderRadius8],
      flatListProps: {
        keyExtractor: function keyExtractor(_, idx) {
          return idx;
        },
        renderItem: function renderItem(_ref) {
          var item = _ref.item,
            index = _ref.index;
          return (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
            activeOpacity: _Theme.CONSTANTS.activeOpacity,
            onPress: function onPress() {
              return _handleFund(item.mf_id);
            },
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeMedium, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight24, _Theme.Styles.colorBlackTheme, index != fundsData.length - 1 && _Theme.Styles.marginBottom16],
              numberOfLines: 2,
              children: item.scheme_name
            })
          });
        },
        style: [_Theme.Styles.borderRadius10, _Theme.Styles.marginTop6, _Theme.Styles.borderWidth0, _Theme.Styles.marginHorizontal0, {
          maxHeight: _Theme.CONSTANTS.Width
        }],
        contentContainerStyle: [_Theme.Styles.padding16, _Theme.Styles.borderRadius8, _Theme.Styles.backgroundColorWhite],
        overScrollMode: 'never',
        showsVerticalScrollIndicator: false,
        keyboardShouldPersistTaps: 'always'
      }
    });
  }
