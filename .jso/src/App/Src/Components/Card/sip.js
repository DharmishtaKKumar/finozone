  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _native = _$$_REQUIRE(_dependencyMap[5]);
  var _Theme = _$$_REQUIRE(_dependencyMap[6]);
  var _Modal = _$$_REQUIRE(_dependencyMap[7]);
  var _Helper = _$$_REQUIRE(_dependencyMap[8]);
  var _Button = _$$_REQUIRE(_dependencyMap[9]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[10]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  var _default = exports.default = (0, _react.memo)(SIPCard);
  function SIPCard(props) {
    var _useState = (0, _react.useState)(props.data),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      data = _useState2[0],
      setData = _useState2[1];
    var _useState3 = (0, _react.useState)(false),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      modalVisible = _useState4[0],
      setModalVisible = _useState4[1];
    var navigation = (0, _native.useNavigation)();
    (0, _react.useEffect)(function () {
      setData(props.data);
    }, [props.data]);
    var _closeModal = function _closeModal() {
      setModalVisible(false);
    };
    var _handleEditSIP = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        setModalVisible(false);
        var sip_dates = data.sip_date.split(',');
        var sip_dates_format = sip_dates.map(function (item) {
          return Number(item);
        });
        navigation.navigate('edit-sip', {
          data: {
            id: data.sip_id,
            name: data.name,
            amount: data.amount,
            sip_date: data.date,
            sip_dates: sip_dates_format
          }
        });
      });
      return function _handleEditSIP() {
        return _ref.apply(this, arguments);
      };
    }();
    var _handleCancelSIP = function () {
      var _ref2 = (0, _asyncToGenerator2.default)(function* () {
        setModalVisible(false);
        props.onCancelSIP(data.sip_id);
      });
      return function _handleCancelSIP() {
        return _ref2.apply(this, arguments);
      };
    }();
    function Definition(props) {
      return (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.spaceBetween, _Theme.Styles.row],
        children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.column, props.type == 2 && [_Theme.Styles.Width84]],
          children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeRegular, _Theme.Styles.colorSecondaryGrey, _Theme.Styles.lineHeight22],
            children: props.label
          }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.lineHeight22],
            children: props.value
          })]
        })
      });
    }
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius16, _Theme.Styles.padding16, _Theme.Styles.marginBottom16, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorGreyishWhite, _Theme.Styles.boxShadow],
      children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
        style: [_Theme.Styles.fontSize16, _Theme.Styles.alignItemsCenter, _Theme.Styles.manropeSemiBold, _Theme.Styles.lineHeight24, _Theme.Styles.colorBlackTheme, _Theme.Styles.paddingBottom8],
        children: data.name
      }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.backgroundColorGreyWhite, _Theme.Styles.paddingTop16, _Theme.Styles.paddingHorizontal16, _Theme.Styles.borderRadius8],
        children: [props.type == 1 && (0, _jsxRuntime.jsxs)(_reactNative.View, {
          children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.paddingBottom8],
            children: [(0, _jsxRuntime.jsx)(Definition, {
              label: "SIP date",
              value: data.date
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.paddingTop13],
              children: (0, _jsxRuntime.jsx)(Icon, {
                name: 'arrow-left',
                size: _Theme.CONSTANTS.Width18,
                color: _Theme.COLORS.PRIMARY_COLOR,
                style: [_Theme.Styles.transForm180]
              })
            }), (0, _jsxRuntime.jsx)(Definition, {
              label: "Next SIP date",
              value: data.next_sip_date
            })]
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.backgroundColorSoftPeachGrey, {
              height: _reactNative.StyleSheet.hairlineWidth
            }]
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.paddingTop8, _Theme.Styles.spaceBetween, _Theme.Styles.paddingBottom18],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeRegular, _Theme.Styles.colorSecondaryGrey, _Theme.Styles.lineHeight22],
              children: "Amount"
            }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.fontSize18, _Theme.Styles.lineHeight22, _Theme.Styles.manropeBold, _Theme.Styles.colorBlackTheme],
              children: "\u20B9" + (0, _Helper._formatToRupees)(data.amount)
            })]
          })]
        }), props.type == 2 && (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.paddingBottom16],
          children: [(0, _jsxRuntime.jsx)(Definition, {
            label: "Amount",
            value: "\u20B9" + (0, _Helper._formatToRupees)(data.amount)
          }), (0, _jsxRuntime.jsx)(Definition, {
            label: "Date",
            value: data.executed_date
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.column, _Theme.Styles.Width84],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeRegular, _Theme.Styles.colorSecondaryGrey, _Theme.Styles.lineHeight22],
              children: "Status"
            }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeSemiBold, _Theme.Styles.lineHeight22, data.status == 'Failed' ? [_Theme.Styles.colorRed] : [_Theme.Styles.colorSuccessGreen]],
              children: data.status
            })]
          })]
        })]
      }), modalVisible == true && (0, _jsxRuntime.jsx)(_Modal.SIPCancelModal, {
        show: modalVisible,
        name: data.name,
        onClose: _closeModal,
        onCancel: _handleCancelSIP
      })]
    });
  }
