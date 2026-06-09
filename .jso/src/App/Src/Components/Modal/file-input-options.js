  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaView = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[6]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  var _default = exports.default = (0, _react.memo)(FileInputOptions);
  function FileInputOptions(props) {
    var _useState = (0, _react.useState)(props.show),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      visible = _useState2[0],
      setVisible = _useState2[1];
    var _goBack = function _goBack() {
      props.onClose();
    };
    var _handleOnPress = function _handleOnPress(option) {
      props.onSelect(option);
    };
    return (0, _jsxRuntime.jsxs)(_reactNative.Modal, {
      statusBarTranslucent: true,
      animationType: "fade",
      transparent: true,
      visible: visible,
      onRequestClose: function onRequestClose() {
        return _goBack();
      },
      children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableWithoutFeedback, {
        onPress: function onPress() {
          return _goBack();
        },
        children: (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.backgroundColorModal, _Theme.Styles.flexOne]
        })
      }), (0, _jsxRuntime.jsx)(_reactNativeSafeAreaView.default, {
        style: [_Theme.Styles.flexGrowOne, _Theme.Styles.justifyFlexEnd, _Theme.Styles.backgroundColorModal, _Theme.Styles.maxHeightFull70],
        children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.padding24, _Theme.Styles.borderTopLeftRadius16, _Theme.Styles.borderTopRightRadius16],
          children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.paddingBottom32],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.fontSize16, _Theme.Styles.lineHeight26, _Theme.Styles.poppinsMedium, _Theme.Styles.colorBlackTheme, _Theme.Styles.paddingTop4],
              children: "Select a source"
            }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
              activeOpacity: _Theme.CONSTANTS.activeOpacity,
              onPress: function onPress() {
                return _goBack(true);
              },
              style: [_Theme.Styles.backgroundColorGreyWhite, _Theme.Styles.alignSelfCenter, _Theme.Styles.borderRadius20, _Theme.Styles.padding2],
              children: (0, _jsxRuntime.jsx)(Icon, {
                name: 'close',
                size: _Theme.CONSTANTS.Width20,
                color: _Theme.COLORS.SECONDARY_COLOR
              })
            })]
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.paddingBottom24],
            children: [(0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
              activeOpacity: _Theme.CONSTANTS.activeOpacity,
              onPress: function onPress() {
                return _handleOnPress(1);
              },
              children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.heightWidth48, _Theme.Styles.backgroundColorGreyWhite, _Theme.Styles.borderRadius25, _Theme.Styles.center],
                children: (0, _jsxRuntime.jsx)(Icon, {
                  name: 'camera',
                  size: _Theme.CONSTANTS.Width20,
                  color: _Theme.COLORS.BLACK_DARK
                })
              }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.paddingTop12],
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.fontSize12, _Theme.Styles.lineHeight14, _Theme.Styles.poppinsRegular, _Theme.Styles.colorBlack, _Theme.Styles.textAlignCenter],
                  children: "Camera"
                })
              })]
            }), (0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
              activeOpacity: _Theme.CONSTANTS.activeOpacity,
              style: [_Theme.Styles.marginLeft30],
              onPress: function onPress() {
                return _handleOnPress(2);
              },
              children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.heightWidth48, _Theme.Styles.backgroundColorGreyWhite, _Theme.Styles.borderRadius25, _Theme.Styles.center],
                children: (0, _jsxRuntime.jsx)(Icon, {
                  name: 'gallery',
                  size: _Theme.CONSTANTS.Width20,
                  color: _Theme.COLORS.BLACK_DARK
                })
              }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.paddingTop12],
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.fontSize12, _Theme.Styles.lineHeight14, _Theme.Styles.poppinsRegular, _Theme.Styles.colorBlack, _Theme.Styles.textAlignCenter],
                  children: "Gallery"
                })
              })]
            })]
          })]
        })
      })]
    });
  }
