  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = DirectInvestment;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[5]);
  var _native = _$$_REQUIRE(_dependencyMap[6]);
  var _Header = _$$_REQUIRE(_dependencyMap[7]);
  var _Theme = _$$_REQUIRE(_dependencyMap[8]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[9]);
  var _Button = _$$_REQUIRE(_dependencyMap[10]);
  var _Store = _$$_REQUIRE(_dependencyMap[11]);
  var _Service = _$$_REQUIRE(_dependencyMap[12]);
  var _Helper = _$$_REQUIRE(_dependencyMap[13]);
  var _Modal = _$$_REQUIRE(_dependencyMap[14]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[15]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  var TABS_DATA = [{
    id: 1,
    name: 'SIP',
    disabled: false
  }, {
    id: 2,
    name: 'Lumpsum',
    disabled: false
  }];
  function DirectInvestment(props) {
    var _props$route$params, _summaryData$min_inve, _summaryData$min_inve2;
    var PROGRESS_DATA = _Store.Store.getState().Reducer.SIGNUP_PROGRESS;
    var navigation = (0, _native.useNavigation)();
    var sipRef = (0, _react.useRef)();
    var lumpsumRef = (0, _react.useRef)();
    var _useState = (0, _react.useState)(props.route.params.activeTab ? props.route.params.activeTab : 1),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      activeTab = _useState2[0],
      setActiveTab = _useState2[1];
    var _useState3 = (0, _react.useState)((_props$route$params = props.route.params) == null ? undefined : _props$route$params.data),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      data = _useState4[0],
      setData = _useState4[1];
    var _useState5 = (0, _react.useState)(false),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      screenLoading = _useState6[0],
      setScreenLoading = _useState6[1];
    var _useState7 = (0, _react.useState)(false),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      apiLoading = _useState8[0],
      setApiLoading = _useState8[1];
    var _useState9 = (0, _react.useState)({}),
      _useState0 = (0, _slicedToArray2.default)(_useState9, 2),
      summaryData = _useState0[0],
      setSummaryData = _useState0[1];
    var _useState1 = (0, _react.useState)(0),
      _useState10 = (0, _slicedToArray2.default)(_useState1, 2),
      sip = _useState10[0],
      setSip = _useState10[1];
    var _useState11 = (0, _react.useState)(''),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      sipError = _useState12[0],
      setSipError = _useState12[1];
    var _useState13 = (0, _react.useState)(0),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      stepSIP = _useState14[0],
      setStepSIP = _useState14[1];
    var _useState15 = (0, _react.useState)(false),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      modalVisible = _useState16[0],
      setModalVisible = _useState16[1];
    var _useState17 = (0, _react.useState)({
        min: 0,
        max: 50
      }),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 2),
      stepSIPSlider = _useState18[0],
      setStepSIPSlider = _useState18[1];
    var _useState19 = (0, _react.useState)(0),
      _useState20 = (0, _slicedToArray2.default)(_useState19, 2),
      lumpsum = _useState20[0],
      setLumpsum = _useState20[1];
    var _useState21 = (0, _react.useState)(''),
      _useState22 = (0, _slicedToArray2.default)(_useState21, 2),
      lumpsumError = _useState22[0],
      setLumpsumError = _useState22[1];
    var _useState23 = (0, _react.useState)(false),
      _useState24 = (0, _slicedToArray2.default)(_useState23, 2),
      mandateStatus = _useState24[0],
      setMandateStatus = _useState24[1];
    var _useState25 = (0, _react.useState)(props.route.params),
      _useState26 = (0, _slicedToArray2.default)(_useState25, 2),
      paramsData = _useState26[0],
      setParamsData = _useState26[1];
    (0, _react.useEffect)(function () {
      var _props$route$params2;
      setData((_props$route$params2 = props.route.params) == null ? undefined : _props$route$params2.data);
    }, [props.route.params.data]);
    (0, _react.useEffect)(function () {
      var unsubscribe = navigation.addListener('focus', function () {
        var _paramsData$data;
        var available_investments = props.route.params.data.available_investments;
        TABS_DATA[0].disabled = !available_investments.sip_invest;
        TABS_DATA[1].disabled = !available_investments.lumpsum_invest;
        if ((paramsData == null ? undefined : (_paramsData$data = paramsData.data) == null ? undefined : _paramsData$data.flow) === 'BASKET') {
          _getBasketInvestmentSummary();
        } else {
          _getFundInvestmentSummary();
        }
      });
      return unsubscribe;
    }, []);
    (0, _react.useEffect)(function () {
      setSipError('');
    }, [sip, activeTab]);
    (0, _react.useEffect)(function () {
      setLumpsumError('');
    }, [lumpsum, activeTab]);
    var _handleSelectTab = function _handleSelectTab(item) {
      setActiveTab(item.id);
    };
    var _handleSlider = function _handleSlider(value) {
      setStepSIP(value);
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
      var min_lumpsum = summaryData.min_investments.lumpsum;
      var min_sip = summaryData.min_investments.sip;
      if (data.available_investments.sip_invest == true && activeTab == 1) {
        if (sip == 0) {
          setSipError('SIP amount is required');
          sipRef.current.focus();
          return false;
        } else if (sip < summaryData.min_investments.sip) {
          setSipError("Minimum SIP \u20B9" + (0, _Helper._formatToRupees)(min_sip) + " required");
          sipRef.current.focus();
          return false;
        }
      }
      if (data.available_investments.lumpsum_invest == true && activeTab == 2) {
        if (lumpsum == 0) {
          setLumpsumError('Lumpsum amount is required');
          lumpsumRef.current.focus();
          return false;
        } else if (lumpsum < summaryData.min_investments.lumpsum) {
          setLumpsumError("Minimum Lumpsum amount of \u20B9" + (0, _Helper._formatToRupees)(min_lumpsum) + " required");
          lumpsumRef.current.focus();
          return false;
        }
      }
      return true;
    };
    var _handlePrimaryButton = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        var is_valid = _validateFields();
        _reactNative.Keyboard.dismiss();
        if (is_valid == true && (PROGRESS_DATA.status == 'INVESTED' || PROGRESS_DATA.status == 'VERIFIED' || PROGRESS_DATA.status == 'ACCOUNT_CREATED')) {
          var _props$route$params3, _props$route$params3$;
          var _data = {
            id: summaryData.id,
            type: props.route.params.data.type,
            name: summaryData.name,
            lumpsum: {
              amount: lumpsum
            },
            sip: {
              amount: sip,
              step_sip: stepSIP
            },
            sip_dates: summaryData.sip_dates,
            mandate_status: summaryData.mandate_status
          };
          navigation.navigate('invest', {
            from: ((_props$route$params3 = props.route.params) == null ? undefined : (_props$route$params3$ = _props$route$params3.data) == null ? undefined : _props$route$params3$.flow) == 'BASKET' ? 'basket' : 'mf',
            data: _data
          });
        }
      });
      return function _handlePrimaryButton() {
        return _ref.apply(this, arguments);
      };
    }();
    var _getBasketInvestmentSummary = function () {
      var _ref2 = (0, _asyncToGenerator2.default)(function* () {
        var _paramsData$data2;
        var api = 'baskets/summary';
        var is_get = false;
        var params = {
          basket_id: paramsData == null ? undefined : (_paramsData$data2 = paramsData.data) == null ? undefined : _paramsData$data2.id
        };
        try {
          setScreenLoading(true);
          var response = yield (0, _Service.Service)(is_get, api, params);
          if (response.status_code == 200) {
            var _data2$min_investment, _data2$min_investment2;
            var _data2 = response.data;
            var sip_dates_format = [];
            if (_data2.sip_dates != null) {
              var sip_dates = _data2.sip_dates.split(',');
              sip_dates_format = sip_dates.map(function (item) {
                return Number(item);
              });
            }
            var mf_data = {
              id: props.route.params.data.id,
              name: _data2 == null ? undefined : _data2.basket,
              type: props.route.params.data.type,
              image: _data2.image,
              nav: null,
              sip_dates: sip_dates_format,
              min_investments: {
                sip: _data2 == null ? undefined : (_data2$min_investment = _data2.min_investment) == null ? undefined : _data2$min_investment.min_invest_sip,
                lumpsum: _data2 == null ? undefined : (_data2$min_investment2 = _data2.min_investment) == null ? undefined : _data2$min_investment2.min_invest
              },
              mandate_status: _data2.mandate_status
            };
            setSummaryData(mf_data);
          }
          setScreenLoading(false);
        } catch (error) {}
      });
      return function _getBasketInvestmentSummary() {
        return _ref2.apply(this, arguments);
      };
    }();
    var _getFundInvestmentSummary = function () {
      var _ref3 = (0, _asyncToGenerator2.default)(function* () {
        var api = 'mf/summary';
        var is_get = false;
        var params = {
          mf_id: props.route.params.data.id,
          type: props.route.params.data.type
        };
        try {
          setScreenLoading(true);
          var response = yield (0, _Service.Service)(is_get, api, params);
          if (response.status_code == 200) {
            var _data3 = response.data;
            var sip_dates_format = [];
            if (_data3.sip_dates != null) {
              var sip_dates = _data3.sip_dates.split(',');
              sip_dates_format = sip_dates.map(function (item) {
                return Number(item);
              });
            }
            var mf_data = {
              id: props.route.params.data.id,
              name: _data3.name,
              type: props.route.params.data.type,
              image: _data3.image,
              nav: _data3.nav,
              sip_dates: sip_dates_format,
              min_investments: _data3.min_investment,
              mandate_status: _data3.mandate_status
            };
            setSummaryData(mf_data);
          }
          setScreenLoading(false);
        } catch (error) {}
      });
      return function _getFundInvestmentSummary() {
        return _ref3.apply(this, arguments);
      };
    }();
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaContext.SafeAreaView, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
      edges: _Theme.CONSTANTS.edges,
      children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.WHITE
      }), (0, _jsxRuntime.jsxs)(_reactNative.KeyboardAvoidingView, {
        behavior: _reactNative.Platform.OS === 'ios' ? 'padding' : 'height',
        keyboardVerticalOffset: _reactNative.Platform.OS === 'ios' ? 20 : 20,
        enabled: true,
        style: [_Theme.Styles.flexOne],
        children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.paddingHorizontal16],
          children: (0, _jsxRuntime.jsx)(_Header.CustomNavBar, {
            navigationEnabled: true,
            title: 'Start investment'
          })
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
            style: [_Theme.Styles.flexOne],
            contentContainerStyle: [_Theme.Styles.flexGrowOne],
            overScrollMode: 'never',
            keyboardShouldPersistTaps: 'always',
            children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.padding16, _Theme.Styles.marginTop24, _Theme.Styles.backgroundColorGreyWhite, _Theme.Styles.borderRadius8, _Theme.Styles.marginHorizontal16],
              children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter],
                children: [(0, _jsxRuntime.jsx)(_reactNative.Image, {
                  source: {
                    uri: summaryData.image
                  },
                  style: [_Theme.Styles.heightWidth36, _Theme.Styles.marginRight8],
                  resizeMode: "contain"
                }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight20, _Theme.Styles.fullWidth90],
                  numberOfLines: 2,
                  children: summaryData.name
                })]
              }), (summaryData == null ? undefined : summaryData.nav) != null && (0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter, _Theme.Styles.marginTop8],
                children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorLiteGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                  children: "NAV"
                }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                  style: [_Theme.Styles.marginLeft8],
                  children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                    style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorSuccessGreen, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                    children: ["\u20B9", summaryData.nav]
                  })
                })]
              })]
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginVertical16],
              children: (0, _jsxRuntime.jsx)(_Header.CustomTab, {
                activeTab: activeTab,
                data: TABS_DATA,
                disabled: screenLoading,
                onSelectTab: _handleSelectTab
              })
            }), data.available_investments.sip_invest == true && activeTab == 1 && (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.padding16],
              children: [(0, _jsxRuntime.jsx)(_FormElement.AmountTextInput, {
                label: "SIP amount",
                labelColor: _Theme.COLORS.THEME_BLACK,
                placeHolder: summaryData == null ? undefined : (_summaryData$min_inve = summaryData.min_investments) == null ? undefined : _summaryData$min_inve.sip.toString(),
                value: sip,
                error: sipError,
                inputRef: sipRef,
                keyboardType: 'number-pad',
                maxLength: 7,
                returnKeyType: 'done',
                isMandatory: true,
                onSubmitEditing: function onSubmitEditing() {
                  return sipRef.current.blur();
                },
                onChangeText: function onChangeText(value) {
                  setSip(value);
                }
              }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.rowCenter],
                children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.marginTop16],
                  children: ["Increase my SIP annually", (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                    style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.colorBlack],
                    children: ['', " ", stepSIP, "%"]
                  })]
                })
              }), (0, _jsxRuntime.jsx)(_FormElement.Slider, {
                min: stepSIPSlider['min'],
                max: stepSIPSlider['max'],
                values: [stepSIP],
                step: 1,
                type: 3,
                sliderLength: _Theme.CONSTANTS.Width328,
                onValuesChange: function onValuesChange(value) {
                  return _handleSlider(value);
                }
              })]
            }), data.available_investments.lumpsum_invest == true && activeTab == 2 && (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.padding16],
              children: (0, _jsxRuntime.jsx)(_FormElement.AmountTextInput, {
                label: "Lumpsum amount",
                labelColor: _Theme.COLORS.THEME_BLACK,
                placeHolder: summaryData == null ? undefined : (_summaryData$min_inve2 = summaryData.min_investments) == null ? undefined : _summaryData$min_inve2.lumpsum.toString(),
                value: lumpsum,
                error: lumpsumError,
                inputRef: lumpsumRef,
                keyboardType: 'number-pad',
                maxLength: 7,
                returnKeyType: 'done',
                isMandatory: true,
                onSubmitEditing: function onSubmitEditing() {
                  return lumpsumRef.current.blur();
                },
                onChangeText: function onChangeText(value) {
                  setLumpsum(value);
                }
              })
            })]
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.padding16],
            children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
              label: 'Invest Now',
              loading: apiLoading,
              onPress: _handlePrimaryButton
            })
          })]
        })]
      }), (0, _jsxRuntime.jsx)(_Modal.InvestSuccessModal, {
        show: modalVisible,
        title: 'Investment successful',
        description: 'Your goal investment order payment has been successful. You can track the order in the orders listing. Wait for T+5 days to get the allocation updated in your account. ',
        onClose: _closeModal,
        label: 'View Order',
        onPrimaryButton: _onNavigation
      })]
    });
  }
