  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = LifeGoals;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaView = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _native = _$$_REQUIRE(_dependencyMap[6]);
  var _Theme = _$$_REQUIRE(_dependencyMap[7]);
  var _Header = _$$_REQUIRE(_dependencyMap[8]);
  var _Card = _$$_REQUIRE(_dependencyMap[9]);
  var _Service = _$$_REQUIRE(_dependencyMap[10]);
  var _Helper = _$$_REQUIRE(_dependencyMap[11]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[12]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function LifeGoals() {
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(true),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      loader = _useState2[0],
      setLoader = _useState2[1];
    var _useState3 = (0, _react.useState)([]),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      goalsList = _useState4[0],
      setGoalsList = _useState4[1];
    (0, _react.useEffect)(function () {
      _getGoalList();
    }, []);
    var _handleGoalPress = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* (id, screen) {
        var user_status = yield (0, _Helper._getProfile)();
        if (user_status.status == true) {
          navigation.navigate(screen, {
            goal_id: id
          });
        } else {
          navigation.navigate('signIn');
        }
      });
      return function _handleGoalPress(_x, _x2) {
        return _ref.apply(this, arguments);
      };
    }();
    var _getGoalList = function () {
      var _ref2 = (0, _asyncToGenerator2.default)(function* () {
        var api = 'goal/list';
        var isGet = true;
        var params = null;
        try {
          setLoader(true);
          var response = yield (0, _Service.Service)(isGet, api, params);
          if (response.status_code == 200) {
            setGoalsList(response.data);
          } else {
            Toast.show({
              type: 'failure',
              text1: response.message
            });
          }
          setLoader(false);
        } catch (error) {
          setLoader(false);
        }
      });
      return function _getGoalList() {
        return _ref2.apply(this, arguments);
      };
    }();
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaView.default, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
      forceInset: _Theme.CONSTANTS.forceInset,
      children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.WHITE
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingTop16],
        children: (0, _jsxRuntime.jsx)(_Header.TabHeader, {
          title: 'Life goals',
          type: 1
        })
      }), loader == true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.flexOne, _Theme.Styles.center],
        children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
          size: 'small',
          color: _Theme.COLORS.PRIMARY_COLOR
        })
      }) : (0, _jsxRuntime.jsx)(_reactNative.FlatList, {
        data: goalsList,
        bounces: false,
        overScrollMode: 'never',
        showsVerticalScrollIndicator: false,
        keyboardShouldPersistTaps: 'always',
        keyExtractor: function keyExtractor(item, i) {
          return "key-" + i;
        },
        contentContainerStyle: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingTop8, _Theme.Styles.paddingBottom16],
        numColumns: 2,
        renderItem: function renderItem(_ref3) {
          var item = _ref3.item,
            index = _ref3.index;
          return (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.flexOne, index % 2 == 0 ? _Theme.Styles.marginRight8 : null],
            children: (0, _jsxRuntime.jsx)(_Card.GoalCard, {
              goal: item,
              onPress: _handleGoalPress
            })
          });
        }
      })]
    });
  }
