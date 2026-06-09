  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = NotificationList;
  var _toConsumableArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[3]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[4]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[5]);
  var _native = _$$_REQUIRE(_dependencyMap[6]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[7]);
  var _Theme = _$$_REQUIRE(_dependencyMap[8]);
  var _Header = _$$_REQUIRE(_dependencyMap[9]);
  var _Card = _$$_REQUIRE(_dependencyMap[10]);
  var _Service = _$$_REQUIRE(_dependencyMap[11]);
  var _ListEmptyComponent2 = _$$_REQUIRE(_dependencyMap[12]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[13]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  function NotificationList() {
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(true),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      loader = _useState2[0],
      setLoader = _useState2[1];
    var _useState3 = (0, _react.useState)(1),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      pageNum = _useState4[0],
      setPageNum = _useState4[1];
    var _useState5 = (0, _react.useState)([]),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      notifications = _useState6[0],
      setNotifications = _useState6[1];
    var _useState7 = (0, _react.useState)(true),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      pageLoading = _useState8[0],
      setPageLoading = _useState8[1];
    var _useState9 = (0, _react.useState)(false),
      _useState0 = (0, _slicedToArray2.default)(_useState9, 2),
      pageEnding = _useState0[0],
      setPageEnding = _useState0[1];
    (0, _react.useEffect)(function () {
      if (loader) {
        setPageLoading(true);
        _getNotifications();
      }
    }, [pageNum]);
    (0, _react.useEffect)(function () {
      if (pageNum == 0) {
        setPageNum(1);
        setPageLoading(true);
        setNotifications([]);
      } else {
        _getNotifications();
      }
    }, [pageNum]);
    var _fetchMoreData = function _fetchMoreData() {
      if (pageLoading == false && pageEnding == false) {
        setPageNum(pageNum + 1);
        setPageLoading(true);
      }
    };
    var _handleNotification = function _handleNotification(data) {
      _readNotifications(data.notification_id);
      navigation.popToTop();
      if (data.is_goal == true) {
        navigation.navigate('orderDetail', {
          order_id: data.extra_data
        });
      } else {
        navigation.navigate('orders', {
          fund_tab: true
        });
      }
    };
    var _renderFooter = function _renderFooter() {
      return (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.center],
        children: pageLoading == true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: _Theme.Styles.paddingVertical16,
          children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
            size: 'small',
            color: _Theme.COLORS.PRIMARY_COLOR
          })
        }) : null
      });
    };
    function _readNotifications(_x) {
      return _readNotifications2.apply(this, arguments);
    }
    function _readNotifications2() {
      _readNotifications2 = (0, _asyncToGenerator2.default)(function* (id) {
        var get = false;
        var api = 'notification/read';
        var params = {
          notification_id: id
        };
        try {
          var response = yield (0, _Service.Service)(get, api, params);
          if (response.status_code == 200) {} else {
            if (response.status_code == 400) {}
          }
        } catch (err) {}
      });
      return _readNotifications2.apply(this, arguments);
    }
    ;
    function _getNotifications() {
      return _getNotifications2.apply(this, arguments);
    }
    function _getNotifications2() {
      _getNotifications2 = (0, _asyncToGenerator2.default)(function* () {
        var get = false;
        var api = 'notification/list';
        var params = {
          page_num: pageNum
        };
        try {
          var response = yield (0, _Service.Service)(get, api, params);
          if (response.status_code == 200) {
            setNotifications([].concat((0, _toConsumableArray2.default)(notifications), (0, _toConsumableArray2.default)(response.data)));
            setPageLoading(false);
            setLoader(false);
          } else {
            if (response.status_code == 400) {
              setPageLoading(false);
              setPageEnding(true);
              setLoader(false);
            }
          }
        } catch (err) {}
      });
      return _getNotifications2.apply(this, arguments);
    }
    ;
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaContext.SafeAreaView, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
      edges: _Theme.CONSTANTS.edges,
      children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.paddingHorizontal20],
        children: (0, _jsxRuntime.jsx)(_Header.CustomNavBar, {
          navigationEnabled: true,
          title: 'Notifications'
        })
      }), loader == true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.flexOne, _Theme.Styles.center],
        children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
          size: 'small',
          color: _Theme.COLORS.PRIMARY_COLOR
        })
      }) : (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.marginBottom66],
        children: (0, _jsxRuntime.jsx)(_reactNative.FlatList, {
          data: notifications,
          bounces: false,
          showsVerticalScrollIndicator: false,
          onEndReachedThreshold: 0.8,
          onEndReached: _fetchMoreData,
          ListFooterComponent: _renderFooter,
          ListEmptyComponent: function ListEmptyComponent() {
            return (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.flexGrowOne, _Theme.Styles.paddingTop138],
              children: (0, _jsxRuntime.jsx)(_ListEmptyComponent2.ListEmptyComponent, {
                image: _$$_REQUIRE(_dependencyMap[14]),
                text: 'No notifications yet',
                description: 'You have no notifications right now.'
              })
            });
          },
          renderItem: function renderItem(_ref) {
            var item = _ref.item,
              index = _ref.index;
            return (0, _jsxRuntime.jsx)(_Card.NotificationCard, {
              data: item,
              onPress: _handleNotification
            });
          },
          keyExtractor: function keyExtractor(_, index) {
            return "key" + index.toString();
          }
        })
      })]
    });
  }
