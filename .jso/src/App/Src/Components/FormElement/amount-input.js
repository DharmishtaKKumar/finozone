  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _converter = _$$_REQUIRE(_dependencyMap[4]);
  var _Theme = _$$_REQUIRE(_dependencyMap[5]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[6]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  var _default = exports.default = (0, _react.memo)(AmountTextInput);
  function AmountTextInput(props) {
    var _useState = (0, _react.useState)(''),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      value = _useState2[0],
      setValue = _useState2[1];
    var _useState3 = (0, _react.useState)(null),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      maxLength = _useState4[0],
      setMaxLength = _useState4[1];
    (0, _react.useEffect)(function () {
      setValue(props.value);
    }, [props.value]);
    (0, _react.useEffect)(function () {
      var extended_length = props.maxLength == 7 ? 2 : 3;
      setMaxLength(props.maxLength + extended_length);
    }, [props.maxLength]);
    (0, _react.useEffect)(function () {
      var formatted_value = value == '' ? '' : typeof value != 'string' ? value.toString().replace(/[^0-9]/g, '') : value.replace(/[^0-9]/g, '');
      var extraLength = formatted_value.length - props.maxLength;
      formatted_value = formatted_value.length > props.maxLength ? formatted_value.slice(0, -extraLength) : formatted_value;
      if (Number(formatted_value) != 0) {
        formatted_value = (0, _converter._formatToRupees)(formatted_value);
        setValue(formatted_value);
      }
    }, [value]);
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
          style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.manropeSemiBold, props.labelColor == undefined ? _Theme.Styles.colorSecondaryGrey : {
            color: props.labelColor
          }],
          children: [props.label, props.isMandatory == true && (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.colorRed],
            children: "*"
          })]
        })
      }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.height52, _Theme.Styles.row, _Theme.Styles.alignItemsCenter, _Theme.Styles.borderWidth1, _Theme.Styles.borderRadius8, _Theme.Styles.borderColorLiteLightGreyish, _Theme.Styles.backgroundColorWhite, _Theme.Styles.paddingHorizontal16],
        children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight17, _Theme.Styles.colorBlackTheme],
          children: "\u20B9"
        }), (0, _jsxRuntime.jsx)(_reactNative.TextInput, {
          value: value,
          labelcolor: props.labelColor,
          ref: props.inputRef,
          keyboardType: props.keyboardType && props.keyboardType,
          returnKeyType: props.returnKeyType && props.returnKeyType,
          editable: props.editable != undefined ? props.editable : true,
          maxLength: props.maxLength && maxLength,
          placeholder: props.placeHolder && props.placeHolder,
          placeholderTextColor: _Theme.COLORS.LIGHT_SILVER,
          autoCorrect: false,
          spellCheck: false,
          cursorColor: _Theme.COLORS.PRIMARY_COLOR,
          style: [_Theme.Styles.fullWidth, _Theme.Styles.height52, _Theme.Styles.colorRaisinBlack, _Theme.Styles.lineHeight17, _Theme.Styles.manropeRegular, _Theme.Styles.fontSize14, _reactNative.Platform.OS == 'ios' && _Theme.Styles.paddingLeft4],
          onChangeText: function onChangeText(val) {
            var new_val = val.replace(/[^\w\s]/gi, '');
            new_val = Number(new_val) == 0 ? new_val : new_val.slice(0, props.maxLength).replace(/^0+/, '');
            props.onChangeText(Number(new_val));
          },
          onSubmitEditing: props.onSubmitEditing,
          onFocus: function onFocus() {
            return _onfocus();
          },
          onBlur: function onBlur() {
            return _onBlur();
          }
        })]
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
