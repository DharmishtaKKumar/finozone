  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Fund;
  var _toConsumableArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[3]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[4]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[5]);
  var _reactNativeSafeAreaView = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[6]));
  var _native = _$$_REQUIRE(_dependencyMap[7]);
  var _Theme = _$$_REQUIRE(_dependencyMap[8]);
  var _Header = _$$_REQUIRE(_dependencyMap[9]);
  var _Card = _$$_REQUIRE(_dependencyMap[10]);
  var _Filter = _$$_REQUIRE(_dependencyMap[11]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[12]);
  var _Service = _$$_REQUIRE(_dependencyMap[13]);
  var _ListEmptyComponent2 = _$$_REQUIRE(_dependencyMap[14]);
  var _Store = _$$_REQUIRE(_dependencyMap[15]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[16]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function Fund(props) {
    var searchRef = (0, _react.useRef)(false);
    var initialRender = (0, _react.useRef)(true);
    var navigation = (0, _native.useNavigation)();
    var isFocused = (0, _native.useIsFocused)();
    var _useState = (0, _react.useState)(false),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      filterModalVisible = _useState2[0],
      setFilterModalVisible = _useState2[1];
    var _useState3 = (0, _react.useState)(true),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      screenLoading = _useState4[0],
      setScreenLoading = _useState4[1];
    var _useState5 = (0, _react.useState)(false),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      filterLoading = _useState6[0],
      setFilterLoading = _useState6[1];
    var _useState7 = (0, _react.useState)([]),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      categories = _useState8[0],
      setCategories = _useState8[1];
    var _useState9 = (0, _react.useState)([]),
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      fundHouses = _useState10[0],
      setFundHouses = _useState10[1];
    var _useState11 = (0, _react.useState)(_Store.Store.getState().Reducer.FUNDS_FILTER.category_code),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      categorySelections = _useState12[0],
      setCategorySelections = _useState12[1];
    var _useState13 = (0, _react.useState)(_Store.Store.getState().Reducer.FUNDS_FILTER.amc_code),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      fundHouseSelections = _useState14[0],
      setFundHouseSelections = _useState14[1];
    var _useState15 = (0, _react.useState)(null),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      searchQuery = _useState16[0],
      setSearchQuery = _useState16[1];
    var _useState17 = (0, _react.useState)([]),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 2),
      searchResults = _useState18[0],
      setSearchResults = _useState18[1];
    var _useState19 = (0, _react.useState)(null),
      _useState20 = (0, _slicedToArray2.default)(_useState19, 2),
      update = _useState20[0],
      setUpdate = _useState20[1];
    var _useState21 = (0, _react.useState)(0),
      _useState22 = (0, _slicedToArray2.default)(_useState21, 2),
      pageNum = _useState22[0],
      setPageNum = _useState22[1];
    var _useState23 = (0, _react.useState)(false),
      _useState24 = (0, _slicedToArray2.default)(_useState23, 2),
      pageLoading = _useState24[0],
      setPageLoading = _useState24[1];
    var _useState25 = (0, _react.useState)(false),
      _useState26 = (0, _slicedToArray2.default)(_useState25, 2),
      endReached = _useState26[0],
      setEndReached = _useState26[1];
    var _useState27 = (0, _react.useState)([]),
      _useState28 = (0, _slicedToArray2.default)(_useState27, 2),
      fundsList = _useState28[0],
      setFundsList = _useState28[1];
    var _useState29 = (0, _react.useState)(0),
      _useState30 = (0, _slicedToArray2.default)(_useState29, 2),
      filtersLength = _useState30[0],
      setFiltersLength = _useState30[1];
    (0, _react.useEffect)(function () {
      _getFilterData();
    }, []);
    (0, _react.useEffect)(function () {
      var subscribe = navigation.addListener('focus', function () {
        var filter_data = _Store.Store.getState().Reducer.FUNDS_FILTER;
        var selected_categories = filter_data.category_code;
        var selected_amcs = filter_data.amc_code;
        var is_categories_changed = _isDifferentArrays(selected_categories, categorySelections);
        var is_amcs_changed = _isDifferentArrays(selected_amcs, fundHouseSelections);
        setSearchResults([]);
        setSearchQuery(null);
        if (is_categories_changed || is_amcs_changed) {
          setCategorySelections(selected_categories);
          setFundHouseSelections(selected_amcs);
          setScreenLoading(true);
          setEndReached(false);
          setFundsList([]);
          if (initialRender.current == false) {
            setPageNum(0);
          }
        }
      });
      return subscribe;
    }, [isFocused]);
    (0, _react.useEffect)(function () {
      if (initialRender.current == false) {
        if (pageNum == 0) {
          setPageNum(1);
          setScreenLoading(true);
          setFundsList([]);
        } else {
          _getFundsList(false);
        }
      }
      if (categorySelections == [null] && fundHouseSelections == [null]) {
        setFiltersLength(0);
      } else {
        var cat_length = categorySelections.includes(null) ? 0 : categorySelections.length;
        var fund_length = fundHouseSelections.includes(null) ? 0 : fundHouseSelections.length;
        setFiltersLength(cat_length + fund_length);
      }
    }, [categorySelections, fundHouseSelections, filterLoading, pageNum]);
    (0, _react.useEffect)(function () {
      _handleSearchFund();
    }, [searchQuery]);
    function _isDifferentArrays(arr1, arr2) {
      if (arr1.length != arr2.length) {
        return true;
      }
      if (arr1.sort().join(',') !== arr2.sort().join(',')) {
        return true;
      }
      return false;
    }
    var _handleFilterVisible = function _handleFilterVisible(status) {
      setFilterModalVisible(status);
    };
    var _handleApplyFilter = function _handleApplyFilter(catSelections, fundSelections) {
      setScreenLoading(true);
      setFundsList([]);
      setCategorySelections(catSelections);
      setFundHouseSelections(fundSelections);
      setFilterModalVisible(false);
      setEndReached(false);
      setPageNum(0);
    };
    var _handleSearchFund = (0, _react.useCallback)(function () {
      if (searchQuery == null) {
        setSearchResults([]);
        setUpdate(new Date());
        searchRef.current = true;
      } else if (searchQuery != null && searchQuery == '') {
        setSearchQuery(null);
        setSearchResults([]);
      } else if (searchQuery != null && searchQuery.length != 0) {
        _getFundsList(true);
      } else {
        setSearchResults([]);
      }
    }, [searchQuery, searchRef.current]);
    var _handlepagination = function _handlepagination() {
      if (pageLoading == false && endReached == false) {
        setPageNum(pageNum + 1);
        setPageLoading(true);
      }
    };
    var _handleFund = function _handleFund(id) {
      if (id != undefined) {
        navigation.navigate('fundDetail', {
          can_invest: true,
          mf_id: id
        });
      }
    };
    var _getFilterData = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        var is_get = true;
        var api = 'scheme/filter-data';
        var params = null;
        try {
          setFilterLoading(true);
          var response = yield (0, _Service.Service)(is_get, api, params);
          console.log("scheme/filter-data response |", JSON.stringify(response));
          if (response.status_code == 200) {
            setCategories(response.data.category);
            setFundHouses(response.data.amc);
            initialRender.current = false;
          }
          setFilterLoading(false);
        } catch (error) {
          setFilterLoading(false);
        }
      });
      return function _getFilterData() {
        return _ref.apply(this, arguments);
      };
    }();
    var _getFundsList = function () {
      var _ref2 = (0, _asyncToGenerator2.default)(function* (is_search) {
        var is_get = false;
        var api = 'scheme/list';
        var params = {
          page_num: pageNum,
          page_size: 10,
          scheme_name: null,
          scheme_category: categorySelections[0] == null ? null : categorySelections,
          amc_code: fundHouseSelections[0] == null ? null : fundHouseSelections
        };
        var search_params = {
          page_num: 1,
          page_size: 10,
          scheme_name: searchQuery,
          scheme_category: null,
          amc_code: null
        };
        try {
          if (is_search == false) {
            setPageLoading(true);
          }
          var response = yield (0, _Service.Service)(is_get, api, is_search == true ? search_params : params);
          console.log("scheme/list response |", JSON.stringify(response), params);
          if (response.status_code == 200) {
            var data = response.data.funds;
            if (is_search == true) {
              if (searchRef.current == false) {
                setSearchResults(data);
              } else {
                setSearchResults([]);
                searchRef.current = false;
              }
            } else {
              setFundsList([].concat((0, _toConsumableArray2.default)(fundsList), (0, _toConsumableArray2.default)(data)));
            }
          } else if (response.status_code == 400) {
            if (is_search == true) {
              setSearchResults([]);
            } else {
              setEndReached(true);
            }
            setUpdate(new Date());
          }
          setScreenLoading(false);
          setPageLoading(false);
        } catch (error) {
          setPageLoading(false);
        }
      });
      return function _getFundsList(_x) {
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
        style: [_Theme.Styles.padding16],
        children: (0, _jsxRuntime.jsx)(_Header.TabHeader, {
          title: 'Explore',
          type: 1
        })
      }), screenLoading == true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.flexOne, _Theme.Styles.center],
        children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
          size: 'small',
          color: _Theme.COLORS.PRIMARY_COLOR
        })
      }) : (0, _jsxRuntime.jsxs)(_reactNative.ScrollView, {
        keyboardShouldPersistTaps: "always",
        showsVerticalScrollIndicator: false,
        bounces: false,
        overScrollMode: 'never',
        style: [_Theme.Styles.flexOne],
        contentContainerStyle: [_Theme.Styles.flexOne],
        scrollEnabled: searchQuery != null ? false : true,
        children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.paddingBottom16, _Theme.Styles.paddingHorizontal16, _Theme.Styles.position, searchResults.length > 0 && _Theme.Styles.activeZindex],
          children: (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.paddingBottom16],
            children: (0, _jsxRuntime.jsx)(_FormElement.SearchTextInput, {
              value: searchQuery,
              onChange: function onChange(val) {
                return setSearchQuery(val);
              },
              list: searchResults,
              onPressFund: _handleFund
            })
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.marginTop70]
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.marginBottom16, _Theme.Styles.alignSelfFlexEnd],
          children: (0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
            activeOpacity: _Theme.CONSTANTS.halfActiveOpacity,
            style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter, _Theme.Styles.alignSelfFlexStart],
            hitSlop: _Theme.Styles.hitSlop5,
            onPress: function onPress() {
              return _handleFilterVisible(true);
            },
            children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.paddingRight4],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.colorPrimary, _Theme.Styles.manropeRegular, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight20],
                children: filtersLength == 0 ? 'All' : 'Filter'
              })
            }), filtersLength != 0 && (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.center, _Theme.Styles.backgroundColorPrimary, _Theme.Styles.alignSelfFlexStart, _Theme.Styles.height20, _Theme.Styles.width20, _Theme.Styles.borderRadius20],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.colorWhite, _Theme.Styles.manropeRegular, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight20],
                children: filtersLength
              })
            }), (0, _jsxRuntime.jsx)(Icon, {
              name: 'chevron-right',
              size: _Theme.CONSTANTS.Width14,
              color: _Theme.COLORS.PRIMARY_COLOR,
              style: [_Theme.Styles.transForm90, _Theme.Styles.paddingBottom4]
            })]
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.FlatList, {
          data: fundsList,
          bounces: false,
          overScrollMode: 'never',
          keyboardShouldPersistTaps: "always",
          showsVerticalScrollIndicator: false,
          keyExtractor: function keyExtractor(item, i) {
            return "key-" + i;
          },
          contentContainerStyle: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingBottom16],
          scrollEnabled: searchQuery != null ? false : true,
          onEndReachedThreshold: 0.7,
          onEndReached: _handlepagination,
          ListEmptyComponent: function ListEmptyComponent() {
            return (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.alignItemsCenter],
              children: (0, _jsxRuntime.jsx)(_ListEmptyComponent2.ListEmptyComponent, {
                image: _$$_REQUIRE(_dependencyMap[17]),
                text: "Nothing in here",
                description: "There is nothing to show right now "
              })
            });
          },
          renderItem: function renderItem(_ref3) {
            var item = _ref3.item,
              index = _ref3.index;
            return (0, _jsxRuntime.jsx)(_Card.FundCard, {
              fund: item
            });
          },
          ListFooterComponent: function ListFooterComponent() {
            return (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginBottom10],
              children: pageLoading == true ? (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
                size: 'small',
                color: _Theme.COLORS.PRIMARY_COLOR
              }) : null
            });
          }
        })]
      }), filterModalVisible == true && (0, _jsxRuntime.jsx)(_Filter.FundFilter, {
        show: filterModalVisible,
        categories: categories,
        fundHouses: fundHouses,
        categorySelections: categorySelections,
        fundHouseSelections: fundHouseSelections,
        onClose: function onClose() {
          return _handleFilterVisible(false);
        },
        onFilter: _handleApplyFilter
      })]
    });
  }
