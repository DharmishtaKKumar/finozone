  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = NotificationCard;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[5]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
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
    return (0, _jsxRuntime.jsx)(_reactNative.SafeAreaView, {
      style: [_Theme.Styles.flexTwo],
      children: (0, _jsxRuntime.jsx)(_reactNative.View, {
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
      })
    });
  }
