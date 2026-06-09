  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = BasketList;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[5]);
  var _native = _$$_REQUIRE(_dependencyMap[6]);
  var _Theme = _$$_REQUIRE(_dependencyMap[7]);
  var _Header = _$$_REQUIRE(_dependencyMap[8]);
  var _Card = _$$_REQUIRE(_dependencyMap[9]);
  var _Service = _$$_REQUIRE(_dependencyMap[10]);
  var _Helper = _$$_REQUIRE(_dependencyMap[11]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[12]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  function BasketList() {
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(true),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      loader = _useState2[0],
      setLoader = _useState2[1];
    var _useState3 = (0, _react.useState)([]),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      basketsList = _useState4[0],
      setBasketsList = _useState4[1];
    (0, _react.useEffect)(function () {
      _getBasketsList();
    }, []);
    var _handleBasketPress = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* (id) {
        var user_status = yield (0, _Helper._getProfile)();
        if (user_status.status == true) {
          navigation.navigate('basket-detail', {
            id: id
          });
        } else {
          navigation.navigate('signIn');
        }
      });
      return function _handleBasketPress(_x) {
        return _ref.apply(this, arguments);
      };
    }();
    var _getBasketsList = function () {
      var _ref2 = (0, _asyncToGenerator2.default)(function* () {
        var api = 'baskets/list';
        var isGet = true;
        var params = null;
        try {
          setLoader(true);
          var response = yield (0, _Service.Service)(isGet, api, params);
          if (response.status_code == 200) {
            setBasketsList(response.data);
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
      return function _getBasketsList() {
        return _ref2.apply(this, arguments);
      };
    }();
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaContext.SafeAreaView, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
      edges: _Theme.CONSTANTS.edges,
      children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.WHITE
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.rowCenter, _Theme.Styles.paddingTop16],
        children: (0, _jsxRuntime.jsx)(_Header.TabHeader, {
          title: 'Baskets',
          type: 1
        })
      }), loader == true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.flexOne, _Theme.Styles.center],
        children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
          size: 'small',
          color: _Theme.COLORS.PRIMARY_COLOR
        })
      }) : (0, _jsxRuntime.jsx)(_reactNative.FlatList, {
        data: basketsList,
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
            style: [_Theme.Styles.fullWidth50, index % 2 != 0 ? _Theme.Styles.marginLeft8 : null],
            children: (0, _jsxRuntime.jsx)(_Card.BasketCard, {
              goal: item,
              onPress: _handleBasketPress
            })
          });
        }
      })]
    });
  }
