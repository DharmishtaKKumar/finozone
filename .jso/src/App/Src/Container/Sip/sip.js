  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Sip;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaView = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[6]));
  var _native = _$$_REQUIRE(_dependencyMap[7]);
  var _Theme = _$$_REQUIRE(_dependencyMap[8]);
  var _Header = _$$_REQUIRE(_dependencyMap[9]);
  var _Card = _$$_REQUIRE(_dependencyMap[10]);
  var _Service = _$$_REQUIRE(_dependencyMap[11]);
  var _Toast = _$$_REQUIRE(_dependencyMap[12]);
  var _ListEmptyComponent2 = _$$_REQUIRE(_dependencyMap[13]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[14]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  var TABS_DATA = [{
    id: 1,
    name: 'Current schedules',
    disabled: false
  }, {
    id: 2,
    name: 'Executed SIPs',
    disabled: false
  }];
  var ACTIVE_SIPS = [{
    "sip_id": 517,
    "goal_id": 579,
    "name": "ICICI Prudential Nifty Next 50 Index Fund - Growth",
    "amount": 5000.0,
    "date": 1,
    "next_sip_date": "01 May 2024",
    "sip_date": "1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28",
    "edit_sip_amount_enabled": false
  }, {
    "sip_id": 489,
    "goal_id": 575,
    "name": "Invest for emergency funds",
    "amount": 50000.0,
    "date": 1,
    "next_sip_date": "01 December 2024",
    "sip_date": "1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28",
    "edit_sip_amount_enabled": false
  }, {
    "sip_id": 490,
    "goal_id": 576,
    "name": "Invest for buying your dream home",
    "amount": 5000.0,
    "date": 1,
    "next_sip_date": "01 December 2024",
    "sip_date": "1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28",
    "edit_sip_amount_enabled": false
  }];
  var EXECUTED_SIPS = [{
    "order_id": 1361,
    "name": "Invest for buying your dream home",
    "amount": 5000.0,
    "executed_date": "29 Feb 2024",
    "status": "Processing",
    "edit_sip_amount_enabled": false
  }, {
    "order_id": 1363,
    "name": "Invest for buying your dream home",
    "amount": 5000.0,
    "executed_date": "29 Feb 2024",
    "status": "Processing",
    "edit_sip_amount_enabled": false
  }, {
    "order_id": 1362,
    "name": "Invest for emergency funds",
    "amount": 50000.0,
    "executed_date": "29 Feb 2024",
    "status": "Processing",
    "edit_sip_amount_enabled": false
  }, {
    "order_id": 1364,
    "name": "Nippon India Banking & Financial Services Fund-Growth Plan-Growth Option",
    "amount": 7000.0,
    "executed_date": "29 Feb 2024",
    "status": "Processing",
    "edit_sip_amount_enabled": false
  }, {
    "order_id": 1314,
    "name": "ICICI Prudential Nifty Next 50 Index Fund - Growth",
    "amount": 5000.0,
    "executed_date": "31 Jan 2024",
    "status": "Success",
    "edit_sip_amount_enabled": false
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
        var api = activeTab == 1 ? 'sip/active-list' : 'sip/processed-list';
        try {
          setScreenLoading(true);
          var response = yield (0, _Service.Service)(is_get, api, null);
          console.log(api + ' response |', JSON.stringify(response));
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
    var _handleCancelSIP = function () {
      var _ref2 = (0, _asyncToGenerator2.default)(function* (id) {
        var is_get = false;
        var api = 'sip/cancel';
        var params = {
          sip_id: id
        };
        try {
          setScreenLoading(true);
          var response = yield (0, _Service.Service)(is_get, api, params);
          if (response.status_code == 200) {
            _reactNativeToastMessage.default.show({
              type: 'success',
              text1: 'SIP cancelled successfully'
            });
            _getSIPList();
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
            setScreenLoading(false);
          }
        } catch (error) {
          setScreenLoading(false);
        }
      });
      return function _handleCancelSIP(_x) {
        return _ref2.apply(this, arguments);
      };
    }();
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaView.default, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite, _Theme.Styles.paddingHorizontal16],
      children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.WHITE
      }), (0, _jsxRuntime.jsx)(_Header.CustomNavBar, {
        navigationEnabled: true,
        title: 'Manage SIP'
      }), (0, _jsxRuntime.jsx)(_Header.CustomTab, {
        activeTab: activeTab,
        data: TABS_DATA,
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
          renderItem: function renderItem(_ref3) {
            var item = _ref3.item,
              index = _ref3.index;
            return (0, _jsxRuntime.jsx)(_Card.SIPCard, {
              data: item,
              type: activeTab,
              onCancelSIP: _handleCancelSIP
            });
          },
          ListEmptyComponent: function ListEmptyComponent() {
            return (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.alignItemsCenter, _Theme.Styles.paddingTop32],
              children: (0, _jsxRuntime.jsx)(_ListEmptyComponent2.ListEmptyComponent, {
                type: 1,
                image: _$$_REQUIRE(_dependencyMap[15]),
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
      }), (0, _jsxRuntime.jsx)(_Toast.ToastView, {})]
    });
  }
