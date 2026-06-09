  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = ToastView;
  var _react = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[2]);
  var _reactNativeToastMessage = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[5]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  function ToastView(props) {
    var toastConfig = {
      success: function success(props) {
        return (0, _jsxRuntime.jsx)(_jsxRuntime.Fragment, {
          children: props.text1 != undefined && (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.backgroundColorPrimary, _Theme.Styles.borderRadius8, _Theme.Styles.margin8, _Theme.Styles.height48],
            children: (0, _jsxRuntime.jsx)(_reactNativeToastMessage.BaseToast, Object.assign({}, props, {
              style: [_Theme.Styles.fullWidth, _Theme.Styles.fullHeight, _Theme.Styles.row, _Theme.Styles.borderLeftColorPrimary],
              contentContainerStyle: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.backgroundColorPrimary],
              text1Style: [_Theme.Styles.fontSize12, _Theme.Styles.manropeRegular, _Theme.Styles.lineHeight22, _Theme.Styles.colorWhite],
              text1NumberOfLines: 10,
              renderTrailingIcon: function renderTrailingIcon() {
                return (0, _jsxRuntime.jsx)(_reactNative.View, {
                  style: [_Theme.Styles.justifyCenter, _Theme.Styles.paddingRight16, _Theme.Styles.backgroundColorPrimary, _Theme.Styles.borderTopRightRadius8, _Theme.Styles.borderBottomRightRadius8],
                  children: (0, _jsxRuntime.jsx)(Icon, {
                    name: 'close',
                    size: _Theme.CONSTANTS.Width24,
                    color: _Theme.COLORS.WHITE
                  })
                });
              }
            }))
          })
        });
      },
      failure: function failure(props) {
        return (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.row, _Theme.Styles.backgroundColorErrRed, _Theme.Styles.borderRadius8, _Theme.Styles.margin8, _Theme.Styles.height48],
          children: (0, _jsxRuntime.jsx)(_reactNativeToastMessage.BaseToast, Object.assign({}, props, {
            style: [_Theme.Styles.fullWidth, _Theme.Styles.fullHeight, _Theme.Styles.row, _Theme.Styles.borderLeftColorErrRed],
            contentContainerStyle: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.backgroundColorErrRed],
            text1Style: [_Theme.Styles.fontSize12, _Theme.Styles.manropeRegular, _Theme.Styles.lineHeight22, _Theme.Styles.colorWhite],
            text1NumberOfLines: 10,
            renderTrailingIcon: function renderTrailingIcon() {
              return (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.justifyCenter, _Theme.Styles.paddingRight16, _Theme.Styles.backgroundColorErrRed, _Theme.Styles.borderTopRightRadius8, _Theme.Styles.borderBottomRightRadius8],
                children: (0, _jsxRuntime.jsx)(Icon, {
                  name: 'close',
                  size: _Theme.CONSTANTS.Width24,
                  color: _Theme.COLORS.WHITE
                })
              });
            }
          }))
        });
      }
    };
    return (0, _jsxRuntime.jsx)(_reactNativeToastMessage.default, {
      position: "bottom",
      bottomOffset: 20,
      config: toastConfig,
      autoHide: true,
      onPress: function onPress() {
        _reactNativeToastMessage.default.hide();
      }
    });
  }
  ;
