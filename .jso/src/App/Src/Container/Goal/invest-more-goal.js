  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = InvestMoreGoal;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaView = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _native = _$$_REQUIRE(_dependencyMap[6]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[7]));
  var _Theme = _$$_REQUIRE(_dependencyMap[8]);
  var _Helper = _$$_REQUIRE(_dependencyMap[9]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[10]);
  var _Button = _$$_REQUIRE(_dependencyMap[11]);
  var _Toast = _$$_REQUIRE(_dependencyMap[12]);
  var _Service = _$$_REQUIRE(_dependencyMap[13]);
  var _Modal = _$$_REQUIRE(_dependencyMap[14]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[15]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function InvestMoreGoal(props) {
    var lumpsumRef = (0, _react.useRef)();
    var sipRef = (0, _react.useRef)();
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(true),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      screenLoading = _useState2[0],
      setScreenLoading = _useState2[1];
    var _useState3 = (0, _react.useState)({}),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      goalData = _useState4[0],
      setGoalData = _useState4[1];
    var _useState5 = (0, _react.useState)(0),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      lumpsum = _useState6[0],
      setLumpsum = _useState6[1];
    var _useState7 = (0, _react.useState)(''),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      lumpsumError = _useState8[0],
      setLumpsumError = _useState8[1];
    var _useState9 = (0, _react.useState)(0),
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      sip = _useState10[0],
      setSip = _useState10[1];
    var _useState11 = (0, _react.useState)(''),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      sipError = _useState12[0],
      setSipError = _useState12[1];
    var _useState13 = (0, _react.useState)(6),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      stepSIP = _useState14[0],
      setStepSIP = _useState14[1];
    var _useState15 = (0, _react.useState)(false),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      modalVisible = _useState16[0],
      setModalVisible = _useState16[1];
    var _useState17 = (0, _react.useState)({
        'min': 0,
        'max': 50
      }),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 2),
      stepSIPSlider = _useState18[0],
      setStepSIPSlider = _useState18[1];
    (0, _react.useEffect)(function () {
      _getGoalSummaryDetails();
    }, []);
    (0, _react.useEffect)(function () {
      setLumpsumError('');
    }, [lumpsum]);
    (0, _react.useEffect)(function () {
      setSipError('');
    }, [sip]);
    function FocusAwareStatusBar(props) {
      var isFocused = (0, _native.useIsFocused)();
      return isFocused ? (0, _jsxRuntime.jsx)(_reactNative.StatusBar, Object.assign({}, props)) : null;
    }
    var _goBack = function _goBack() {
      navigation.goBack();
    };
    var _closeModal = function _closeModal() {
      setModalVisible(false);
    };
    var _onNavigation = function _onNavigation() {
      setModalVisible(false);
      navigation.popToTop();
      navigation.navigate('orders');
    };
    var _validateFields = function _validateFields() {
      if (lumpsum == 0) {
        setLumpsumError('Enter a valid lumpsum');
        lumpsumRef.current.focus();
        return false;
      }
      return true;
    };
    var _handlePrimaryButton = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        var is_valid = _validateFields();
        if (is_valid == true) {
          _reactNative.Keyboard.dismiss();
          var sip_dates = goalData.sip_dates.split(',');
          var sip_dates_format = sip_dates.map(function (item) {
            return Number(item);
          });
          var data = {
            id: props.route.params.id,
            type: 'REINVEST',
            name: goalData.name,
            lumpsum: lumpsum > 0 ? {
              amount: lumpsum
            } : null,
            sip: sip > 0 ? {
              amount: sip,
              step_sip: stepSIP
            } : null,
            tenure: goalData.tenure,
            investment_style_id: goalData.investment_style_id,
            sip_dates: sip_dates_format
          };
          navigation.navigate('invest', {
            from: 'goal',
            data: data
          });
        }
      });
      return function _handlePrimaryButton() {
        return _ref.apply(this, arguments);
      };
    }();
    var _getGoalSummaryDetails = function () {
      var _ref2 = (0, _asyncToGenerator2.default)(function* () {
        var is_get = false;
        var api = 'goal/summary';
        var params = {
          goal_id: props.route.params.id,
          type: 'REINVEST'
        };
        try {
          setScreenLoading(true);
          var response = yield (0, _Service.Service)(is_get, api, params);
          console.log("goal/summary response |", JSON.stringify(response), params);
          if (response.status_code == 200) {
            var data = response.data;
            var goal_data = {
              name: data.goal,
              target_amount: data.target,
              investment_style_id: data.investment_style_id,
              investment_style: data.investment_style_id == 1 ? 'Conservative' : data.investment_style_id == 2 ? 'Balanced' : data.investment_style_id == 3 ? 'Aggressive' : '',
              tenure: data.tenure,
              sip_dates: data.sip_dates
            };
            setGoalData(goal_data);
          }
          setScreenLoading(false);
        } catch (error) {}
      });
      return function _getGoalSummaryDetails() {
        return _ref2.apply(this, arguments);
      };
    }();
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaView.default, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.justifyFlexEnd],
      forceInset: _Theme.CONSTANTS.forceInset,
      children: [(0, _jsxRuntime.jsx)(FocusAwareStatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.MODAL
      }), (0, _jsxRuntime.jsx)(_reactNative.KeyboardAvoidingView, {
        behavior: _reactNative.Platform.OS === 'ios' ? 'padding' : null,
        enabled: true,
        style: [_Theme.Styles.flexOne, _Theme.Styles.justifyFlexEnd],
        children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.borderTopLeftRadius16, _Theme.Styles.borderTopRightRadius16, {
            minHeight: '90%'
          }],
          children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.rowSpace, _Theme.Styles.padding16],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight24, _Theme.Styles.fullWidth70],
              children: "Invest more"
            }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
              activeOpacity: _Theme.CONSTANTS.activeOpacity,
              hitSlop: _Theme.Styles.hitSlop5,
              onPress: function onPress() {
                return _goBack();
              },
              children: (0, _jsxRuntime.jsx)(Icon, {
                name: 'close',
                size: _Theme.CONSTANTS.Width24,
                color: _Theme.COLORS.THEME_BLACK
              })
            })]
          }), screenLoading == true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.flexOne, _Theme.Styles.center],
            children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
              size: 'small',
              color: _Theme.COLORS.PRIMARY_COLOR
            })
          }) : (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.flexOne],
            children: [(0, _jsxRuntime.jsxs)(_reactNative.ScrollView, {
              bounces: false,
              showsVerticalScrollIndicator: false,
              contentContainerStyle: [_Theme.Styles.flexGrowOne, _Theme.Styles.paddingHorizontal16],
              keyboardShouldPersistTaps: 'always',
              children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.padding16, _Theme.Styles.marginBottom16, _Theme.Styles.backgroundColorGreyWhite, _Theme.Styles.borderRadius8, _Theme.Styles.row, _Theme.Styles.flexWrap],
                children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
                  style: [_Theme.Styles.marginBottom16, _Theme.Styles.fullWidth],
                  children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                    style: [_Theme.Styles.marginBottom4],
                    children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                      style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorSecondary, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                      children: "Goal"
                    })
                  }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                    style: [_Theme.Styles.manropeBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                    children: goalData.name
                  })]
                }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
                  style: [_Theme.Styles.fullWidth50],
                  children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                    style: [_Theme.Styles.marginBottom4],
                    children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                      style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorSecondary, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                      children: "Target"
                    })
                  }), (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                    style: [_Theme.Styles.manropeBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                    children: ["\u20B9", (0, _Helper._formatToRupees)(goalData.target_amount)]
                  })]
                }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
                  style: [_Theme.Styles.fullWidth50],
                  children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                    style: [_Theme.Styles.marginBottom4],
                    children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                      style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorSecondary, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                      children: "Investment style"
                    })
                  }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                    style: [_Theme.Styles.manropeBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                    children: goalData.investment_style
                  })]
                })]
              }), (0, _jsxRuntime.jsx)(_FormElement.AmountTextInput, {
                label: "Lumpsum you want to invest now",
                placeHolder: "50,000",
                value: lumpsum,
                error: lumpsumError,
                inputRef: lumpsumRef,
                labelColor: _Theme.COLORS.THEME_BLACK,
                keyboardType: 'number-pad',
                maxLength: 7,
                returnKeyType: _reactNative.Platform.OS == 'android' ? 'next' : 'done',
                onSubmitEditing: function onSubmitEditing() {
                  return sipRef.current.focus();
                },
                onChangeText: function onChangeText(value) {
                  setLumpsum(value);
                }
              })]
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingBottom16],
              children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
                label: 'Continue',
                loading: false,
                type: 2,
                onPress: _handlePrimaryButton
              })
            })]
          })]
        })
      }), (0, _jsxRuntime.jsx)(_Toast.ToastView, {}), (0, _jsxRuntime.jsx)(_Modal.InvestSuccessModal, {
        show: modalVisible,
        title: 'Investment successful',
        description: 'Your goal investment order payment has been successful. You can track the order in the orders listing. Wait for T+5 days to get the allocation updated in your account. ',
        onClose: _closeModal,
        label: 'Order',
        onPrimaryButton: _onNavigation
      })]
    });
  }
