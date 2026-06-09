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
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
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
    (0, _react.useEffect)(function () {}, [props.value]);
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
          children: [(props == null ? undefined : props.phone_country_code) == true && (0, _jsxRuntime.jsxs)(_reactNative.View, {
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
            value: props != null && props.value ? props.value : value,
            style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.colorBlackTheme, _Theme.Styles.flexOne, _Theme.Styles.paddingRight24, _Theme.Styles.height56, (props == null ? undefined : props.phone_country_code) == false && _Theme.Styles.marginLeft10],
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
