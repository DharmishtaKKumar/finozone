  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Custom;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _native = _$$_REQUIRE(_dependencyMap[5]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[6]));
  var _Theme = _$$_REQUIRE(_dependencyMap[7]);
  var _Header = _$$_REQUIRE(_dependencyMap[8]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[9]);
  var _Card = _$$_REQUIRE(_dependencyMap[10]);
  var _converter = _$$_REQUIRE(_dependencyMap[11]);
  var _Charts = _$$_REQUIRE(_dependencyMap[12]);
  var _Button = _$$_REQUIRE(_dependencyMap[13]);
  var _Helper = _$$_REQUIRE(_dependencyMap[14]);
  var _Toast = _$$_REQUIRE(_dependencyMap[15]);
  var _Store = _$$_REQUIRE(_dependencyMap[16]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[17]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function Custom(props) {
    var USER_DETAIL = _Store.Store.getState().Reducer.USER_DATA;
    var navigation = (0, _native.useNavigation)();
    var lumpsumRef = (0, _react.useRef)();
    var sipRef = (0, _react.useRef)();
    var reasonRef = (0, _react.useRef)();
    var _useState = (0, _react.useState)(props.route.params.goal_id),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      goalId = _useState2[0],
      setGoalId = _useState2[1];
    var _useState3 = (0, _react.useState)(true),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      screenLoading = _useState4[0],
      setScreenLoading = _useState4[1];
    var _useState5 = (0, _react.useState)(false),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      apiLoading = _useState6[0],
      setApiLoading = _useState6[1];
    var _useState7 = (0, _react.useState)({}),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      userData = _useState8[0],
      setUserData = _useState8[1];
    var _useState9 = (0, _react.useState)(''),
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      reason = _useState10[0],
      setReason = _useState10[1];
    var _useState11 = (0, _react.useState)(''),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      reasonError = _useState12[0],
      setReasonError = _useState12[1];
    var _useState13 = (0, _react.useState)(0),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      lumpsum = _useState14[0],
      setLumpsum = _useState14[1];
    var _useState15 = (0, _react.useState)(''),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      lumpsumError = _useState16[0],
      setLumpsumError = _useState16[1];
    var _useState17 = (0, _react.useState)(0),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 2),
      sip = _useState18[0],
      setSip = _useState18[1];
    var _useState19 = (0, _react.useState)(''),
      _useState20 = (0, _slicedToArray2.default)(_useState19, 2),
      sipError = _useState20[0],
      setSipError = _useState20[1];
    var _useState21 = (0, _react.useState)(null),
      _useState22 = (0, _slicedToArray2.default)(_useState21, 2),
      tenure = _useState22[0],
      setTenure = _useState22[1];
    var _useState23 = (0, _react.useState)({}),
      _useState24 = (0, _slicedToArray2.default)(_useState23, 2),
      tenureSlider = _useState24[0],
      setTenureSlider = _useState24[1];
    var _useState25 = (0, _react.useState)(6),
      _useState26 = (0, _slicedToArray2.default)(_useState25, 2),
      stepSIP = _useState26[0],
      setStepSIP = _useState26[1];
    var _useState27 = (0, _react.useState)(1),
      _useState28 = (0, _slicedToArray2.default)(_useState27, 2),
      investmentStyleId = _useState28[0],
      setInvestmentStyleId = _useState28[1];
    var _useState29 = (0, _react.useState)({}),
      _useState30 = (0, _slicedToArray2.default)(_useState29, 2),
      adminData = _useState30[0],
      setAdminData = _useState30[1];
    var _useState31 = (0, _react.useState)({}),
      _useState32 = (0, _slicedToArray2.default)(_useState31, 2),
      stepSIPSlider = _useState32[0],
      setStepSIPSlider = _useState32[1];
    var _useState33 = (0, _react.useState)({}),
      _useState34 = (0, _slicedToArray2.default)(_useState33, 2),
      returnsData = _useState34[0],
      setReturnsData = _useState34[1];
    var _useState35 = (0, _react.useState)(null),
      _useState36 = (0, _slicedToArray2.default)(_useState35, 2),
      returnsPercentage = _useState36[0],
      setReturnsPercentage = _useState36[1];
    var _useState37 = (0, _react.useState)(null),
      _useState38 = (0, _slicedToArray2.default)(_useState37, 2),
      fdReturnsPercentage = _useState38[0],
      setFdReturnsPercentage = _useState38[1];
    var _useState39 = (0, _react.useState)([]),
      _useState40 = (0, _slicedToArray2.default)(_useState39, 2),
      fundsData = _useState40[0],
      setFundsData = _useState40[1];
    var _useState41 = (0, _react.useState)(0),
      _useState42 = (0, _slicedToArray2.default)(_useState41, 2),
      corpus = _useState42[0],
      setCorpus = _useState42[1];
    var _useState43 = (0, _react.useState)(0),
      _useState44 = (0, _slicedToArray2.default)(_useState43, 2),
      fdValue = _useState44[0],
      setFdValue = _useState44[1];
    var _useState45 = (0, _react.useState)(0),
      _useState46 = (0, _slicedToArray2.default)(_useState45, 2),
      targetValue = _useState46[0],
      setTargetValue = _useState46[1];
    (0, _react.useEffect)(function () {
      _getDetails();
    }, []);
    (0, _react.useEffect)(function () {
      setLumpsumError('');
    }, [lumpsum]);
    (0, _react.useEffect)(function () {
      setSipError('');
    }, [sip]);
    (0, _react.useEffect)(function () {
      setReasonError('');
    }, [reason]);
    var _handleSlider = function _handleSlider(value, type) {
      if (type == 1) {
        setTenure(value);
      } else if (type == 2) {
        setStepSIP(value);
      }
    };
    (0, _react.useEffect)(function () {
      if (sip > 0 || lumpsum > 0) {
        var target_value = (0, _Helper._getFinvestoReturns)(sip, lumpsum, returnsPercentage, tenure, stepSIP);
        setTargetValue(target_value);
        var invested_value = (0, _Helper._getCorpus)(sip, lumpsum, tenure, stepSIP);
        setCorpus(invested_value);
        var fd_value = (0, _Helper._getFdReturns)(sip, lumpsum, returnsPercentage, tenure, stepSIP);
        setFdValue(fd_value);
      }
    }, [sip, lumpsum, returnsPercentage, tenure, stepSIP]);
    var _handleInvestmentStyleChange = function _handleInvestmentStyleChange(id) {
      setInvestmentStyleId(id);
      if (returnsData != null) {
        if (Object.keys(returnsData).length != 0) {
          setFundsData(returnsData[id.toString()].fund_list);
          setReturnsPercentage(returnsData[id.toString()].finozone);
          setFdReturnsPercentage(returnsData[id.toString()].fd);
        }
      }
    };
    var _validateFields = function _validateFields() {
      if (sip == 0 && lumpsum == 0) {
        _reactNativeToastMessage.default.show({
          type: 'failure',
          text1: 'Either SIP or lumpsum amount is required'
        });
        return false;
      }
      if (tenure <= 0) {
        _reactNativeToastMessage.default.show({
          type: 'failure',
          text1: 'Child education must starts after current age'
        });
        return false;
      }
      if (reason.length == 0) {
        setReasonError('Reason is required');
        return false;
      }
      return true;
    };
    var _handlePrimaryButton = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        var is_valid_fields = _validateFields();
        if (is_valid_fields == true) {
          _reactNative.Keyboard.dismiss();
          setApiLoading(true);
          var kyc_status = yield (0, _Helper._checkKycStatus)();
          var params = {
            general_data: {
              is_inflation_enabled: false,
              tenure: tenure,
              name: reason
            },
            goal_id: goalId,
            target_value: targetValue,
            lumpsum: {
              amount: lumpsum
            },
            sip: {
              amount: sip,
              step_sip: stepSIP
            },
            investment_style: investmentStyleId
          };
          try {
            var response = yield (0, _Helper._setGoalDetails)(params);
            console.log('valid |', JSON.stringify(response));
            if (response.status == true) {
              if (kyc_status == 3) {
                var data = {
                  id: goalId,
                  type: null
                };
                navigation.navigate('invest', {
                  from: 'goal',
                  data: data
                });
              } else if (kyc_status == 2) {
                _reactNativeToastMessage.default.show({
                  type: 'success',
                  text1: 'Your KYC is under verification. We will update you on the status soon.'
                });
              } else if (kyc_status == 1) {
                navigation.navigate('personalDetail');
              }
            } else {
              _reactNativeToastMessage.default.show({
                type: 'failure',
                text1: response.data
              });
            }
            setApiLoading(false);
          } catch (error) {
            setApiLoading(false);
          }
        }
        ;
      });
      return function _handlePrimaryButton() {
        return _ref.apply(this, arguments);
      };
    }();
    var _getDetails = function () {
      var _ref2 = (0, _asyncToGenerator2.default)(function* () {
        var params = {
          goal_id: goalId,
          is_invested: false
        };
        try {
          var response = yield (0, _Helper._getGoalDetails)(params);
          if (response.status == true) {
            var data = response.data;
            var returns = data.returns;
            setAdminData(data.admin_configured);
            setUserData(data.user_configured);
            setTenureSlider({
              'min': data.admin_configured.meta_data.tenure.min,
              'max': data.admin_configured.meta_data.tenure.max
            });
            setStepSIPSlider({
              'min': data.admin_configured.meta_data.step_sip.min,
              'max': data.admin_configured.meta_data.step_sip.max
            });
            setReturnsData(returns);
            setInvestmentStyleId(data.investment_style);
            setFundsData(returns[data.investment_style.toString()].fund_list);
            setReturnsPercentage(returns[data.investment_style.toString()].finozone);
            setFdReturnsPercentage(returns[data.investment_style.toString()].fd);
            if (data.is_configured) {
              var configuration = data.user_configured;
              setTenure(configuration.tenure);
              setSip(configuration.sip);
              setStepSIP(configuration.step_sip);
              setLumpsum(configuration.lumpsum);
              setReason(configuration.name);
            } else {
              setTenure(data.admin_configured.meta_data.tenure.default);
            }
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.data
            });
          }
          setScreenLoading(false);
        } catch (error) {
          setScreenLoading(false);
        }
      });
      return function _getDetails() {
        return _ref2.apply(this, arguments);
      };
    }();
    return (0, _jsxRuntime.jsxs)(_reactNative.SafeAreaView, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
      forceInset: [_Theme.CONSTANTS.forceInset],
      children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.WHITE
      }), (0, _jsxRuntime.jsx)(_reactNative.KeyboardAvoidingView, {
        behavior: _reactNative.Platform.OS === 'ios' ? 'padding' : null,
        enabled: true,
        style: [_Theme.Styles.flexGrowOne],
        children: screenLoading == true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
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
            keyboardShouldPersistTaps: "always",
            overScrollMode: 'never',
            style: [_Theme.Styles.flexOne, _Theme.Styles.paddingHorizontal16],
            contentContainerStyle: [_Theme.Styles.flexGrowOne],
            children: [(0, _jsxRuntime.jsx)(_Header.CustomNavBar, {
              navigationEnabled: true,
              title: null,
              rightIcon: null
            }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius16, _Theme.Styles.padding16, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorGreyishWhite],
              children: [(0, _jsxRuntime.jsx)(_reactNative.Image, {
                source: _$$_REQUIRE(_dependencyMap[18]),
                style: [_Theme.Styles.width120, _Theme.Styles.height117, _Theme.Styles.position, _Theme.Styles.right0, _Theme.Styles.topMinus14],
                resizeMode: 'contain'
              }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.marginBottom16],
                children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize24, _Theme.Styles.lineHeight30, _Theme.Styles.colorBlackTheme, _Theme.Styles.flexOne],
                  numberOfLines: 2,
                  children: adminData.name
                }), (0, _jsxRuntime.jsx)(_reactNative.Image, {
                  source: {
                    uri: adminData.icon
                  },
                  style: [_Theme.Styles.heightWidth56]
                })]
              }), (0, _jsxRuntime.jsx)(_FormElement.CustomTextInput, {
                label: "Reason for the investment",
                placeHolder: "Enter the reason",
                isMandatory: true,
                value: reason,
                error: reasonError,
                inputRef: reasonRef,
                keyboardType: 'default',
                returnKeyType: 'next',
                autoCapitalize: 'sentences',
                onSubmitEditing: function onSubmitEditing() {
                  return lumpsumRef.current.focus();
                },
                onChangeText: function onChangeText(value) {
                  setReason(value);
                }
              }), (0, _jsxRuntime.jsx)(_FormElement.AmountTextInput, {
                label: "Lumpsum amount",
                placeHolder: "25,000",
                isMandatory: false,
                value: lumpsum,
                error: lumpsumError,
                inputRef: lumpsumRef,
                keyboardType: 'number-pad',
                maxLength: 7,
                returnKeyType: _reactNative.Platform.OS == 'android' ? 'next' : 'done',
                onSubmitEditing: function onSubmitEditing() {
                  return sipRef.current.focus();
                },
                onChangeText: function onChangeText(value) {
                  setLumpsum(value);
                }
              }), (0, _jsxRuntime.jsx)(_FormElement.AmountTextInput, {
                label: "SIP amount",
                placeHolder: "15,000",
                isMandatory: false,
                value: sip,
                error: sipError,
                inputRef: sipRef,
                keyboardType: 'number-pad',
                maxLength: 7,
                returnKeyType: 'done',
                onSubmitEditing: function onSubmitEditing() {
                  return sipRef.current.focus();
                },
                onChangeText: function onChangeText(value) {
                  setSip(value);
                }
              }), (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.colorGunSmokeGrey],
                children: ["Tenure", (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.colorBlackTheme],
                  children: ['', " ", tenure, " year", tenure > 1 && 's']
                })]
              }), (0, _jsxRuntime.jsx)(_FormElement.Slider, {
                min: tenureSlider['min'],
                max: tenureSlider['max'],
                values: [tenure],
                step: 1,
                type: 2,
                sliderLength: _Theme.CONSTANTS.Width296,
                onValuesChange: function onValuesChange(value) {
                  return _handleSlider(value, 1);
                }
              }), (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.marginTop16],
                children: ["Increase my SIP annually", (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20, _Theme.Styles.colorBlackTheme],
                  children: ['', " ", stepSIP, "%"]
                })]
              }), (0, _jsxRuntime.jsx)(_FormElement.Slider, {
                min: stepSIPSlider['min'],
                max: stepSIPSlider['max'],
                values: [stepSIP],
                step: 1,
                type: 3,
                sliderLength: _Theme.CONSTANTS.Width296,
                onValuesChange: function onValuesChange(value) {
                  return _handleSlider(value, 2);
                }
              })]
            }), (0, _jsxRuntime.jsx)(_Card.InvestmentStyle, {
              selectedId: investmentStyleId,
              onChange: _handleInvestmentStyleChange
            }), (0, _jsxRuntime.jsx)(_Card.GoalFunds, {
              data: fundsData
            }), corpus > 0 && (0, _jsxRuntime.jsx)(_Charts.GoalReturnsChart, {
              data: {
                fd: fdValue,
                finvesto: targetValue,
                corpus: corpus,
                finvesto_returns_p: returnsPercentage,
                investment_style_id: investmentStyleId
              }
            })]
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.padding16],
            children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
              label: 'Invest Now',
              loading: apiLoading,
              type: 2,
              onPress: _handlePrimaryButton
            })
          })]
        })
      }), (0, _jsxRuntime.jsx)(_Toast.ToastView, {})]
    });
  }
