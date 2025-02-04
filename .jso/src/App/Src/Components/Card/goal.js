  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = GoalCard;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[5]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function GoalCard(props) {
    var _useState = (0, _react.useState)(props.goal),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      goal = _useState2[0],
      setGoal = _useState2[1];
    (0, _react.useEffect)(function () {
      setGoal(props.goal);
    }, [props.goal]);
    var _handlePress = function _handlePress(id) {
      switch (id) {
        case 1:
          props.onPress(id, 'houseGoal');
          break;
        case 2:
          props.onPress(id, 'retirementGoal');
          break;
        case 3:
          props.onPress(id, 'dreamCarGoal');
          break;
        case 4:
          props.onPress(id, 'educationGoal');
          break;
        case 5:
          props.onPress(id, 'emergencyFundGoal');
          break;
        case 6:
          props.onPress(id, 'customGoal');
          break;
        default:
          return null;
      }
    };
    return (0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
      activeOpacity: _Theme.CONSTANTS.activeOpacity,
      style: [_Theme.Styles.backgroundColorGreyWhite, _Theme.Styles.borderRadius16, _Theme.Styles.padding16, _Theme.Styles.marginTop40, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorGreyWhite],
      onPress: function onPress() {
        return _handlePress(goal.goal_id);
      },
      children: [(0, _jsxRuntime.jsx)(_reactNative.Image, {
        source: {
          uri: goal.icon
        },
        style: [_Theme.Styles.heightWidth44, _Theme.Styles.marginTopMinus40]
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.marginTop12, _Theme.Styles.marginBottom2],
        children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.manropeBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24],
          children: goal.short_name
        })
      }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
        style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorLightBlack, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight20],
        numberOfLines: 1,
        ellipsizeMode: "tail",
        children: goal.description
      })]
    });
  }
