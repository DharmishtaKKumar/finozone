  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = OrderStatusModal;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[5]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[6]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  function OrderStatusModal(props) {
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
    var _useState7 = (0, _react.useState)(_$$_REQUIRE(_dependencyMap[7])),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      image = _useState8[0],
      setImage = _useState8[1];
    (0, _react.useEffect)(function () {
      switch (props.type) {
        case 1:
          setTitle('Investment success');
          setDescription("Your " + props.amountType + " amount has been successfully paid");
          setImage(_$$_REQUIRE(_dependencyMap[8]));
          break;
        case 2:
          setTitle('Investment failed');
          setDescription("Your " + props.amountType + " order payment has been failed");
          setImage(_$$_REQUIRE(_dependencyMap[9]));
          break;
        case 3:
          setTitle('Payment is in progress');
          setDescription("Your " + props.amountType + " payment is being processed. We\u2019ll notify you once it\u2019s completed.");
          setImage(_$$_REQUIRE(_dependencyMap[7]));
          break;
        default:
          setTitle('Investment success');
          setDescription("Your " + props.amountType + " amount has been successfully paid");
          setImage(_$$_REQUIRE(_dependencyMap[7]));
          break;
      }
    }, [props.type]);
    (0, _react.useEffect)(function () {
      setVisible(props.show);
    }, [props.show]);
    var _handleCancelButton = function _handleCancelButton() {
      props.onCancel();
    };
    var _handlePrimaryButton = function _handlePrimaryButton() {
      props.onSubmit();
    };
    return (0, _jsxRuntime.jsxs)(_reactNative.Modal, {
      animationType: 'fade',
      statusBarTranslucent: true,
      transparent: true,
      visible: visible,
      onRequestClose: function onRequestClose() {
        return null;
      },
      children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableWithoutFeedback, {
        children: (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.flexGrowOne, _Theme.Styles.backgroundColorModal]
        })
      }), (0, _jsxRuntime.jsx)(_reactNativeSafeAreaContext.SafeAreaView, {
        style: [_Theme.Styles.flexOne, _Theme.Styles.justifyFlexEnd, _Theme.Styles.backgroundColorModal],
        children: (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.padding24, _Theme.Styles.borderTopLeftRadius16, _Theme.Styles.borderTopRightRadius16],
          children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.alignItemsCenter],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Image, {
              source: image,
              defaultSource: image,
              style: [_Theme.Styles.width110, _Theme.Styles.height130],
              resizeMode: "contain"
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginVertical8],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight24, _Theme.Styles.textAlignCenter],
                children: title
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginBottom24],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24, _Theme.Styles.textAlignCenter],
                numberOfLines: 3,
                children: description
              })
            }), props.type === 3 ? (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.spaceBetween],
              children: (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                activeOpacity: _Theme.CONSTANTS.activeOpacity,
                style: [_Theme.Styles.flexTwo, _Theme.Styles.paddingVertical16, _Theme.Styles.borderRadius16, _Theme.Styles.backgroundColorPrimary, _Theme.Styles.height56, _Theme.Styles.justifyCenter],
                onPress: function onPress() {
                  return _handleCancelButton();
                },
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.fontSize16, _Theme.Styles.manropeBold, _Theme.Styles.textAlignCenter, _Theme.Styles.colorWhite],
                  children: "Okay"
                })
              })
            }) : (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.spaceBetween],
              children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                activeOpacity: _Theme.CONSTANTS.activeOpacity,
                style: [_Theme.Styles.flexTwo, _Theme.Styles.paddingVertical16, _Theme.Styles.borderRadius16, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorPrimary, _Theme.Styles.marginRight24, _Theme.Styles.height56, _Theme.Styles.justifyCenter],
                onPress: function onPress() {
                  return _handleCancelButton();
                },
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.fontSize16, _Theme.Styles.manropeBold, _Theme.Styles.textAlignCenter, _Theme.Styles.colorPrimary],
                  children: props.type == 1 ? 'Go Home' : 'Go Back'
                })
              }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                activeOpacity: _Theme.CONSTANTS.activeOpacity,
                style: [_Theme.Styles.flexTwo, _Theme.Styles.paddingVertical16, _Theme.Styles.borderRadius16, _Theme.Styles.backgroundColorPrimary, _Theme.Styles.height56, _Theme.Styles.justifyCenter],
                onPress: function onPress() {
                  return _handlePrimaryButton();
                },
                children: props.apiLoading == true ? (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
                  color: _Theme.COLORS.WHITE,
                  size: 'small'
                }) : (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.fontSize16, _Theme.Styles.manropeBold, _Theme.Styles.textAlignCenter, _Theme.Styles.colorWhite],
                  children: props.type == 1 ? 'View orders ' : 'Retry'
                })
              })]
            })]
          })
        })
      })]
    });
  }
