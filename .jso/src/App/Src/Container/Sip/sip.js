  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Sip;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[5]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[6]));
  var _native = _$$_REQUIRE(_dependencyMap[7]);
  var _Theme = _$$_REQUIRE(_dependencyMap[8]);
  var _Header = _$$_REQUIRE(_dependencyMap[9]);
  var _Card = _$$_REQUIRE(_dependencyMap[10]);
  var _Service = _$$_REQUIRE(_dependencyMap[11]);
  var _ListEmptyComponent2 = _$$_REQUIRE(_dependencyMap[12]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[13]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  var TABS_DATA = [{
    id: 1,
    name: 'Current schedules',
    disabled: false
  }, {
    id: 2,
    name: 'Executed',
    disabled: false
  }, {
    id: 3,
    name: 'Cancelled',
    disabled: false
  }];
  function Sip() {
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(true),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      screenLoading = _useState2[0],
      setScreenLoading = _useState2[1];
    var _useState3 = (0, _react.useState)(TABS_DATA[0].id),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      activeTab = _useState4[0],
      setActiveTab = _useState4[1];
    var _useState5 = (0, _react.useState)([]),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      activeSIPs = _useState6[0],
      setActiveSIPs = _useState6[1];
    var _useState7 = (0, _react.useState)([]),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      processedSIPs = _useState8[0],
      setProcessedSIPs = _useState8[1];
    (0, _react.useEffect)(function () {
      _getSIPList();
      var unSubscribe = navigation.addListener('focus', function () {
        _getSIPList();
      });
      return unSubscribe;
    }, [activeTab, navigation]);
    var _handleSelectTab = function _handleSelectTab(item) {
      setActiveTab(item.id);
    };
    var _handleLifeGoal = function _handleLifeGoal() {
      navigation.navigate('life-goals-stack');
    };
    var _getSIPList = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        var is_get = true;
        var api = activeTab == 1 ? 'sip/active-list' : activeTab == 2 ? 'sip/processed-list' : 'sip/cancelled-list';
        try {
          setScreenLoading(true);
          var response = yield (0, _Service.Service)(is_get, api, null);
          if (response.status_code = 200) {
            if (activeTab == 1) {
              setActiveSIPs(response.data);
            } else {
              setProcessedSIPs(response.data);
            }
          }
          setScreenLoading(false);
        } catch (error) {
          setScreenLoading(false);
        }
      });
      return function _getSIPList() {
        return _ref.apply(this, arguments);
      };
    }();
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaContext.SafeAreaView, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite, _Theme.Styles.paddingHorizontal16],
      edges: _Theme.CONSTANTS.edges,
      children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.WHITE
      }), (0, _jsxRuntime.jsx)(_Header.CustomNavBar, {
        navigationEnabled: true,
        title: 'Manage SIP'
      }), (0, _jsxRuntime.jsx)(_Header.CustomTab, {
        activeTab: activeTab,
        data: TABS_DATA,
        type: 1,
        disabled: screenLoading,
        onSelectTab: _handleSelectTab
      }), screenLoading == true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.flexOne, _Theme.Styles.center],
        children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
          size: 'small',
          color: _Theme.COLORS.PRIMARY_COLOR
        })
      }) : (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.flexOne],
        children: (0, _jsxRuntime.jsx)(_reactNative.FlatList, {
          data: activeTab == 1 ? activeSIPs : processedSIPs,
          bounces: false,
          overScrollMode: 'never',
          keyboardShouldPersistTaps: "always",
          keyExtractor: function keyExtractor(item, i) {
            return "key-" + i;
          },
          showsVerticalScrollIndicator: false,
          contentContainerStyle: [_Theme.Styles.backgroundColorWhite],
          renderItem: function renderItem(_ref2) {
            var item = _ref2.item,
              index = _ref2.index;
            return (0, _jsxRuntime.jsx)(_Card.SIPCard, {
              data: item,
              type: activeTab
            });
          },
          ListEmptyComponent: function ListEmptyComponent() {
            return (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.alignItemsCenter, _Theme.Styles.paddingTop32],
              children: (0, _jsxRuntime.jsx)(_ListEmptyComponent2.ListEmptyComponent, {
                type: 1,
                image: _$$_REQUIRE(_dependencyMap[14]),
                text: "No result found",
                description: "There is nothing to show right now  ",
                label: "Start investing",
                onPress: function onPress() {
                  return _handleLifeGoal();
                }
              })
            });
          }
        })
      })]
    });
  }
