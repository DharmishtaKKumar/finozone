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
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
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
