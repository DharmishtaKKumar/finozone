  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = HoldingsFilterModal;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _Chip = _$$_REQUIRE(_dependencyMap[5]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[6]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function HoldingsFilterModal(props) {
    var _useState = (0, _react.useState)(props.show),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      visible = _useState2[0],
      setVisible = _useState2[1];
    var _useState3 = (0, _react.useState)(props.categories),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      categories = _useState4[0],
      setCategories = _useState4[1];
    var _useState5 = (0, _react.useState)(props.selectedId),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      selectedId = _useState6[0],
      setSelectedId = _useState6[1];
    (0, _react.useEffect)(function () {
      setVisible(props.show);
    }, [props.show]);
    (0, _react.useEffect)(function () {
      setCategories(props.categories);
    }, []);
    (0, _react.useEffect)(function () {
      setSelectedId(props.selectedId);
    }, [props.selectedId]);
    var _goBack = function _goBack() {
      props.onClose();
    };
    var _onSelectCategory = function _onSelectCategory(id, status) {
      setSelectedId(id);
    };
    var _clearAll = function _clearAll(id) {
      setSelectedId(id);
    };
    var _applyFilter = function _applyFilter() {
      props.onChangeFilter(selectedId);
      props.onClose();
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
        style: [_Theme.Styles.flexOne, _Theme.Styles.justifyFlexEnd, _Theme.Styles.backgroundColorModal],
        children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.paddingBottom24, _Theme.Styles.paddingTop16, _Theme.Styles.borderTopLeftRadius16, _Theme.Styles.borderTopRightRadius16],
          children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.paddingHorizontal16],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight23],
              children: "Filter"
            }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
              activeOpacity: _Theme.CONSTANTS.activeOpacity,
              onPress: function onPress() {
                return _clearAll(null);
              },
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeBold, _Theme.Styles.colorPrimary, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24],
                children: "Clear all"
              })
            })]
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.paddingTop17, _Theme.Styles.paddingHorizontal16],
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.fontSize16, _Theme.Styles.manropeBold, _Theme.Styles.lineHeight24, _Theme.Styles.colorLiteGrey],
              children: "Orders"
            })
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingTop10, _Theme.Styles.paddingBottom76],
            children: (0, _jsxRuntime.jsx)(_reactNative.FlatList, {
              data: categories,
              horizontal: true,
              keyExtractor: function keyExtractor(item, i) {
                return "key-" + i;
              },
              contentContainerStyle: [_Theme.Styles.fullWidth, _Theme.Styles.flexWrap],
              renderItem: function renderItem(_ref) {
                var item = _ref.item,
                  index = _ref.index;
                return (0, _jsxRuntime.jsx)(_reactNative.View, {
                  style: [_Theme.Styles.marginBottom8],
                  children: (0, _jsxRuntime.jsx)(_Chip.FilterChip, {
                    chip: item,
                    type: 3,
                    selections: [selectedId],
                    onSelect: _onSelectCategory
                  })
                });
              }
            })
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.paddingTop13, _Theme.Styles.row, _Theme.Styles.paddingHorizontal24, _Theme.Styles.spaceBetween],
            children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
              style: [_Theme.Styles.flexTwo, _Theme.Styles.marginRight12, _Theme.Styles.paddingVertical16],
              activeOpacity: _Theme.CONSTANTS.activeOpacity,
              onPress: function onPress() {
                return _goBack();
              },
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeBold, _Theme.Styles.colorPrimary, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24, _Theme.Styles.textAlignCenter],
                children: "Cancel"
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
              style: [_Theme.Styles.flexTwo, _Theme.Styles.borderRadius16, _Theme.Styles.marginLeft12, _Theme.Styles.paddingVertical16, _Theme.Styles.backgroundColorPrimary],
              activeOpacity: _Theme.CONSTANTS.activeOpacity,
              onPress: function onPress() {
                return _applyFilter();
              },
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeBold, _Theme.Styles.colorWhite, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24, _Theme.Styles.textAlignCenter],
                children: "Filter"
              })
            })]
          })]
        })
      })]
    });
  }
