  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Redeem;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[6]);
  var _native = _$$_REQUIRE(_dependencyMap[7]);
  var _Header = _$$_REQUIRE(_dependencyMap[8]);
  var _Theme = _$$_REQUIRE(_dependencyMap[9]);
  var _Button = _$$_REQUIRE(_dependencyMap[10]);
  var _Toast = _$$_REQUIRE(_dependencyMap[11]);
  var _Service = _$$_REQUIRE(_dependencyMap[12]);
  var _Helper = _$$_REQUIRE(_dependencyMap[13]);
  var _Modal = _$$_REQUIRE(_dependencyMap[14]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[15]);
  var _Chip = _$$_REQUIRE(_dependencyMap[16]);
  var _converter = _$$_REQUIRE(_dependencyMap[17]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[18]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  function Redeem(props) {
    var redeemAmountRef = (0, _react.useRef)();
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(true),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      screenLoading = _useState2[0],
      setScreenLoading = _useState2[1];
    var _useState3 = (0, _react.useState)(false),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      apiLoading = _useState4[0],
      setApiLoading = _useState4[1];
    var _useState5 = (0, _react.useState)(0),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      redeemAmount = _useState6[0],
      setRedeemAmount = _useState6[1];
    var _useState7 = (0, _react.useState)(''),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      redeemAmountError = _useState8[0],
      setRedeemAmountError = _useState8[1];
    var _useState9 = (0, _react.useState)(props.route.params.id),
      _useState0 = (0, _slicedToArray2.default)(_useState9, 2),
      id = _useState0[0],
      setId = _useState0[1];
    var _useState1 = (0, _react.useState)(props.route.params.type),
      _useState10 = (0, _slicedToArray2.default)(_useState1, 2),
      redeemType = _useState10[0],
      setRedeemType = _useState10[1];
    var _useState11 = (0, _react.useState)(false),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      redeemAll = _useState12[0],
      setRedeemAll = _useState12[1];
    var _useState13 = (0, _react.useState)({}),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      data = _useState14[0],
      setData = _useState14[1];
    var _useState15 = (0, _react.useState)(false),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      statusModalVisible = _useState16[0],
      setStatusModalVisible = _useState16[1];
    var _useState17 = (0, _react.useState)(null),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 2),
      redeemStatus = _useState18[0],
      setRedeemStatus = _useState18[1];
    var _useState19 = (0, _react.useState)(false),
      _useState20 = (0, _slicedToArray2.default)(_useState19, 2),
      otpModalVisible = _useState20[0],
      setOtpModalVisible = _useState20[1];
    (0, _react.useEffect)(function () {
      _redeemOverview();
    }, []);
    (0, _react.useEffect)(function () {
      setRedeemAmountError('');
    }, [redeemAmount]);
    var _handleStatusModalCancel = function _handleStatusModalCancel() {
      setStatusModalVisible(false);
      navigation.popToTop();
    };
    var _handleCloseOtpModal = function _handleCloseOtpModal(status) {
      setOtpModalVisible(false);
    };
    var _handleStatusModalSubmit = function _handleStatusModalSubmit() {
      if (redeemStatus == 1) {
        setStatusModalVisible(false);
        navigation.popToTop();
        navigation.navigate('orders', {
          fund_tab: redeemType == 'Goal' ? false : true
        });
      } else if (redeemStatus == 2) {
        setStatusModalVisible(false);
      }
    };
    var _validateRedeem = function _validateRedeem() {
      var patt = new RegExp(/^\d{1,10}(\.\d{1,4})?$/);
      if (redeemAll == true) {
        if (redeemAmount <= 0) {
          return false;
        }
      } else {
        if (redeemAmount == 0) {
          setRedeemAmountError('Redemption amount is required');
          redeemAmountRef.current.focus();
          return false;
        }
        if (patt.test(redeemAmount) == false || isNaN(redeemAmount) == true) {
          setRedeemAmountError('Enter a valid amount to redeem');
          redeemAmountRef.current.focus();
          return false;
        }
      }
      if (Number(data.redeemable_amount) <= 0) {
        _reactNativeToastMessage.default.show({
          type: 'failure',
          text1: 'Insufficient funds'
        });
        return false;
      }
      return true;
    };
    function _redeemOverview() {
      return _redeemOverview2.apply(this, arguments);
    }
    function _redeemOverview2() {
      _redeemOverview2 = (0, _asyncToGenerator2.default)(function* () {
        var is_get = false;
        var api = redeemType == 'Goal' ? 'goal/redeem-overview' : 'mf/redeem-overview';
        var params = {};
        if (redeemType == 'Goal') {
          params.goal_id = id;
        } else {
          params.mf_id = id;
        }
        try {
          setScreenLoading(true);
          var response = yield (0, _Service.Service)(is_get, api, params);
          if (response.status_code == 200) {
            setData(response.data);
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
          }
          setScreenLoading(false);
        } catch (err) {}
      });
      return _redeemOverview2.apply(this, arguments);
    }
    var _handlePrimaryButton = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        var is_valid = _validateRedeem();
        if (is_valid == true) {
          _reactNative.Keyboard.dismiss();
          var is_get = false;
          var api = redeemType == 'Goal' ? 'goal/redeem-confirmation' : 'mf/summary';
          var params = {
            amount: Number(redeemAmount),
            redeem_all: redeemAll
          };
          if (redeemType == 'Goal') {
            params.goal_id = id;
          } else {
            params.mf_id = id;
          }
          try {
            setApiLoading(true);
            var response = yield (0, _Service.Service)(is_get, api, params);
            if (response.status_code == 200) {
              setOtpModalVisible(true);
            } else {
              _reactNativeToastMessage.default.show({
                type: 'failure',
                text1: response.message
              });
            }
            setApiLoading(false);
          } catch (error) {
            setApiLoading(false);
          }
        }
      });
      return function _handlePrimaryButton() {
        return _ref.apply(this, arguments);
      };
    }();
    function _handleRedeem(_x) {
      return _handleRedeem2.apply(this, arguments);
    }
    function _handleRedeem2() {
      _handleRedeem2 = (0, _asyncToGenerator2.default)(function* (otp) {
        _reactNative.Keyboard.dismiss();
        var is_get = false;
        var api = redeemType == 'Fund' ? 'mf/v2/redeem' : 'baskets/v2/redeem';
        var params = {
          amount: Number(redeemAmount),
          redeem_all: redeemAll,
          otp: otp
        };
        if (redeemType == 'Fund') {
          params.mf_id = id;
        } else {
          params.goal_id = id;
        }
        try {
          setApiLoading(true);
          var response = yield (0, _Service.Service)(is_get, api, params);
          if (response.status_code == 200) {
            setOtpModalVisible(false);
            setStatusModalVisible(true);
            setRedeemStatus(1);
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
            setRedeemStatus(2);
          }
          setApiLoading(false);
        } catch (error) {
          setApiLoading(false);
        }
      });
      return _handleRedeem2.apply(this, arguments);
    }
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaContext.SafeAreaView, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
      edges: _Theme.CONSTANTS.edges,
      children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.paddingHorizontal16],
        children: (0, _jsxRuntime.jsx)(_Header.CustomNavBar, {
          navigationEnabled: true,
          title: 'Review your order',
          rightIcon: null
        })
      }), (0, _jsxRuntime.jsx)(_reactNative.KeyboardAvoidingView, {
        behavior: _reactNative.Platform.OS === 'ios' ? 'padding' : 'height',
        keyboardVerticalOffset: _reactNative.Platform.OS === 'ios' ? 20 : 20,
        enabled: true,
        style: [_Theme.Styles.flexOne],
        children: screenLoading == true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.flexOne, _Theme.Styles.center],
          children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
            size: 'small',
            color: _Theme.COLORS.PRIMARY_COLOR
          })
        }) : (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.flexOne],
          children: [(0, _jsxRuntime.jsx)(_reactNative.ScrollView, {
            showsVerticalScrollIndicator: false,
            keyboardShouldPersistTaps: 'always',
            bounces: false,
            overScrollMode: 'never',
            children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.borderRadius16, _Theme.Styles.backgroundColorWhite, _Theme.Styles.padding16, _Theme.Styles.marginBottom24, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorGreyishWhite, _Theme.Styles.boxShadow],
              children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.marginBottom8],
                children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                  children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                    style: [_Theme.Styles.fontSize16, _Theme.Styles.lineHeight24, _Theme.Styles.width200, _Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme],
                    numberOfLines: 2,
                    children: data.name
                  })
                }), redeemType == 'Fund' && (0, _jsxRuntime.jsx)(_Chip.Chip, {
                  name: redeemType,
                  type: 1,
                  disabled: true
                })]
              }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.padding12, _Theme.Styles.marginBottom24, _Theme.Styles.backgroundColorGreyWhite, _Theme.Styles.borderRadius8, _Theme.Styles.row, _Theme.Styles.flexWrap],
                children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
                  style: [_Theme.Styles.fullWidth50, _Theme.Styles.marginBottom16],
                  children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                    style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.manropeRegular, _Theme.Styles.colorSecondary],
                    children: "Redemption time"
                  }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                    style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme],
                    children: "T+3 working days"
                  })]
                }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
                  style: [_Theme.Styles.fullWidth50, _Theme.Styles.marginBottom16],
                  children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                    style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.manropeRegular, _Theme.Styles.colorSecondary],
                    children: "Amount Invested"
                  }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                    style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme],
                    children: "\u20B9" + (0, _converter._amountFormat)(data.invested_amount)
                  })]
                }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
                  style: [_Theme.Styles.fullWidth50, _Theme.Styles.marginBottom16],
                  children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                    style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.manropeRegular, _Theme.Styles.colorSecondary],
                    children: "Current value"
                  }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                    style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme],
                    children: "\u20B9" + (0, _converter._amountFormat)(data.redeemable_amount)
                  })]
                })]
              }), (0, _jsxRuntime.jsx)(_FormElement.DecimalTextInput, {
                label: "Amount to redeem",
                labelColor: _Theme.COLORS.RAISIN_BLACK,
                value: redeemAmount,
                error: redeemAmountError,
                inputRef: redeemAmountRef,
                editable: !redeemAll,
                keyboardType: "numeric",
                returnKeyType: 'done',
                placeHolder: '0',
                redeemAll: true,
                onSubmitEditing: function onSubmitEditing() {
                  return redeemAmountRef.current.focus();
                },
                onChangeText: function onChangeText(val) {
                  setRedeemAmount(val);
                }
              }), (0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
                activeOpacity: _Theme.CONSTANTS.activeOpacity,
                onPress: function onPress() {
                  if (redeemAll == false) {
                    setRedeemAmount((0, _converter._amountFormat)(data.redeemable_amount));
                  } else {
                    setRedeemAmount(0);
                  }
                  setRedeemAll(!redeemAll);
                },
                style: [_Theme.Styles.rowCenter, _Theme.Styles.marginBottom8],
                children: [(0, _jsxRuntime.jsx)(Icon, {
                  name: redeemAll == true ? 'box-checked' : 'box-unchecked',
                  size: _Theme.CONSTANTS.Width24,
                  color: redeemAll == true ? _Theme.COLORS.PRIMARY_COLOR : _Theme.COLORS.LITE_GREY,
                  style: [_Theme.Styles.marginRight8]
                }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.colorBlackTheme],
                  children: "Redeem all"
                })]
              }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.row, _Theme.Styles.padding8, _Theme.Styles.backgroundColorAlertOrangeDull, _Theme.Styles.borderRadius8, _Theme.Styles.marginTop16],
                children: [(0, _jsxRuntime.jsx)(Icon, {
                  name: "warning",
                  size: _Theme.CONSTANTS.Width24,
                  color: _Theme.COLORS.ALERT_ORANGE,
                  style: [_Theme.Styles.marginRight4]
                }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeSemiBold, _Theme.Styles.lineHeight20, _Theme.Styles.colorAlertOrange, _Theme.Styles.flexOne],
                  children: "Orders once placed cannot be cancelled. Please verify the order details before placing."
                })]
              })]
            })
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.marginVertical16],
            children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
              label: 'Redeem',
              loading: apiLoading,
              type: 2,
              onPress: _handlePrimaryButton
            })
          })]
        })
      }), statusModalVisible == true && (0, _jsxRuntime.jsx)(_Modal.RedeemStatusModal, {
        show: statusModalVisible,
        type: redeemStatus,
        onCancel: _handleStatusModalCancel,
        onSubmit: _handleStatusModalSubmit
      }), otpModalVisible == true && (0, _jsxRuntime.jsx)(_Modal.VerifyOtpModal, {
        show: otpModalVisible,
        apiLoader: apiLoading,
        type: redeemType == 'Goal' ? 'Goal' : 'MF',
        onClose: function onClose() {
          return _handleCloseOtpModal(false);
        },
        onSubmit: _handleRedeem
      })]
    });
  }
