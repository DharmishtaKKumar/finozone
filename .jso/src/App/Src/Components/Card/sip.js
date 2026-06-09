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
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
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
    var _cancelSip = function _cancelSip() {
      var _data$sip_date;
      var sip_dates = data == null ? undefined : (_data$sip_date = data.sip_date) == null ? undefined : _data$sip_date.split(',');
      var sip_dates_format = sip_dates == null ? undefined : sip_dates.map(function (item) {
        return Number(item);
      });
      navigation.navigate('cancel-sip', {
        data: {
          id: data.sip_id,
          name: data.name,
          amount: data.amount,
          sip_date: data.date,
          sip_dates: sip_dates_format
        }
      });
    };
    var _closeModal = function _closeModal() {
      setModalVisible(false);
    };
    var _handleEditSIP = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        var _data$sip_date2;
        setModalVisible(false);
        var sip_dates = data == null ? undefined : (_data$sip_date2 = data.sip_date) == null ? undefined : _data$sip_date2.split(',');
        var sip_dates_format = sip_dates == null ? undefined : sip_dates.map(function (item) {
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
    var _handleRestartSIP = function _handleRestartSIP() {
      var _data$sip_date3;
      setModalVisible(false);
      var sip_dates = data == null ? undefined : (_data$sip_date3 = data.sip_date) == null ? undefined : _data$sip_date3.split(',');
      var sip_dates_format = sip_dates == null ? undefined : sip_dates.map(function (item) {
        return Number(item);
      });
      navigation.navigate('edit-sip', {
        data: {
          id: data.sip_id,
          name: data.name,
          amount: data.amount,
          sip_date: data.date,
          sip_dates: sip_dates_format,
          isRestart: true
        }
      });
    };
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
        children: [(props.type == 1 || props.type == 3) && (0, _jsxRuntime.jsxs)(_reactNative.View, {
          children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter, _Theme.Styles.spaceBetween, _Theme.Styles.paddingBottom8],
            children: [(0, _jsxRuntime.jsx)(Definition, {
              label: props.type == 3 ? 'Start date' : 'SIP date',
              value: props.type == 3 ? data.created : data.date
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.paddingTop13],
              children: (0, _jsxRuntime.jsx)(Icon, {
                name: 'arrow-left',
                size: _Theme.CONSTANTS.Width18,
                color: _Theme.COLORS.PRIMARY_COLOR,
                style: [_Theme.Styles.transForm180]
              })
            }), (0, _jsxRuntime.jsx)(Definition, {
              label: props.type == 3 ? 'Cancelled on' : 'Next SIP date',
              value: props.type == 3 ? data.cancelled_at : data.next_sip_date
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
      }), props.type == 1 && (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.paddingTop16, _Theme.Styles.backgroundColorWhite, _Theme.Styles.row, _Theme.Styles.justifyFlexEnd],
        children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
          activeOpacity: _Theme.CONSTANTS.activeOpacity,
          onPress: function onPress() {
            return _cancelSip();
          },
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.fontSize14, _Theme.Styles.paddingTop8, _Theme.Styles.lineHeight24, _Theme.Styles.manropeBold, _Theme.Styles.colorDarkerGrey],
            children: "Cancel SIP"
          })
        }), (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
          type: 3,
          label: 'Edit SIP',
          btnStyle: [_Theme.Styles.marginLeft16],
          onPress: _handleEditSIP
        })]
      }), props.type == 3 && (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.paddingTop16, _Theme.Styles.backgroundColorWhite, _Theme.Styles.row, _Theme.Styles.justifyFlexEnd],
        children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
          type: 3,
          label: 'Restart SIP',
          btnStyle: [_Theme.Styles.marginLeft16],
          onPress: _handleRestartSIP
        })
      }), modalVisible == true && (0, _jsxRuntime.jsx)(_Modal.SIPCancelModal, {
        show: modalVisible,
        name: data.name,
        onClose: _closeModal,
        onCancel: _handleCancelSIP
      })]
    });
  }
