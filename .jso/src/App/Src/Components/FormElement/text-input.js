  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[0]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[1]);
  var _Theme = _$$_REQUIRE(_dependencyMap[2]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[3]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  var _default = exports.default = (0, _react.memo)(CustomTextInput);
  function CustomTextInput(props) {
    function _onfocus() {
      props.onFocus && props.onFocus();
    }
    function _onBlur() {
      props.onEndEditing && props.onEndEditing();
    }
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      children: [props.label && (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.marginBottom8],
        children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
          style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.colorSecondaryGrey],
          children: [props.label, props.isMandatory == true && (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.colorRed],
            children: "*"
          })]
        })
      }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.height52],
        children: [(0, _jsxRuntime.jsx)(_reactNative.TextInput, {
          value: props.value,
          ref: props.inputRef,
          keyboardType: props.keyboardType,
          returnKeyType: props.returnKeyType,
          maxLength: props.maxLength && props.maxLength,
          placeholder: props.placeHolder,
          placeholderTextColor: _Theme.COLORS.LIGHT_SILVER,
          autoCorrect: false,
          spellCheck: false,
          caretHidden: false,
          autoCapitalize: props.autoCapitalize && props.autoCapitalize,
          autoFocus: props.autoFocus && props.autoFocus,
          editable: props.editable && props.editable,
          cursorColor: _Theme.COLORS.PRIMARY_COLOR,
          style: [_Theme.Styles.fullWidth, _Theme.Styles.height52, _Theme.Styles.backgroundColorWhite, _Theme.Styles.colorBlackTheme, _Theme.Styles.manropeRegular, _Theme.Styles.fontSize14, _Theme.Styles.borderRadius8, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorLiteLightGreyish, _Theme.Styles.paddingHorizontal16],
          onChangeText: props.onChangeText,
          onSubmitEditing: props.onSubmitEditing,
          onFocus: function onFocus() {
            return _onfocus();
          },
          onBlur: function onBlur() {
            return _onBlur();
          }
        }), props.icon && (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.position, props.iconStyle, _Theme.Styles.alignSelfFlexEnd, _Theme.Styles.center, _Theme.Styles.fullHeight, _Theme.Styles.paddingHorizontal16],
          children: (0, _jsxRuntime.jsx)(Icon, {
            name: props.icon,
            style: props.iconStyle ? props.iconStyle : null,
            size: props.iconSize ? props.iconSize : _Theme.CONSTANTS.Width24,
            color: props.iconColor ? props.iconColor : _Theme.COLORS.LIGHT_SILVER
          })
        }), props.text && (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
          activeOpacity: _Theme.CONSTANTS.activeOpacity,
          disabled: props.disableButton,
          onPress: function onPress() {
            return props.onPressText();
          },
          style: [_Theme.Styles.position, _Theme.Styles.alignSelfFlexEnd, _Theme.Styles.center, _Theme.Styles.fullHeight, _Theme.Styles.paddingHorizontal16],
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.colorPrimary, _Theme.Styles.manropeMedium, _Theme.Styles.lineHeight20, _Theme.Styles.fontSize12],
            children: props.text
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
  ;
  CustomTextInput.defaultProps = {
    disableButton: false
  };
