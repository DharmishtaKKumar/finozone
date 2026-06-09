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
  var _converter = _$$_REQUIRE(_dependencyMap[7]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[8]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  var _default = exports.default = (0, _react.memo)(OrderCard);
  function OrderCard(props) {
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(props.data),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      investmentData = _useState2[0],
      setInvestmentData = _useState2[1];
    var _useState3 = (0, _react.useState)('schedule'),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      paymentIcon = _useState4[0],
      setPaymentIcon = _useState4[1];
    var _useState5 = (0, _react.useState)(_Theme.COLORS.ALERT_ORANGE),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      paymentColor = _useState6[0],
      setPaymentColor = _useState6[1];
    var _useState7 = (0, _react.useState)('Processing'),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      paymentStatus = _useState8[0],
      setPaymentStatus = _useState8[1];
    var _useState9 = (0, _react.useState)('schedule'),
      _useState0 = (0, _slicedToArray2.default)(_useState9, 2),
      orderIcon = _useState0[0],
      setOrderIcon = _useState0[1];
    var _useState1 = (0, _react.useState)(_Theme.COLORS.ALERT_ORANGE),
      _useState10 = (0, _slicedToArray2.default)(_useState1, 2),
      orderColor = _useState10[0],
      setOrderColor = _useState10[1];
    var _useState11 = (0, _react.useState)('Processing'),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      orderStatus = _useState12[0],
      setOrderStatus = _useState12[1];
    var _useState13 = (0, _react.useState)(null),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      failedReason = _useState14[0],
      setFailedReason = _useState14[1];
    (0, _react.useEffect)(function () {
      setInvestmentData(props.data);
      switch (props.data.payment_status) {
        case 'Processing':
          setPaymentColor(_Theme.COLORS.ALERT_ORANGE);
          setPaymentIcon('schedule');
          setPaymentStatus('Processing');
          break;
        case 'Success':
          setPaymentColor(_Theme.COLORS.SUCCESS_GREEN);
          setPaymentIcon('done');
          setPaymentStatus('Success');
          break;
        case 'Failed':
          setPaymentColor(_Theme.COLORS.ERR_RED);
          setPaymentIcon('close');
          setPaymentStatus('Failed');
          setFailedReason(props.data.failure_reason);
          break;
        default:
          setPaymentColor(_Theme.COLORS.ALERT_ORANGE);
          setPaymentIcon('schedule');
          setPaymentStatus('Processing');
          break;
      }
      switch (props.data.order_status) {
        case 'Processing':
          setOrderColor(_Theme.COLORS.ALERT_ORANGE);
          setOrderIcon('schedule');
          setOrderStatus('Processing');
          break;
        case 'Success':
          setOrderColor(_Theme.COLORS.SUCCESS_GREEN);
          setOrderIcon('done');
          setOrderStatus('Success');
          break;
        case 'Partially Success':
          setOrderColor(_Theme.COLORS.RICH_ELECTRIC_BLUE);
          setOrderIcon('info');
          setOrderStatus('Partially success');
          break;
        case 'Failed':
          setOrderColor(_Theme.COLORS.ERR_RED);
          setOrderIcon('close');
          setOrderStatus('Failed');
          setFailedReason(props.data.failure_reason);
          break;
        default:
          setOrderColor(_Theme.COLORS.ALERT_ORANGE);
          setOrderIcon('schedule');
          setOrderStatus('Processing');
          break;
      }
    }, [props.data]);
    var _navigateToDetails = function _navigateToDetails() {
      navigation.navigate('orderDetail', {
        order_id: investmentData.order_id
      });
    };
    var CardItem = function CardItem(itemProps) {
      return (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.rowCenter],
        children: [(0, _jsxRuntime.jsxs)(_reactNative.Text, {
          style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorSecondaryGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
          children: [itemProps.label, ":", ' ']
        }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
          children: itemProps.value
        })]
      });
    };
    var StatusCard = function StatusCard(statusProps) {
      return (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.flexTwo],
        children: [(0, _jsxRuntime.jsxs)(_reactNative.Text, {
          style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
          children: [statusProps.label, ":"]
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.marginTop8, _Theme.Styles.rowCenter],
          children: [(0, _jsxRuntime.jsx)(Icon, {
            name: statusProps.icon,
            size: _Theme.CONSTANTS.Width18,
            color: statusProps.color
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.marginLeft4],
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, {
                color: statusProps.color
              }],
              children: statusProps.status
            })
          })]
        })]
      });
    };
    return (0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
      style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius10, _Theme.Styles.padding16, _Theme.Styles.marginBottom16, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorGreyishWhite, _Theme.Styles.boxShadow],
      activeOpacity: _Theme.CONSTANTS.activeOpacity,
      disabled: props.type == 2 || props.isDetails == true,
      onPress: function onPress() {
        return _navigateToDetails();
      },
      children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.rowSpaceCenter, _Theme.Styles.marginBottom16],
        children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.row],
          children: [props.type == 1 && (0, _jsxRuntime.jsx)(_reactNative.Image, {
            source: {
              uri: investmentData.icon
            },
            style: [_Theme.Styles.heightWidth44, _Theme.Styles.marginRight8],
            resizeMode: "contain"
          }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight22, props.type == 1 && _Theme.Styles.fullWidth70],
            numberOfLines: 2,
            children: investmentData.name
          })]
        }), props.type == 1 && props.isDetails == false && (0, _jsxRuntime.jsx)(Icon, {
          name: 'chevron-right',
          size: _Theme.CONSTANTS.Width24,
          color: _Theme.COLORS.THEME_BLACK
        })]
      }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.marginBottom16, _Theme.Styles.rowSpaceCenter],
        children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.marginRight16],
          children: (0, _jsxRuntime.jsx)(_Chip.Chip, {
            name: investmentData.order_no,
            type: 3,
            disabled: true
          })
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.rowCenter],
          children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.marginRight4],
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorSecondaryGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
              children: "Date:"
            })
          }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight18],
            children: investmentData.order_date
          })]
        })]
      }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.rowCenter, _Theme.Styles.marginBottom16, _Theme.Styles.spaceBetween],
        children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
          children: (0, _jsxRuntime.jsx)(CardItem, {
            label: 'Type',
            value: investmentData.type
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          children: (0, _jsxRuntime.jsx)(CardItem, {
            label: 'Amount',
            value: investmentData.amount_text
          })
        })]
      }), props.type == 2 && (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.rowCenter, _Theme.Styles.marginBottom16, _Theme.Styles.spaceBetween],
        children: (0, _jsxRuntime.jsx)(_reactNative.View, {
          children: (0, _jsxRuntime.jsx)(CardItem, {
            label: 'Folio No',
            value: investmentData.folio_number != null ? investmentData.folio_number : '-'
          })
        })
      }), props.type == 2 && (0, _jsxRuntime.jsx)(_reactNative.View, {
        children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.rowCenter, _Theme.Styles.marginBottom16],
          children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [investmentData.units_allocated_on == null && _Theme.Styles.marginRight24],
            children: (0, _jsxRuntime.jsx)(CardItem, {
              label: 'Allocated on',
              value: investmentData.units_allocated_on != null ? investmentData.units_allocated_on : '-'
            })
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.paddingLeft16],
            children: (0, _jsxRuntime.jsx)(CardItem, {
              label: 'NAV',
              value: investmentData.nav != null ? investmentData.nav : '-'
            })
          })]
        })
      }), investmentData.payment_status != null && investmentData.order_status != null && (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.rowCenter, _Theme.Styles.backgroundColorGreyWhite, _Theme.Styles.borderRadius8, _Theme.Styles.paddingVertical8, _Theme.Styles.paddingHorizontal16],
        children: [(0, _jsxRuntime.jsx)(StatusCard, {
          label: 'Payment Status',
          icon: paymentIcon,
          color: paymentColor,
          status: paymentStatus
        }), (0, _jsxRuntime.jsx)(StatusCard, {
          label: 'Order Status',
          icon: orderIcon,
          color: orderColor,
          status: orderStatus
        })]
      }), (orderStatus == 'Failed' || paymentStatus == 'Failed') && (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.rowCenter, _Theme.Styles.backgroundColorVeryLightPink, _Theme.Styles.padding8, _Theme.Styles.borderRadius8, _Theme.Styles.marginTop8],
        children: [(0, _jsxRuntime.jsx)(Icon, {
          name: 'info',
          size: _Theme.CONSTANTS.Width24,
          color: _Theme.COLORS.ERR_RED,
          style: [_Theme.Styles.marginRight8]
        }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorErrorRed, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.fullWidth90],
          children: failedReason
        })]
      })]
    });
  }
