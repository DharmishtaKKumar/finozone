  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = SIPCalender;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _Theme = _$$_REQUIRE(_dependencyMap[4]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[5]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  var SIP_DATES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28];
  function SIPCalender(props) {
    var _useState = (0, _react.useState)(props.show),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      visible = _useState2[0],
      setVisible = _useState2[1];
    var _useState3 = (0, _react.useState)(props.defaultDate),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      dateSelected = _useState4[0],
      setDateSelected = _useState4[1];
    var _useState5 = (0, _react.useState)(props.datesAllowed),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      datesAllowed = _useState6[0],
      setDatesAllowed = _useState6[1];
    (0, _react.useEffect)(function () {
      var day = props.defaultDate;
      if (day) {
        setDateSelected(day);
      }
    }, [props.defaultDate]);
    (0, _react.useEffect)(function () {
      setDatesAllowed(props.datesAllowed);
    }, [props.datesAllowed]);
    function _onSelect(item) {
      setDateSelected(item);
    }
    var _onClose = function _onClose() {
      props.onClose();
    };
    var _onConfirm = function _onConfirm() {
      props.onSelectDate(dateSelected);
    };
    return (0, _jsxRuntime.jsx)(_reactNative.Modal, {
      animationType: 'fade',
      statusBarTranslucent: true,
      transparent: true,
      visible: visible,
      onRequestClose: function onRequestClose() {
        return _onClose();
      },
      children: (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.flexOne, _Theme.Styles.justifyCenter, _Theme.Styles.paddingHorizontal10, _Theme.Styles.backgroundColorModal],
        children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.width328, _Theme.Styles.borderRadius16, _Theme.Styles.backgroundColorWhite, _Theme.Styles.overFlow, _Theme.Styles.alignSelfCenter],
          children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.fullWidth, _Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingTop16],
            children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.rowSpaceCenter, _Theme.Styles.marginBottom8],
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize20, _Theme.Styles.lineHeight30, _Theme.Styles.colorRaisinBlack],
                children: "Choose an SIP date"
              }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                activeOpacity: _Theme.CONSTANTS.activeOpacity,
                onPress: function onPress() {
                  return _onClose();
                },
                children: (0, _jsxRuntime.jsx)(Icon, {
                  name: 'close',
                  size: _Theme.CONSTANTS.Width24,
                  color: _Theme.COLORS.RAISIN_BLACK
                })
              })]
            }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeMedium, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight20, _Theme.Styles.colorBlackOvile, _Theme.Styles.fullWidth80],
              children: "SIP date will remain same for all months unless changed."
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.borderBottomWidth1, _Theme.Styles.borderBottomColorGrey, _Theme.Styles.marginTop12]
            })]
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.flexWrap, _Theme.Styles.marginVertical16, _Theme.Styles.overFlow, _Theme.Styles.paddingHorizontal4, _Theme.Styles.fullWidth],
            children: SIP_DATES.map(function (item, index) {
              return (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                style: [_Theme.Styles.center, _Theme.Styles.heightWidth32, _Theme.Styles.borderRadius4, dateSelected == item ? _Theme.Styles.backgroundColorPrimary : _Theme.Styles.backgroundColorVistaWhite, {
                  margin: _Theme.CONSTANTS.Width6
                }],
                activeOpacity: _Theme.CONSTANTS.activeOpacity,
                disabled: !datesAllowed.includes(item),
                onPress: function onPress() {
                  return _onSelect(item);
                },
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeMedium, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.textAlignCenter, dateSelected == item ? [_Theme.Styles.colorWhite] : [_Theme.Styles.colorRaisinBlack], datesAllowed.includes(item) == false && {
                    opacity: 0.2
                  }],
                  children: item
                })
              });
            })
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.alignItemsFlexEnd, _Theme.Styles.marginBottom16, _Theme.Styles.marginRight16],
            children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.rowCenter],
              children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                activeOpacity: _Theme.CONSTANTS.activeOpacity,
                onPress: function onPress() {
                  return _onClose();
                },
                disabled: false,
                style: [_Theme.Styles.paddingVertical8, _Theme.Styles.paddingHorizontal16, _Theme.Styles.borderRadius8, _Theme.Styles.borderColorPrimary, _Theme.Styles.borderWidth1, _Theme.Styles.marginRight16],
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeBold, _Theme.Styles.colorPrimary, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                  children: "Cancel"
                })
              }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                activeOpacity: _Theme.CONSTANTS.activeOpacity,
                onPress: function onPress() {
                  return _onConfirm();
                },
                disabled: dateSelected.length == 0,
                style: [_Theme.Styles.backgroundColorPrimary, _Theme.Styles.paddingVertical8, _Theme.Styles.paddingHorizontal16, _Theme.Styles.borderRadius8],
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.colorWhite],
                  children: "Confirm"
                })
              })]
            })
          })]
        })
      })
    });
  }
