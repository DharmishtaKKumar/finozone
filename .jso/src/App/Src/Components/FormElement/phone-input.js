  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = PhoneTextInput;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[5]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function PhoneTextInput(props) {
    var _useState = (0, _react.useState)(props.value ? props.value : ''),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      value = _useState2[0],
      setValue = _useState2[1];
    var _useState3 = (0, _react.useState)(false),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      isKeyboardVisible = _useState4[0],
      setIsKeyboardVisible = _useState4[1];
    (0, _react.useEffect)(function () {
      var keyboardDidShowListener = _reactNative.Keyboard.addListener('keyboardDidShow', function () {
        setIsKeyboardVisible(true);
      });
      var keyboardDidHideListener = _reactNative.Keyboard.addListener('keyboardDidHide', function () {
        setIsKeyboardVisible(false);
      });
      return function () {
        keyboardDidHideListener.remove();
        keyboardDidShowListener.remove();
      };
    }, []);
    (0, _react.useEffect)(function () {
      if (props.onChangeStatus == true) {
        props.onChangeValue(value);
      }
    }, [value]);
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      children: [props.label && (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.marginBottom8],
        children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
          style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorSecondary, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24],
          children: [props.label, props.isMandatory == true && (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.colorRed],
            children: "*"
          })]
        })
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius8, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorLiteDarkGreyish],
        children: (0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
          activeOpacity: _Theme.CONSTANTS.activeOpacity,
          disabled: props.editable,
          style: [_Theme.Styles.borderRadius5, _Theme.Styles.row, _Theme.Styles.center],
          onPress: function onPress() {
            return props.onPressIcon ? props.onPressIcon() : null;
          },
          children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.heightWidth48, _Theme.Styles.center, _Theme.Styles.alignItemsCenter, _Theme.Styles.marginLeft16, _Theme.Styles.row],
            children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.height24, _Theme.Styles.center, _Theme.Styles.marginTop4],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeRegular, _Theme.Styles.lineHeight20, _Theme.Styles.fontSize14, _Theme.Styles.colorBlackTheme],
                children: "+91"
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.paddingHorizontal12],
              children: (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.height24, _Theme.Styles.width2, _Theme.Styles.backgroundColorSoftPeachGrey]
              })
            })]
          }), (0, _jsxRuntime.jsx)(_reactNative.TextInput, {
            value: value,
            style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.colorBlackTheme, _Theme.Styles.flexOne, _Theme.Styles.paddingRight24, _Theme.Styles.height56],
            ref: props.inputRef,
            maxLength: 10,
            editable: props.editable,
            keyboardType: 'number-pad',
            returnKeyType: 'done',
            cursorColor: _Theme.COLORS.PRIMARY_COLOR,
            placeholder: props.placeholder,
            placeholderTextColor: _Theme.COLORS.LIGHT_SILVER,
            autoFocus: false,
            onChangeStatus: props.onChangeStatus,
            onChangeText: function onChangeText(val) {
              return setValue(val);
            }
          })]
        })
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
