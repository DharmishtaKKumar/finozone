  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var _toConsumableArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _Theme = _$$_REQUIRE(_dependencyMap[5]);
  var _Chip = _$$_REQUIRE(_dependencyMap[6]);
  var _Store = _$$_REQUIRE(_dependencyMap[7]);
  var _Button = _$$_REQUIRE(_dependencyMap[8]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[9]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  var _default = exports.default = (0, _react.memo)(FundFilter);
  function FundFilter(props) {
    var _useState = (0, _react.useState)(props.show),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      visible = _useState2[0],
      setVisible = _useState2[1];
    var _useState3 = (0, _react.useState)(props.categories),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      categories = _useState4[0],
      setCategories = _useState4[1];
    var _useState5 = (0, _react.useState)(props.fundHouses),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      fundHouses = _useState6[0],
      setFundHouses = _useState6[1];
    var _useState7 = (0, _react.useState)(props.categorySelections),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      categorySelections = _useState8[0],
      setCategorySelections = _useState8[1];
    var _useState9 = (0, _react.useState)(props.fundHouseSelections),
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      fundHouseSelections = _useState10[0],
      setFundHouseSelections = _useState10[1];
    (0, _react.useEffect)(function () {
      setVisible(props.show);
    }, [props.show]);
    (0, _react.useEffect)(function () {
      setCategories(props.categories);
    }, [props.categories]);
    (0, _react.useEffect)(function () {
      setFundHouses(props.fundHouses);
    }, [props.fundHouses]);
    (0, _react.useEffect)(function () {
      setFundHouseSelections(props.fundHouseSelections);
    }, [props.fundHouseSelections]);
    (0, _react.useEffect)(function () {
      setCategorySelections(props.categorySelections);
    }, [props.categorySelections]);
    var _goBack = function _goBack() {
      props.onClose();
    };
    var _onSelectCategory = function _onSelectCategory(id, is_active) {
      if (id == null) {
        setCategorySelections([null]);
        return false;
      }
      if (is_active == true) {
        var item_index = categorySelections.indexOf(id);
        var new_arr = (0, _toConsumableArray2.default)(categorySelections);
        new_arr.splice(item_index, 1);
        new_arr.length == 0 ? setCategorySelections([null]) : setCategorySelections(new_arr);
      } else {
        var _new_arr = (0, _toConsumableArray2.default)(categorySelections);
        var is_all = _new_arr.includes(null);
        if (is_all) {
          _new_arr.splice(0, 1);
        }
        _new_arr.push(id);
        _new_arr.length == categories.length - 1 ? setCategorySelections([null]) : setCategorySelections(_new_arr);
      }
    };
    var _onSelectFund = function _onSelectFund(id, is_active) {
      if (id == null) {
        setFundHouseSelections([null]);
        return false;
      }
      if (is_active == true) {
        var item_index = fundHouseSelections.indexOf(id);
        var new_arr = (0, _toConsumableArray2.default)(fundHouseSelections);
        new_arr.splice(item_index, 1);
        new_arr.length == 0 ? setFundHouseSelections([null]) : setFundHouseSelections(new_arr);
      } else {
        var _new_arr2 = (0, _toConsumableArray2.default)(fundHouseSelections);
        var is_all = _new_arr2.includes(null);
        if (is_all) {
          _new_arr2.splice(0, 1);
        }
        _new_arr2.push(id);
        _new_arr2.length == fundHouses.length - 1 ? setFundHouseSelections([null]) : setFundHouseSelections(_new_arr2);
      }
    };
    var _clearAll = function _clearAll() {
      setCategorySelections([null]);
      setFundHouseSelections([null]);
    };
    var _applyFilter = function _applyFilter() {
      var filter_data = {
        category_code: categorySelections,
        amc_code: fundHouseSelections
      };
      _Store.Store.dispatch({
        type: 'EXPLORE_FUNDS_FILTER',
        payload: filter_data
      });
      props.onFilter(categorySelections, fundHouseSelections);
    };
    return (0, _jsxRuntime.jsxs)(_reactNative.Modal, {
      animationType: 'fade',
      statusBarTranslucent: true,
      transparent: true,
      visible: visible,
      onRequestClose: function onRequestClose() {
        return _goBack();
      },
      children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableWithoutFeedback, {
        children: (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.flexGrowOne, _Theme.Styles.backgroundColorModal]
        })
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.justifyFlexEnd, _Theme.Styles.backgroundColorModal, _Theme.Styles.maxHeightFull70],
        children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.flexGrowOne, _Theme.Styles.backgroundColorWhite, _Theme.Styles.padding16, _Theme.Styles.borderTopLeftRadius16, _Theme.Styles.borderTopRightRadius16],
          children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.rowSpaceCenter, _Theme.Styles.marginBottom16],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight23],
              children: "Filter"
            }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
              activeOpacity: _Theme.CONSTANTS.activeOpacity,
              onPress: function onPress() {
                return _clearAll();
              },
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeBold, _Theme.Styles.colorPrimary, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24],
                children: "Clear all"
              })
            })]
          }), (0, _jsxRuntime.jsxs)(_reactNative.ScrollView, {
            showsVerticalScrollIndicator: false,
            bounces: false,
            children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginBottom8],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorLiteGrey, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24],
                children: "Category"
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.FlatList, {
              data: categories,
              horizontal: true,
              bounces: false,
              keyExtractor: function keyExtractor(item, i) {
                return "key-" + i;
              },
              showsHorizontalScrollIndicator: false,
              contentContainerStyle: [_Theme.Styles.fullWidth, _Theme.Styles.flexWrap],
              renderItem: function renderItem(_ref) {
                var item = _ref.item,
                  index = _ref.index;
                return (0, _jsxRuntime.jsx)(_reactNative.View, {
                  style: [_Theme.Styles.marginBottom8],
                  children: (0, _jsxRuntime.jsx)(_Chip.FilterChip, {
                    chip: item,
                    type: 1,
                    selections: categorySelections,
                    onSelect: _onSelectCategory
                  })
                });
              }
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginVertical8],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorLiteGrey, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24],
                children: "Fund House"
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.FlatList, {
              data: fundHouses,
              horizontal: true,
              bounces: false,
              keyExtractor: function keyExtractor(item, i) {
                return "key-" + i;
              },
              showsHorizontalScrollIndicator: false,
              contentContainerStyle: [_Theme.Styles.fullWidth, _Theme.Styles.flexWrap],
              renderItem: function renderItem(_ref2) {
                var item = _ref2.item,
                  index = _ref2.index;
                return (0, _jsxRuntime.jsx)(_reactNative.View, {
                  style: [_Theme.Styles.marginBottom8],
                  children: (0, _jsxRuntime.jsx)(_Chip.FilterChip, {
                    chip: item,
                    type: 2,
                    selections: fundHouseSelections,
                    onSelect: _onSelectFund
                  })
                });
              }
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginBottom32]
            })]
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.rowCenter, _Theme.Styles.paddingVertical8, _Theme.Styles.spaceBetween, _Theme.Styles.backgroundColorWhite, _reactNative.Platform.OS == 'ios' && _Theme.Styles.bottom12],
            children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.flexTwo, _Theme.Styles.marginRight8],
              children: (0, _jsxRuntime.jsx)(_Button.LineButton, {
                label: 'Cancel',
                color: _Theme.COLORS.ERR_RED,
                onPress: function onPress() {
                  return _goBack();
                }
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.flexTwo, _Theme.Styles.marginLeft8],
              children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
                type: 2,
                label: "Filter",
                onPress: function onPress() {
                  return _applyFilter();
                }
              })
            })]
          })]
        })
      })]
    });
  }
