  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = KYCStepsCard;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _native = _$$_REQUIRE(_dependencyMap[4]);
  var _Theme = _$$_REQUIRE(_dependencyMap[5]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[6]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  var NON_KYC_STEPS = [{
    step: 1,
    screen: 'personalDetail'
  }, {
    step: 2,
    screen: 'addressDetail'
  }, {
    step: 3,
    screen: 'bankDetail'
  }, {
    step: 4,
    screen: 'nominee-details'
  }, {
    step: 5,
    screen: 'documents'
  }, {
    step: 6,
    screen: 'digiLocker'
  }, {
    step: 7,
    screen: 'eSign'
  }];
  var KYC_STEPS = [{
    step: 1,
    screen: 'personalDetail'
  }, {
    step: 2,
    screen: 'addressDetail'
  }, {
    step: 3,
    screen: 'bankDetail'
  }, {
    step: 4,
    screen: 'nominee-details'
  }];
  function KYCStepsCard(props) {
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(KYC_STEPS),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      steps = _useState2[0],
      setSteps = _useState2[1];
    var _navigateTo = function _navigateTo(step) {
      if (step.step != null && step.step < props.step) {
        navigation.replace(step.screen, step == 2 && {
          email: null
        });
      }
    };
    (0, _react.useEffect)(function () {
      if (props.isKycCompleted == true || props.initialSteps == true) {
        setSteps(KYC_STEPS);
      } else {
        setSteps(NON_KYC_STEPS);
      }
    }, [props.isKycCompleted]);
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      style: [_Theme.Styles.marginBottom16],
      children: [(0, _jsxRuntime.jsxs)(_reactNative.Text, {
        style: [_Theme.Styles.manropeMedium, _Theme.Styles.colorPrimary, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight21],
        children: ["Step ", props.step]
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.rowSpaceCenter, _Theme.Styles.fullWidth, _Theme.Styles.marginTop8],
        children: steps.map(function (item, index) {
          return (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
            hitSlop: _Theme.Styles.hitSlopVertical5,
            style: [_Theme.Styles.height4, _Theme.Styles.flexOne, _Theme.Styles.borderRadius8, props.step < item.step ? _Theme.Styles.backgroundColorSoftPeachGrey : _Theme.Styles.backgroundColorPrimary, index != steps.length - 1 && _Theme.Styles.marginRight12],
            activeOpacity: _Theme.CONSTANTS.activeOpacity,
            onPress: function onPress() {
              return _navigateTo(item);
            }
          }, index);
        })
      })]
    });
  }
