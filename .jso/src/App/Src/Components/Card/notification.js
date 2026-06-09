  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = NotificationCard;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[4]);
  var _Theme = _$$_REQUIRE(_dependencyMap[5]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[6]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  function NotificationCard(props) {
    var _useState = (0, _react.useState)(props.data),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      data = _useState2[0],
      setData = _useState2[1];
    (0, _react.useEffect)(function () {
      setData(props.data);
    }, [props.data]);
    function _handleNotification() {
      props.onPress(props.data);
    }
    ;
    return (0, _jsxRuntime.jsx)(_reactNative.View, {
      style: [_Theme.Styles.paddingBottom16],
      children: (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
        activeOpacity: _Theme.CONSTANTS.activeOpacity,
        disabled: data.is_general == false && data.notification_type == 1 ? false : true,
        onPress: function onPress() {
          return _handleNotification();
        },
        children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.borderRadius16, _Theme.Styles.paddingTop16, _Theme.Styles.paddingBottom16, _Theme.Styles.paddingHorizontal16, props.data.is_read == true ? _Theme.Styles.backgroundColorGreyWhite : _Theme.Styles.backgroundColorWhite, _Theme.Styles.borderWidth1, _Theme.Styles.boxShadow, _Theme.Styles.borderColorGreyishWhite],
          children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.spaceBetween],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeSemiBold, _Theme.Styles.lineHeight24, _Theme.Styles.width278, data.is_general == false && data.notification_type == 1 ? _Theme.Styles.colorBlackTheme : _Theme.Styles.colorLiteGrey],
              children: data.message
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              children: data.is_general == false && data.notification_type == 1 ? (0, _jsxRuntime.jsx)(Icon, {
                name: "down",
                size: _Theme.CONSTANTS.Width24,
                color: _Theme.COLORS.PRIMARY_COLOR,
                style: [_Theme.Styles.transForm270]
              }) : null
            })]
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.paddingTop6, props.data.is_read == true ? _Theme.Styles.backgroundColorGreyWhite : _Theme.Styles.backgroundColorWhite],
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.colorBlack, _Theme.Styles.manropeMedium, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight22, _Theme.Styles.colorGunSmokeGrey],
              children: data.created
            })
          })]
        })
      })
    });
  }
