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
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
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
