  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = KYCEsign;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _native = _$$_REQUIRE(_dependencyMap[5]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[6]));
  var _Theme = _$$_REQUIRE(_dependencyMap[7]);
  var _Button = _$$_REQUIRE(_dependencyMap[8]);
  var _Store = _$$_REQUIRE(_dependencyMap[9]);
  var _Service = _$$_REQUIRE(_dependencyMap[10]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[11]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  function KYCEsign(props) {
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(false),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      loading = _useState2[0],
      setLoading = _useState2[1];
    ;
    function _getEsign() {
      return _getEsign2.apply(this, arguments);
    }
    function _getEsign2() {
      _getEsign2 = (0, _asyncToGenerator2.default)(function* () {
        var get = true;
        var api = 'kyc/create-esign';
        var params = null;
        try {
          setLoading(true);
          var response = yield (0, _Service.Service)(get, api, params);
          if (response.status_code == 200) {
            setLoading(false);
            navigation.navigate('webview', {
              url: response.data.redirect_url,
              title: 'Create E-Sign',
              type: 4
            });
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
          }
          ;
          setLoading(false);
        } catch (error) {
          setLoading(false);
        }
        ;
      });
      return _getEsign2.apply(this, arguments);
    }
    ;
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      style: [_Theme.Styles.backgroundColorLightCream, _Theme.Styles.borderRadius16],
      children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.alignSelfFlexEnd, _Theme.Styles.position],
        children: (0, _jsxRuntime.jsx)(_reactNative.Image, {
          source: _$$_REQUIRE(_dependencyMap[12]),
          style: [_Theme.Styles.width94, _Theme.Styles.height72, _Theme.Styles.alignSelfFlexEnd, _Theme.Styles.position, _Theme.Styles.borderTopRightRadius16]
        })
      }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.paddingTop12, _Theme.Styles.alignItemsCenter],
        children: [(0, _jsxRuntime.jsx)(_reactNative.Image, {
          source: _$$_REQUIRE(_dependencyMap[13]),
          style: [_Theme.Styles.Width80, _Theme.Styles.height72, _Theme.Styles.paddingTop4],
          resizeMode: "contain"
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.paddingHorizontal38],
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.fontSize18, _Theme.Styles.lineHeight26, _Theme.Styles.manropeSemiBold, _Theme.Styles.colorRaisinBlack, _Theme.Styles.textAlignCenter],
            children: "E-sign required"
          })
        })]
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.paddingTop8, _Theme.Styles.paddingHorizontal18, _Theme.Styles.paddingBottom16],
        children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeMedium, _Theme.Styles.lineHeight22, _Theme.Styles.colorRaisinBlack, _Theme.Styles.textAlignCenter],
          children: "E-sign to complete your final KYC application submission. Please click the button and do the E-sign"
        })
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.paddingHorizontal106, _Theme.Styles.paddingBottom16],
        children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
          loading: loading,
          type: 2,
          onPress: _getEsign,
          label: 'E-sign'
        })
      })]
    });
  }
  ;
