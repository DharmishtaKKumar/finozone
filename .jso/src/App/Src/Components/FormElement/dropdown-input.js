  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _native = _$$_REQUIRE(_dependencyMap[4]);
  var _Theme = _$$_REQUIRE(_dependencyMap[5]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[6]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  var _default = exports.default = (0, _react.memo)(DropdownList);
  function DropdownList(props) {
    var searchRef = (0, _react.useRef)();
    var navigation = (0, _native.useNavigation)();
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
      _useState0 = (0, _slicedToArray2.default)(_useState9, 2),
      showModal = _useState0[0],
      setShowModal = _useState0[1];
    var _useState1 = (0, _react.useState)(''),
      _useState10 = (0, _slicedToArray2.default)(_useState1, 2),
      searchQuery = _useState10[0],
      setSearchQuery = _useState10[1];
    var _useState11 = (0, _react.useState)(false),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      isSearchFocused = _useState12[0],
      setIsSearchFocused = _useState12[1];
    var _useState13 = (0, _react.useState)(0),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      keyBoardOffsetHeight = _useState14[0],
      setKeyboardOffsetHeight = _useState14[1];
    (0, _react.useEffect)(function () {
      var keyboardWillShowListener = _reactNative.Keyboard.addListener('keyboardDidShow', function (e) {
        setKeyboardOffsetHeight(e.endCoordinates.height);
      });
      var keyboardWillHideListener = _reactNative.Keyboard.addListener('keyboardDidHide', function () {
        setKeyboardOffsetHeight(0);
      });
      return function () {
        keyboardWillHideListener.remove();
        keyboardWillShowListener.remove();
      };
    }, []);
    (0, _react.useEffect)(function () {
      if (props.type == undefined) {
        setData(props.data);
        setSelectedId(props.selectedId);
        if (props.selectedId == null) {
          setLabel(props.label);
          setValue('');
        } else if (props.selectedId && typeof props.selectedId === 'string' && props.selectedId.trim() !== '') {
          setValue(props.selectedId);
        } else {
          var _props$data;
          var index = props == null ? undefined : (_props$data = props.data) == null ? undefined : _props$data.findIndex(function (item, ind) {
            return item.id == props.selectedId;
          });
          if (index != undefined) {
            if (index != -1) {
              setLabel(props != null && props.data[index].display_name ? props == null ? undefined : props.data[index].display_name : props == null ? undefined : props.data[index].reason);
              setValue(props != null && props.data[index].display_name ? props == null ? undefined : props.data[index].display_name : props == null ? undefined : props.data[index].reason);
            }
          }
        }
      } else {
        setData(props.data);
        setSelectedId(props.selectedId.id);
        if (props.selectedId.id == null) {
          setLabel(props.label);
          setValue(props.selectedId.name);
        } else if (props.selectedId.id && typeof props.selectedId.id === 'string' && props.selectedId.name.trim() !== '') {
          setValue(props.selectedId.name);
        } else {
          var _props$data2;
          var _index = props == null ? undefined : (_props$data2 = props.data) == null ? undefined : _props$data2.findIndex(function (item, ind) {
            return item.id == props.selectedId.id;
          });
          if (_index != undefined) {
            if (_index != -1) {
              setLabel(props == null ? undefined : props.data[_index].display_name);
              setValue(props == null ? undefined : props.data[_index].display_name);
            }
          }
        }
      }
    }, [props.selectedId, props == null ? undefined : props.data, props.type]);
    var _onClose = function _onClose() {
      setShowModal(false);
      setData(props.data);
      setSearchQuery('');
    };
    var _handleSelect = function _handleSelect(item) {
      _reactNative.Keyboard.dismiss();
      props.onSelect(item.id, true, item.display_name ? item.display_name : item.reason);
      setSearchQuery('');
      setShowModal(false);
    };
    var _handleSearch = function _handleSearch(val) {
      setSearchQuery(val);
      if (searchQuery.length < val.length) {
        var new_text_value = val;
        var filtered_list = data.filter(function (item) {
          return item.display_name.toLowerCase().includes(new_text_value.toLowerCase());
        });
        if (filtered_list.length == []) {
          var created_list = [{
            display_name: new_text_value,
            id: null
          }];
          setData(created_list);
        } else {
          setData(filtered_list);
        }
      } else {
        setData(props.data);
      }
    };
    var _handleQuery = function _handleQuery() {
      setSearchQuery('');
      setData(props.data);
    };
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.marginBottom8],
        children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
          style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.colorSecondaryGrey],
          children: [props.name, props.isMandatory == true && (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.colorRed],
            children: "*"
          })]
        })
      }), (0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
        activeOpacity: _Theme.CONSTANTS.activeOpacity7,
        disabled: props.disabled && props.disabled,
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
          children: props.loader == true ? (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
            color: _Theme.COLORS.THEME_BLACK,
            size: _Theme.CONSTANTS.Width14
          }) : (0, _jsxRuntime.jsx)(Icon, {
            name: 'chevron-right',
            size: _Theme.CONSTANTS.Width14,
            color: _Theme.COLORS.THEME_BLACK,
            style: [_Theme.Styles.transForm90]
          })
        })]
      }), showModal == true && (0, _jsxRuntime.jsxs)(_reactNative.Modal, {
        statusBarTranslucent: true,
        animationType: 'fade',
        transparent: true,
        visible: showModal,
        onRequestClose: function onRequestClose() {
          return _onClose();
        },
        children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableWithoutFeedback, {
          children: (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.backgroundColorModal, _Theme.Styles.flexOne]
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.KeyboardAvoidingView, {
          behavior: 'padding',
          enabled: keyBoardOffsetHeight != 0,
          style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorBlur],
          keyboardShouldPersistTaps: 'always',
          children: (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.flexOne, _Theme.Styles.justifyFlexEnd, _Theme.Styles.backgroundColorModal, _Theme.Styles.maxHeightkFull75],
            children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.paddingTop16, _Theme.Styles.paddingBottom24, _Theme.Styles.borderTopLeftRadius16, _Theme.Styles.borderTopRightRadius16],
              children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingBottom20],
                children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize18, _Theme.Styles.colorBlackTheme, _Theme.Styles.lineHeight24],
                  children: props.name
                }), (0, _jsxRuntime.jsx)(Icon, {
                  name: 'close',
                  onPress: function onPress() {
                    return _onClose();
                  },
                  size: _Theme.CONSTANTS.Width22,
                  color: _Theme.COLORS.THEME_BLACK
                })]
              }), props.searchInput == true && (0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.rowCenter, _Theme.Styles.marginHorizontal16, _Theme.Styles.width328, _Theme.Styles.height40, _Theme.Styles.borderRadius12, _Theme.Styles.paddingHorizontal16, _Theme.Styles.borderWidth1, _Theme.Styles.marginBottom16, isSearchFocused ? [_Theme.Styles.borderColorDarkerishGrey] : [_Theme.Styles.borderColorGrey77]],
                children: [(0, _jsxRuntime.jsx)(Icon, {
                  name: "search",
                  size: _Theme.CONSTANTS.Width14,
                  color: _Theme.COLORS.BLACK
                }), (0, _jsxRuntime.jsx)(_reactNative.TextInput, {
                  style: [_Theme.Styles.flexOne, _Theme.Styles.height40, _Theme.Styles.lineHeight17, _Theme.Styles.marginTop4, _Theme.Styles.marginLeft8, _Theme.Styles.fontSize12, _Theme.Styles.manropeRegular, _Theme.Styles.colorBlack],
                  allowFontScaling: false,
                  value: searchQuery,
                  ref: searchRef,
                  returnKeyType: 'done',
                  keyboardType: 'default',
                  placeholder: 'Search by city name',
                  selectionColor: _Theme.COLORS.DARKISH_GREY,
                  placeholderTextColor: _Theme.COLORS.LIGHT_GREY,
                  cursorColor: _Theme.COLORS.PRIMARY_COLOR,
                  onFocus: function onFocus() {
                    return setIsSearchFocused(true);
                  },
                  onBlur: function onBlur() {
                    return setIsSearchFocused(false);
                  },
                  onSubmitEditing: function onSubmitEditing() {
                    return searchRef.current.blur();
                  },
                  onChangeText: function onChangeText(val) {
                    return _handleSearch(val);
                  }
                }), searchQuery != null && searchQuery.length != 0 && (0, _jsxRuntime.jsx)(_reactNative.View, {
                  children: (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                    activeOpacity: _Theme.CONSTANTS.activeOpacity,
                    hitSlop: {
                      bottom: 10,
                      left: 10,
                      right: 10,
                      top: 10
                    },
                    onPress: function onPress() {
                      return _handleQuery('', true);
                    },
                    children: (0, _jsxRuntime.jsx)(Icon, {
                      name: 'close',
                      size: _Theme.CONSTANTS.Width14,
                      color: _Theme.COLORS.BLACK,
                      style: [_Theme.Styles.marginLeft8]
                    })
                  })
                })]
              }), (0, _jsxRuntime.jsx)(_reactNative.FlatList, {
                data: data,
                vertical: true,
                showsVerticalScrollIndicator: false,
                keyboardShouldPersistTaps: 'always',
                contentContainerStyle: _Theme.Styles.paddingBottom24,
                keyExtractor: function keyExtractor(item, i) {
                  return "key-" + i;
                },
                renderItem: function renderItem(_ref) {
                  var item = _ref.item,
                    index = _ref.index;
                  return ((0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
                      activeOpacity: _Theme.CONSTANTS.activeOpacity7,
                      style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, item.id == props.selectedId ? _Theme.Styles.backgroundColorSnowSolid : _Theme.Styles.backgroundColorWhite, _Theme.Styles.paddingBottom12],
                      onPress: function onPress() {
                        return _handleSelect(item);
                      },
                      children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                        style: [_Theme.Styles.paddingTop6, _Theme.Styles.fontSize16, _Theme.Styles.paddingHorizontal16, item.id == props.selectedId ? [_Theme.Styles.colorPrimary, _Theme.Styles.manropeSemiBold] : [_Theme.Styles.colorDarkQuartz, _Theme.Styles.manropeRegular], _Theme.Styles.lineHeight24],
                        children: item.display_name ? item.display_name : item.reason
                      }), item.id == props.selectedId && (0, _jsxRuntime.jsx)(Icon, {
                        name: "done",
                        style: [_Theme.Styles.paddingRight16, _Theme.Styles.paddingTop10],
                        size: _Theme.CONSTANTS.Width18,
                        color: _Theme.COLORS.PRIMARY_COLOR
                      })]
                    })
                  );
                }
              })]
            })
          })
        })]
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.height24],
        children: props.error && props.error.length != 0 && (0, _jsxRuntime.jsxs)(_reactNative.Text, {
          style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight20, _Theme.Styles.colorRed],
          numberOfLines: 1,
          children: ['* ', props.error]
        })
      })]
    });
  }
