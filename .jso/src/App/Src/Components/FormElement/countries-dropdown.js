  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[5]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  var _default = exports.default = (0, _react.memo)(CountriesDropdown);
  function CountriesDropdown(props) {
    var _useState = (0, _react.useState)(props.data),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      data = _useState2[0],
      setData = _useState2[1];
    var _useState3 = (0, _react.useState)(props.selectedId),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      selectedId = _useState4[0],
      setSelectedId = _useState4[1];
    var _useState5 = (0, _react.useState)(props.label),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      label = _useState6[0],
      setLabel = _useState6[1];
    var _useState7 = (0, _react.useState)(''),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      value = _useState8[0],
      setValue = _useState8[1];
    var _useState9 = (0, _react.useState)(false),
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      showModal = _useState10[0],
      setShowModal = _useState10[1];
    var _useState11 = (0, _react.useState)(''),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      searchQuery = _useState12[0],
      setSearchQuery = _useState12[1];
    (0, _react.useEffect)(function () {
      setSelectedId(props.selectedId);
      setData(props.data);
      if (props.selectedId == null) {
        setLabel(props.label);
        setValue('');
      } else {
        var index = props.data.findIndex(function (item, ind) {
          return item.id == props.selectedId;
        });
        if (index != -1) {
          setLabel(props.data[index].name);
          setValue(props.data[index].name);
        }
      }
    }, [props.selectedId, props.data]);
    (0, _react.useEffect)(function () {
      _handleSearch();
    }, [searchQuery]);
    var _handleSearch = function _handleSearch() {
      if (searchQuery != '') {
        var filter_data = props.data.filter(function (item) {
          return item.name.toLowerCase().includes(searchQuery.toLowerCase());
        });
        setData(filter_data);
      } else {
        setData(props.data);
      }
    };
    var _onClose = function _onClose() {
      setShowModal(false);
    };
    var _handleSelect = function _handleSelect(item) {
      props.onSelect(item.id, true);
      setSearchQuery('');
      setShowModal(false);
    };
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.marginBottom8],
        children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
          style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.colorSecondary],
          children: [props.name, props.isMandatory == true && (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.colorRed],
            children: "*"
          })]
        })
      }), (0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
        activeOpacity: _Theme.CONSTANTS.activeOpacity7,
        onPress: function onPress() {
          return setShowModal(true);
        },
        children: [(0, _jsxRuntime.jsx)(_reactNative.TextInput, {
          value: value,
          placeholder: label,
          placeholderTextColor: _Theme.COLORS.LIGHT_SILVER,
          editable: false,
          style: [_Theme.Styles.fullWidth, _Theme.Styles.height52, _Theme.Styles.backgroundColorWhite, _Theme.Styles.colorBlackTheme, _Theme.Styles.manropeRegular, _Theme.Styles.fontSize14, _Theme.Styles.borderRadius8, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorLiteLightGreyish, _Theme.Styles.paddingHorizontal16],
          pointerEvents: "none"
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.position, _Theme.Styles.alignSelfFlexEnd, _Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingVertical18],
          children: (0, _jsxRuntime.jsx)(Icon, {
            name: 'chevron-right',
            size: _Theme.CONSTANTS.Width14,
            color: _Theme.COLORS.THEME_BLACK,
            style: [_Theme.Styles.transForm90]
          })
        })]
      }), showModal == true && (0, _jsxRuntime.jsx)(_reactNative.Modal, {
        statusBarTranslucent: true,
        animationType: "fade",
        transparent: true,
        visible: showModal,
        onRequestClose: function onRequestClose() {
          return _onClose();
        },
        children: (0, _jsxRuntime.jsx)(_reactNative.KeyboardAvoidingView, {
          style: [_Theme.Styles.flexGrowOne],
          enabled: true,
          behavior: _reactNative.Platform.OS == 'ios' ? null : 'height',
          children: (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.flexOne, _Theme.Styles.justifyFlexEnd, _Theme.Styles.backgroundColorModal],
            children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.fullHeight80, _Theme.Styles.paddingTop16, _Theme.Styles.borderTopLeftRadius16, _Theme.Styles.borderTopRightRadius16],
              children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingBottom20],
                children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize18, _Theme.Styles.colorBlack, _Theme.Styles.lineHeight24],
                  children: props.name
                }), (0, _jsxRuntime.jsx)(Icon, {
                  name: 'close',
                  onPress: function onPress() {
                    return _onClose();
                  },
                  size: _Theme.CONSTANTS.Width22,
                  color: _Theme.COLORS.THEME_BLACK
                })]
              }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingBottom16],
                children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
                  style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.colorBlackTheme, _Theme.Styles.borderWidth1, _Theme.Styles.borderRadius8, _Theme.Styles.borderColorLiteDarkGreyish, _Theme.Styles.paddingHorizontal10, _Theme.Styles.alignItemsCenter, _Theme.Styles.row, _Theme.Styles.spaceBetween],
                  children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
                    style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter],
                    children: [(0, _jsxRuntime.jsx)(Icon, {
                      name: "search",
                      size: _Theme.CONSTANTS.Width14,
                      color: _Theme.COLORS.BLACK
                    }), (0, _jsxRuntime.jsx)(_reactNative.TextInput, {
                      style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize14, _Theme.Styles.colorBlack, _Theme.Styles.marginLeft10, _Theme.Styles.marginRight10, _Theme.Styles.height44, _Theme.Styles.fullWidth80],
                      caretHidden: false,
                      contextMenuHidden: true,
                      autoFocus: false,
                      autoCorrect: false,
                      spellCheck: false,
                      returnKeyType: 'search',
                      selectionColor: _Theme.COLORS.PRIMARY_COLOR,
                      cursorColor: _Theme.COLORS.PRIMARY_COLOR,
                      value: searchQuery,
                      placeholder: 'Search your country',
                      placeholderTextColor: _Theme.COLORS.LIGHT_SILVER,
                      autoCapitalize: 'sentences',
                      onChangeText: function onChangeText(text) {
                        return setSearchQuery(text);
                      }
                    })]
                  }), searchQuery != '' && searchQuery != null && (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                    style: [_Theme.Styles.justifyCenter, _Theme.Styles.borderRadius10, _Theme.Styles.alignItemsCenter, _Theme.Styles.heightWidth20, _Theme.Styles.backgroundColorGreyWhite, _Theme.Styles.marginRight10],
                    activeOpacity: _Theme.CONSTANTS.activeOpacity,
                    onPress: function onPress() {
                      return setSearchQuery('');
                    },
                    children: (0, _jsxRuntime.jsx)(Icon, {
                      name: "close",
                      size: _Theme.CONSTANTS.Width14,
                      color: _Theme.COLORS.SECONDARY_COLOR
                    })
                  })]
                })
              }), (0, _jsxRuntime.jsx)(_reactNative.FlatList, {
                data: data,
                vertical: true,
                showsVerticalScrollIndicator: false,
                keyExtractor: function keyExtractor(item, i) {
                  return "key-" + i;
                },
                keyboardShouldPersistTaps: 'always',
                renderItem: function renderItem(_ref) {
                  var item = _ref.item,
                    index = _ref.index;
                  return (0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
                    activeOpacity: _Theme.CONSTANTS.activeOpacity7,
                    style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, item.id == props.selectedId ? _Theme.Styles.backgroundColorLightBlue : _Theme.Styles.backgroundColorWhite, _Theme.Styles.paddingBottom12],
                    onPress: function onPress() {
                      return _handleSelect(item);
                    },
                    children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                      style: [_Theme.Styles.manropeRegular, _Theme.Styles.paddingTop6, _Theme.Styles.fontSize16, _Theme.Styles.paddingHorizontal16, item.id == props.selectedId ? _Theme.Styles.colorPrimary : _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.lineHeight24],
                      children: item.name
                    }), item.id == props.selectedId && (0, _jsxRuntime.jsx)(Icon, {
                      name: "done",
                      style: [_Theme.Styles.paddingRight16, _Theme.Styles.paddingTop10],
                      size: _Theme.CONSTANTS.Width18,
                      color: _Theme.COLORS.PRIMARY_COLOR
                    })]
                  });
                }
              })]
            })
          })
        })
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.height24],
        children: props.error.length != 0 && (0, _jsxRuntime.jsxs)(_reactNative.Text, {
          style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight20, _Theme.Styles.colorRed],
          numberOfLines: 1,
          children: ['* ', props.error]
        })
      })]
    });
  }
