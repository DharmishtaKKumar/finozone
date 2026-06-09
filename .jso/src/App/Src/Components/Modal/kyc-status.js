  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = KYCStatusModal;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[5]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[6]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  function KYCStatusModal(props) {
    var _useState = (0, _react.useState)(props.show),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      visible = _useState2[0],
      setVisible = _useState2[1];
    var _useState3 = (0, _react.useState)(''),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      title = _useState4[0],
      setTitle = _useState4[1];
    var _useState5 = (0, _react.useState)(''),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      description = _useState6[0],
      setDescription = _useState6[1];
    var _useState7 = (0, _react.useState)(''),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      button = _useState8[0],
      setButton = _useState8[1];
    (0, _react.useEffect)(function () {
      setVisible(props.show);
    }, [props.show]);
    (0, _react.useEffect)(function () {
      switch (props.type) {
        case 1:
          setTitle('KYC Created successfully');
          setDescription('KYC request created successfully. Complete request by doing ESign.');
          setButton('Home');
          break;
        case 2:
          setTitle('Account creation successful');
          setDescription('Congratulations. You can now invest in Goals and MF seamlessly.');
          setButton('Start investing now');
          break;
        case 3:
          setTitle('Your KYC request is submitted');
          setDescription('We will notify you once it is approved by the KRA.');
          setButton('Home');
          break;
        case 4:
          setTitle('Your KYC request is submitted');
          setDescription('Your KYC request has been submitted successfully');
          setButton('Home');
          break;
        default:
          setTitle('KYC submitted successfully');
          setDescription('We will notify you once it is approved by the KRA.');
          setButton('Home');
          break;
      }
    }, [props.type]);
    var _handleSubmit = function _handleSubmit() {
      props.onSubmit();
    };
    return (0, _jsxRuntime.jsxs)(_reactNative.Modal, {
      animationType: 'fade',
      statusBarTranslucent: true,
      transparent: true,
      visible: visible,
      onRequestClose: function onRequestClose() {
        return props.onClose();
      },
      children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableWithoutFeedback, {
        children: (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.flexGrowOne, _Theme.Styles.backgroundColorModal]
        })
      }), (0, _jsxRuntime.jsx)(_reactNativeSafeAreaContext.SafeAreaView, {
        style: [_Theme.Styles.flexOne, _Theme.Styles.justifyFlexEnd, _Theme.Styles.backgroundColorModal],
        children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.paddingVertical24, {
            borderTopLeftRadius: _Theme.CONSTANTS.Width8,
            borderTopRightRadius: _Theme.CONSTANTS.Width8
          }],
          children: [(0, _jsxRuntime.jsx)(_reactNative.Image, {
            source: _$$_REQUIRE(_dependencyMap[7]),
            style: [_Theme.Styles.Width132, _Theme.Styles.height164, _Theme.Styles.alignSelfCenter, _Theme.Styles.marginBottom16]
          }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight24, _Theme.Styles.colorBlackTheme, _Theme.Styles.textAlignCenter],
            children: title
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.marginTop8, props.type == 2 ? _Theme.Styles.paddingHorizontal28 : _Theme.Styles.paddingHorizontal58],
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24, _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.textAlignCenter],
              children: description
            })
          }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
            activeOpacity: _Theme.CONSTANTS.activeOpacity,
            onPress: function onPress() {
              return _handleSubmit();
            },
            style: [_Theme.Styles.paddingVertical16, _Theme.Styles.backgroundColorPrimary, _Theme.Styles.borderRadius16, _Theme.Styles.marginTop24, {
              marginHorizontal: _Theme.CONSTANTS.Width60
            }],
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24, _Theme.Styles.colorWhite, _Theme.Styles.textAlignCenter],
              children: button
            })
          })]
        })
      })]
    });
  }
