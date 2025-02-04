  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Orders;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaView = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _native = _$$_REQUIRE(_dependencyMap[6]);
  var _Header = _$$_REQUIRE(_dependencyMap[7]);
  var _Theme = _$$_REQUIRE(_dependencyMap[8]);
  var _Card = _$$_REQUIRE(_dependencyMap[9]);
  var _Service = _$$_REQUIRE(_dependencyMap[10]);
  var _ListEmptyComponent2 = _$$_REQUIRE(_dependencyMap[11]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[12]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  var TABS_DATA = [{
    id: 1,
    name: 'Goal level',
    disabled: false
  }, {
    id: 2,
    name: 'Fund level',
    disabled: false
  }];
  function Orders(props) {
    var _props$route$params;
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(((_props$route$params = props.route.params) == null ? undefined : _props$route$params.fund_tab) == true ? 2 : 1),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      selectedTab = _useState2[0],
      setSelectedTab = _useState2[1];
    var _useState3 = (0, _react.useState)([]),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      sectionsData = _useState4[0],
      setSectionsData = _useState4[1];
    var _useState5 = (0, _react.useState)(true),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      screenLoading = _useState6[0],
      setScreenLoading = _useState6[1];
    (0, _react.useEffect)(function () {
      _getOrders();
    }, [selectedTab]);
    var _selectTab = function _selectTab(id) {
      setSelectedTab(id);
    };
    var _handleInvestment = function _handleInvestment() {
      if (selectedTab == 1) {
        navigation.navigate('life-goals-stack');
      } else {
        navigation.navigate('explore-stack');
      }
    };
    var _getOrders = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        var is_get = false;
        var api = 'order/list';
        var params = {
          is_goal: selectedTab == 1 ? true : false
        };
        try {
          setScreenLoading(true);
          var response = yield (0, _Service.Service)(is_get, api, params);
          console.log("order/list response |", JSON.stringify(response));
          if (response.status_code == 200) {
            setSectionsData(response.data);
          } else if (response.status_code == 400) {
            setSectionsData([]);
          }
          setScreenLoading(false);
        } catch (error) {
          setScreenLoading(false);
        }
      });
      return function _getOrders() {
        return _ref.apply(this, arguments);
      };
    }();
    var CustomTab = function CustomTab(tab_props) {
      return (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.rowCenter, _Theme.Styles.backgroundColorWhite],
        children: tab_props.tabs.map(function (item, index) {
          return (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
            activeOpacity: _Theme.CONSTANTS.activeOpacity,
            style: [_Theme.Styles.flexTwo, _Theme.Styles.paddingVertical16, _Theme.Styles.alignItemsCenter],
            onPress: function onPress() {
              return _selectTab(item.id);
            },
            children: (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [item.id == selectedTab && [_Theme.Styles.borderBottomColorPrimary, _Theme.Styles.borderBottomWidth2]],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize14, _Theme.Styles.alignSelfCenter, _Theme.Styles.lineHeight20, _Theme.Styles.textAlignCenter, _Theme.Styles.paddingBottom8, item.id == selectedTab ? [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme] : [_Theme.Styles.manropeRegular, _Theme.Styles.colorGunSmokeGrey]],
                children: item.name
              })
            })
          }, index);
        })
      });
    };
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaView.default, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
      forceInset: _Theme.CONSTANTS.forceInset,
      children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.WHITE
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.paddingHorizontal16],
        children: (0, _jsxRuntime.jsx)(_Header.CustomNavBar, {
          navigationEnabled: true,
          title: 'Orders',
          rightIcon: null
        })
      }), (0, _jsxRuntime.jsx)(CustomTab, {
        tabs: TABS_DATA
      }), (0, _jsxRuntime.jsx)(_reactNative.ScrollView, {
        style: [_Theme.Styles.flexOne],
        contentContainerStyle: [_Theme.Styles.flexGrowOne],
        showsVerticalScrollIndicator: false,
        scrollEnabled: true,
        bounces: false,
        overScrollMode: 'never',
        children: screenLoading == true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.flexOne, _Theme.Styles.center],
          children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
            size: 'small',
            color: _Theme.COLORS.PRIMARY_COLOR
          })
        }) : (0, _jsxRuntime.jsx)(_reactNative.SectionList, {
          sections: sectionsData,
          keyExtractor: function keyExtractor(item, i) {
            return "key-" + i;
          },
          showsVerticalScrollIndicator: false,
          contentContainerStyle: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.backgroundColorWhite],
          renderSectionHeader: function renderSectionHeader(_ref2) {
            var title = _ref2.section.title;
            return (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginBottom8],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight24],
                children: title
              })
            });
          },
          renderItem: function renderItem(_ref3) {
            var item = _ref3.item,
              index = _ref3.index;
            return (0, _jsxRuntime.jsx)(_Card.OrderCard, {
              data: item,
              type: selectedTab,
              isDetails: false
            });
          },
          ListEmptyComponent: function ListEmptyComponent() {
            return (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.alignItemsCenter, _Theme.Styles.paddingTop32],
              children: (0, _jsxRuntime.jsx)(_ListEmptyComponent2.ListEmptyComponent, {
                type: 1,
                image: _$$_REQUIRE(_dependencyMap[13]),
                text: "No orders found",
                description: "There is nothing to show right now  ",
                label: "Start investing",
                onPress: function onPress() {
                  return _handleInvestment();
                }
              })
            });
          }
        })
      })]
    });
  }
