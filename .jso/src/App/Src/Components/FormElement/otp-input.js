  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = OtpInput;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[5]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function OtpInput(props) {
    var _useState = (0, _react.useState)(''),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      value = _useState2[0],
      setValue = _useState2[1];
    var _useState3 = (0, _react.useState)(props.error),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      error = _useState4[0],
      setError = _useState4[1];
    var _useState5 = (0, _react.useState)(false),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      isKeyboardVisible = _useState6[0],
      setKeyboardVisible = _useState6[1];
    (0, _react.useEffect)(function () {
      var keyboardDidShowListener = _reactNative.Keyboard.addListener('keyboardDidShow', function () {
        setKeyboardVisible(true);
      });
      var keyboardDidHideListener = _reactNative.Keyboard.addListener('keyboardDidHide', function () {
        setKeyboardVisible(false);
      });
      return function () {
        keyboardDidHideListener.remove();
        keyboardDidShowListener.remove();
      };
    }, []);
    (0, _react.useEffect)(function () {
      setError(props.error);
    }, [props.error]);
    (0, _react.useEffect)(function () {
      if (props.pinInvalid) {
        setValue("");
      }
    }, [props.pinInvalid]);
    (0, _react.useEffect)(function () {
      if (value.length > 3) {
        props.onChangeValue(true, value);
      } else {
        props.onChangeValue(false, value);
      }
    }, [value]);
    (0, _react.useEffect)(function () {
      if (props.pinInvalid === true) {
        setTimeout(function () {
          value.length = 0;
          setValue('');
        }, 800);
      }
    });
    var _onFocus = function _onFocus() {
      props.onFocus && props.onFocus();
    };
    function _focusFields() {
      props.inputRef.current.focus();
      if (isKeyboardVisible == false) {
        props.inputRef.current.blur();
        props.inputRef.current.focus();
      }
    }
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      style: [],
      children: [props.label && (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.marginBottom8],
        children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
          style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.colorSecondary],
          children: [props.label, props.isMandatory == true && (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.colorRed],
            children: "*"
          })]
        })
      }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.row, _Theme.Styles.justifyFlexStart],
        children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
          activeOpacity: _Theme.CONSTANTS.activeOpacity,
          style: [_Theme.Styles.height52Width48, _Theme.Styles.borderRadius8, _Theme.Styles.center, _Theme.Styles.borderWidth1, _Theme.Styles.backgroundColorWhite, error.length != 0 ? _Theme.Styles.borderColorErrorRed : _Theme.Styles.borderColorLiteDarkGreyish],
          onPress: function onPress() {
            return _focusFields();
          },
          children: !value.charAt(0) ? null : (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.heightWidth10, _Theme.Styles.borderRadius10, {
              backgroundColor: error.length != 0 ? _Theme.COLORS.ERR_RED : _Theme.COLORS.GUN_SMOKE_GREY
            }]
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
          activeOpacity: _Theme.CONSTANTS.activeOpacity,
          style: [_Theme.Styles.height52Width48, _Theme.Styles.borderRadius8, _Theme.Styles.center, _Theme.Styles.borderWidth1, _Theme.Styles.backgroundColorWhite, _Theme.Styles.marginLeft12, error.length != 0 ? _Theme.Styles.borderColorErrorRed : _Theme.Styles.borderColorLiteDarkGreyish],
          onPress: function onPress() {
            return _focusFields();
          },
          children: !value.charAt(1) ? null : (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.heightWidth10, _Theme.Styles.borderRadius10, {
              backgroundColor: error.length != 0 ? _Theme.COLORS.ERR_RED : _Theme.COLORS.GUN_SMOKE_GREY
            }]
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
          activeOpacity: _Theme.CONSTANTS.activeOpacity,
          style: [_Theme.Styles.height52Width48, _Theme.Styles.borderRadius8, _Theme.Styles.center, _Theme.Styles.borderWidth1, _Theme.Styles.backgroundColorWhite, _Theme.Styles.marginLeft12, error.length != 0 ? _Theme.Styles.borderColorErrorRed : _Theme.Styles.borderColorLiteDarkGreyish],
          onPress: function onPress() {
            return _focusFields();
          },
          children: !value.charAt(2) ? null : (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.heightWidth10, _Theme.Styles.borderRadius10, {
              backgroundColor: error.length != 0 ? _Theme.COLORS.ERR_RED : _Theme.COLORS.GUN_SMOKE_GREY
            }]
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
          activeOpacity: _Theme.CONSTANTS.activeOpacity,
          style: [_Theme.Styles.height52Width48, _Theme.Styles.center, _Theme.Styles.borderRadius8, _Theme.Styles.center, _Theme.Styles.borderWidth1, _Theme.Styles.backgroundColorWhite, _Theme.Styles.marginLeft12, error.length != 0 ? _Theme.Styles.borderColorErrorRed : _Theme.Styles.borderColorLiteDarkGreyish],
          onPress: function onPress() {
            return _focusFields();
          },
          children: !value.charAt(3) ? null : (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.heightWidth10, _Theme.Styles.borderRadius10, {
              backgroundColor: error.length != 0 ? _Theme.COLORS.ERR_RED : _Theme.COLORS.GUN_SMOKE_GREY
            }]
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.TextInput, {
          value: value,
          ref: props.inputRef,
          caretHidden: true,
          maxLength: 4,
          keyboardType: 'number-pad',
          returnKeyType: 'done',
          allowFontScaling: false,
          style: [_Theme.Styles.width32, _Theme.Styles.height52, {
            color: 'transparent'
          }],
          autoFocus: props.autoFocus,
          onFocus: function onFocus() {
            return _onFocus();
          },
          onChangeText: function onChangeText(val) {
            return setValue(val);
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
  ;
