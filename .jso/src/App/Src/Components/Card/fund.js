  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _native = _$$_REQUIRE(_dependencyMap[4]);
  var _Theme = _$$_REQUIRE(_dependencyMap[5]);
  var _Chip = _$$_REQUIRE(_dependencyMap[6]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[7]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  ;
  var _default = exports.default = (0, _react.memo)(FundCard);
  function FundCard(props) {
    var _useState3 = (0, _react.useState)(props.fund),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      data = _useState4[0],
      setData = _useState4[1];
    var navigation = (0, _native.useNavigation)();
    (0, _react.useEffect)(function () {
      setData(props.fund);
    }, [props.fund]);
    var _handleFund = function _handleFund() {
      navigation.navigate('fundDetail', {
        can_invest: true,
        mf_id: data.mf_id
      });
    };
    return (0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
      activeOpacity: _Theme.CONSTANTS.activeOpacity,
      style: [_Theme.Styles.fullWidth, _Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius13, _Theme.Styles.padding16, _Theme.Styles.row, _Theme.Styles.alignItemsCenter, _Theme.Styles.marginBottom8, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorGreyishWhite, _Theme.Styles.boxShadow],
      onPress: function onPress() {
        return _handleFund();
      },
      children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.heightWidth69, _Theme.Styles.center, _Theme.Styles.padding7],
        children: (0, _jsxRuntime.jsx)(_reactNative.Image, {
          source: {
            uri: data.image
          },
          style: [_Theme.Styles.heightWidth40, _Theme.Styles.borderRadius8],
          resizeMode: "contain"
        })
      }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.marginLeft8, _Theme.Styles.flexOne],
        children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.row, _Theme.Styles.marginBottom4],
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
            numberOfLines: 2,
            children: data.scheme_name
          })
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.alignItemsCenter],
          children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight20, Number(data.returns.returns_percentage) >= 0 ? _Theme.Styles.colorSuccessGreen : _Theme.Styles.colorRed],
              children: data.returns.returns_percentage_text
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.marginLeft8],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight20],
                children: data.returns.tenure_text
              })
            })]
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.marginLeft4],
            children: (0, _jsxRuntime.jsx)(_Chip.Chip, {
              name: data.scheme_category,
              type: 1,
              disabled: true
            })
          })]
        })]
      })]
    });
  }
  ;
