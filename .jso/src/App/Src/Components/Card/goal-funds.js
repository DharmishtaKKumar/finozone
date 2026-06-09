  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _native = _$$_REQUIRE(_dependencyMap[4]);
  var _Theme = _$$_REQUIRE(_dependencyMap[5]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[6]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  var _default = exports.default = (0, _react.memo)(GoalFunds);
  function GoalFunds(props) {
    var _useState = (0, _react.useState)(props.data),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      data = _useState2[0],
      setData = _useState2[1];
    var navigation = (0, _native.useNavigation)();
    (0, _react.useEffect)(function () {
      setData(props.data);
    }, [props.data]);
    var _handleFund = function _handleFund(mf_id) {
      navigation.navigate('fundDetail', {
        can_invest: false,
        mf_id: mf_id
      });
    };
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius16, _Theme.Styles.padding16, _Theme.Styles.marginBottom24, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorGreyishWhite, _Theme.Styles.boxShadow],
      children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.row, _Theme.Styles.spaceBetween],
        children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.colorSecondaryGrey],
          children: "Fund name"
        }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.colorSecondaryGrey, _Theme.Styles.width70, _Theme.Styles.textAlignCenter],
          children: "Allocation"
        })]
      }), (0, _jsxRuntime.jsx)(_reactNative.FlatList, {
        data: data,
        bounces: false,
        style: [_Theme.Styles.flexOne],
        contentContainerStyle: [_Theme.Styles.flexGrowOne],
        showsHorizontalScrollIndicator: false,
        overScrollMode: 'never',
        keyExtractor: function keyExtractor(item, i) {
          return "key-" + i;
        },
        renderItem: function renderItem(_ref) {
          var item = _ref.item;
          return (0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
            activeOpacity: _Theme.CONSTANTS.activeOpacity,
            onPress: function onPress() {
              return _handleFund(item.mf_id);
            },
            style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.marginTop16],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeMedium, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.colorBlackTheme, _Theme.Styles.flexOne, _Theme.Styles.marginRight20],
              children: item.mf_name
            }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.colorBlackTheme, _Theme.Styles.width70, _Theme.Styles.textAlignCenter],
              children: item.allocation
            })]
          });
        }
      })]
    });
  }
