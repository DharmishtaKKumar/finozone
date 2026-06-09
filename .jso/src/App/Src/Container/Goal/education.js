  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Education;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[5]);
  var _native = _$$_REQUIRE(_dependencyMap[6]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[7]));
  var _Theme = _$$_REQUIRE(_dependencyMap[8]);
  var _Header = _$$_REQUIRE(_dependencyMap[9]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[10]);
  var _Button = _$$_REQUIRE(_dependencyMap[11]);
  var _converter = _$$_REQUIRE(_dependencyMap[12]);
  var _Card = _$$_REQUIRE(_dependencyMap[13]);
  var _Charts = _$$_REQUIRE(_dependencyMap[14]);
  var _Helper = _$$_REQUIRE(_dependencyMap[15]);
  var _Store = _$$_REQUIRE(_dependencyMap[16]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[17]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  function Education(props) {
    var USER_DETAIL = _Store.Store.getState().Reducer.USER_DATA;
    var lumpsumRef = (0, _react.useRef)();
    var SIPRef = (0, _react.useRef)();
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(true),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      screenLoading = _useState2[0],
      setScreenLoading = _useState2[1];
    var _useState3 = (0, _react.useState)(false),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      apiLoading = _useState4[0],
      setApiLoading = _useState4[1];
    var _useState5 = (0, _react.useState)(props.route.params.goal_id),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      goalId = _useState6[0],
      setGoalId = _useState6[1];
    var _useState7 = (0, _react.useState)({}),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      adminData = _useState8[0],
      setAdminData = _useState8[1];
    var _useState9 = (0, _react.useState)({}),
      _useState0 = (0, _slicedToArray2.default)(_useState9, 2),
      userData = _useState0[0],
      setUserData = _useState0[1];
    var _useState1 = (0, _react.useState)({}),
      _useState10 = (0, _slicedToArray2.default)(_useState1, 2),
      returnsData = _useState10[0],
      setReturnsData = _useState10[1];
    var _useState11 = (0, _react.useState)(0),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      lumpsum = _useState12[0],
      setLumpsum = _useState12[1];
    var _useState13 = (0, _react.useState)(''),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      lumpsumError = _useState14[0],
      setLumpsumError = _useState14[1];
    var _useState15 = (0, _react.useState)(0),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      sip = _useState16[0],
      setSIP = _useState16[1];
    var _useState17 = (0, _react.useState)(''),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 2),
      SIPError = _useState18[0],
      setSIPError = _useState18[1];
    var _useState19 = (0, _react.useState)(5),
      _useState20 = (0, _slicedToArray2.default)(_useState19, 2),
      currentAge = _useState20[0],
      setCurrentAge = _useState20[1];
    var _useState21 = (0, _react.useState)(''),
      _useState22 = (0, _slicedToArray2.default)(_useState21, 2),
      currentAgeError = _useState22[0],
      setCurrentAgeError = _useState22[1];
    var _useState23 = (0, _react.useState)({}),
      _useState24 = (0, _slicedToArray2.default)(_useState23, 2),
      currentAgeSlider = _useState24[0],
      setCurrentAgeSlider = _useState24[1];
    var _useState25 = (0, _react.useState)(15),
      _useState26 = (0, _slicedToArray2.default)(_useState25, 2),
      educationAge = _useState26[0],
      setEducationAge = _useState26[1];
    var _useState27 = (0, _react.useState)(''),
      _useState28 = (0, _slicedToArray2.default)(_useState27, 2),
      educationAgeError = _useState28[0],
      setEducationAgeError = _useState28[1];
    var _useState29 = (0, _react.useState)({}),
      _useState30 = (0, _slicedToArray2.default)(_useState29, 2),
      educationAgeSlider = _useState30[0],
      setEducationAgeSlider = _useState30[1];
    var _useState31 = (0, _react.useState)(null),
      _useState32 = (0, _slicedToArray2.default)(_useState31, 2),
      tenure = _useState32[0],
      setTenure = _useState32[1];
    var _useState33 = (0, _react.useState)(0),
      _useState34 = (0, _slicedToArray2.default)(_useState33, 2),
      stepSIP = _useState34[0],
      setStepSIP = _useState34[1];
    var _useState35 = (0, _react.useState)({}),
      _useState36 = (0, _slicedToArray2.default)(_useState35, 2),
      stepSIPSlider = _useState36[0],
      setStepSIPSlider = _useState36[1];
    var _useState37 = (0, _react.useState)([]),
      _useState38 = (0, _slicedToArray2.default)(_useState37, 2),
      fundsList = _useState38[0],
      setFundsList = _useState38[1];
    var _useState39 = (0, _react.useState)(null),
      _useState40 = (0, _slicedToArray2.default)(_useState39, 2),
      returnsPercentage = _useState40[0],
      setReturnsPercentage = _useState40[1];
    var _useState41 = (0, _react.useState)(null),
      _useState42 = (0, _slicedToArray2.default)(_useState41, 2),
      fdReturnsPercentage = _useState42[0],
      setFdReturnsPercentage = _useState42[1];
    var _useState43 = (0, _react.useState)(1),
      _useState44 = (0, _slicedToArray2.default)(_useState43, 2),
      investmentStyleId = _useState44[0],
      setInvestmentStyleId = _useState44[1];
    var _useState45 = (0, _react.useState)(0),
      _useState46 = (0, _slicedToArray2.default)(_useState45, 2),
      corpus = _useState46[0],
      setCorpus = _useState46[1];
    var _useState47 = (0, _react.useState)(0),
      _useState48 = (0, _slicedToArray2.default)(_useState47, 2),
      fdValue = _useState48[0],
      setFdValue = _useState48[1];
    var _useState49 = (0, _react.useState)(0),
      _useState50 = (0, _slicedToArray2.default)(_useState49, 2),
      targetValue = _useState50[0],
      setTargetValue = _useState50[1];
    (0, _react.useEffect)(function () {
      _getDetails();
    }, []);
    (0, _react.useEffect)(function () {
      _updateTenure();
    }, [educationAge, currentAge]);
    (0, _react.useEffect)(function () {
      setLumpsumError('');
    }, [lumpsum]);
    (0, _react.useEffect)(function () {
      setSIPError('');
    }, [sip]);
    (0, _react.useEffect)(function () {
      if (sip > 0 || lumpsum > 0) {
        var final_value = (0, _Helper._getFinvestoReturns)(sip, lumpsum, returnsPercentage, tenure, stepSIP);
        setTargetValue(final_value);
        var invested_value = (0, _Helper._getCorpus)(sip, lumpsum, tenure, stepSIP);
        setCorpus(invested_value);
        var fd_value = (0, _Helper._getFdReturns)(sip, lumpsum, returnsPercentage, tenure, stepSIP);
        setFdValue(fd_value);
      } else {
        setCorpus(0);
        setTargetValue(0);
        setFdValue(0);
      }
    }, [sip, lumpsum, returnsPercentage, tenure, stepSIP]);
    var _handleSlider = function _handleSlider(value, type) {
      if (type == 1) {
        setCurrentAge(value);
      } else if (type == 2) {
        setEducationAge(value);
      } else if (type == 3) {
        setStepSIP(value);
      }
    };
    var _updateTenure = (0, _react.useCallback)(function () {
      var tenure = educationAge - currentAge;
      setTenure(tenure);
      if (tenure <= 0) {
        setEducationAgeError('current age should be less than the education age');
      } else {
        setEducationAgeError('');
      }
    });
    var _handleInvestmentStyleChange = function _handleInvestmentStyleChange(id) {
      setInvestmentStyleId(id);
      if (returnsData != null) {
        if (Object.keys(returnsData).length != 0) {
          setFundsList(returnsData[id.toString()].fund_list);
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
      return true;
    };
    var _handlePrimaryButton = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        var is_valid = _validateFields();
        if (is_valid == true) {
          _reactNative.Keyboard.dismiss();
          setApiLoading(true);
          var kyc_status = yield (0, _Helper._checkKycStatus)();
          var params = {
            general_data: {
              is_inflation_enabled: false,
              tenure: tenure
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
            investment_style: investmentStyleId,
            additional_data: {
              current_age: currentAge,
              education_age: educationAge
            }
          };
          try {
            var response = yield (0, _Helper._setGoalDetails)(params);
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
            setCurrentAgeSlider({
              min: data.admin_configured.meta_data.from.min,
              max: data.admin_configured.meta_data.from.max,
              step: data.admin_configured.meta_data.from.step
            });
            setEducationAgeSlider({
              min: data.admin_configured.meta_data.to.min,
              max: data.admin_configured.meta_data.to.max,
              step: data.admin_configured.meta_data.to.step
            });
            setStepSIPSlider({
              min: data.admin_configured.meta_data.step_sip.min,
              max: data.admin_configured.meta_data.step_sip.max,
              step: data.admin_configured.meta_data.step_sip.step
            });
            setReturnsData(returns);
            setInvestmentStyleId(data.investment_style);
            setFundsList(returns[data.investment_style.toString()].fund_list);
            setReturnsPercentage(returns[data.investment_style.toString()].finozone);
            setFdReturnsPercentage(returns[data.investment_style.toString()].fd);
            if (data.is_configured) {
              var configuration = data.user_configured;
              setSIP(configuration.sip);
              setStepSIP(configuration.step_sip);
              setLumpsum(configuration.lumpsum);
              setCurrentAge(configuration.additional_data.current_age != undefined && configuration.additional_data.current_age);
              setEducationAge(configuration.additional_data.education_age != undefined && configuration.additional_data.education_age);
            } else {
              setCurrentAge(data.admin_configured.meta_data.from.default);
              setEducationAge(data.admin_configured.meta_data.to.default);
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
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaContext.SafeAreaView, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
      edges: _Theme.CONSTANTS.edges,
      children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.WHITE
      }), (0, _jsxRuntime.jsx)(_reactNative.KeyboardAvoidingView, {
        behavior: _reactNative.Platform.OS === 'ios' ? 'padding' : 'height',
        keyboardVerticalOffset: _reactNative.Platform.OS === 'ios' ? 20 : 20,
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
            style: [_Theme.Styles.flexOne, _Theme.Styles.paddingHorizontal16],
            contentContainerStyle: [_Theme.Styles.flexGrowOne],
            showsVerticalScrollIndicator: false,
            scrollEnabled: true,
            bounces: false,
            keyboardShouldPersistTaps: 'always',
            overScrollMode: 'never',
            children: [(0, _jsxRuntime.jsx)(_Header.CustomNavBar, {
              navigationEnabled: true,
              title: null,
              rightIcon: null
            }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.padding16, _Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius16, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorGreyishWhite],
              children: [(0, _jsxRuntime.jsx)(_reactNative.Image, {
                source: _$$_REQUIRE(_dependencyMap[18]),
                style: [_Theme.Styles.width120, _Theme.Styles.height117, _Theme.Styles.position, _Theme.Styles.right0, _Theme.Styles.topMinus14],
                resizeMode: 'contain'
              }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.rowSpaceCenter, _Theme.Styles.marginBottom16],
                children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize24, _Theme.Styles.lineHeight30, _Theme.Styles.flexOne],
                  numberOfLines: 2,
                  children: adminData.name
                }), (0, _jsxRuntime.jsx)(_reactNative.Image, {
                  source: {
                    uri: adminData.icon
                  },
                  style: [_Theme.Styles.heightWidth56]
                })]
              }), (0, _jsxRuntime.jsx)(_FormElement.AmountTextInput, {
                label: "Lumpsum amount",
                value: lumpsum,
                error: lumpsumError,
                inputRef: lumpsumRef,
                keyboardType: 'number-pad',
                maxLength: 7,
                returnKeyType: _reactNative.Platform.OS == 'android' ? 'next' : 'done',
                placeHolder: "50,000",
                onSubmitEditing: function onSubmitEditing() {
                  return SIPRef.current.focus();
                },
                onChangeText: function onChangeText(val) {
                  setLumpsum(val);
                }
              }), (0, _jsxRuntime.jsx)(_FormElement.AmountTextInput, {
                label: "SIP amount",
                value: sip,
                error: SIPError,
                inputRef: SIPRef,
                keyboardType: 'number-pad',
                maxLength: 7,
                returnKeyType: 'done',
                placeHolder: "5,000",
                onSubmitEditing: function onSubmitEditing() {
                  return SIPRef.current.blur();
                },
                onChangeText: function onChangeText(val) {
                  setSIP(val);
                }
              }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.rowCenter, _Theme.Styles.marginBottom8],
                children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                  children: ["Current age of child", ' ', (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                    style: [_Theme.Styles.colorBlackTheme, _Theme.Styles.manropeBold],
                    children: [currentAge, " ", currentAge > 1 ? 'years' : 'year']
                  })]
                })
              }), (0, _jsxRuntime.jsx)(_FormElement.Slider, {
                min: currentAgeSlider['min'],
                max: currentAgeSlider['max'],
                step: currentAgeSlider['step'],
                values: [currentAge],
                type: 2,
                sliderLength: _Theme.CONSTANTS.Width296,
                error: currentAgeError,
                onValuesChange: function onValuesChange(value) {
                  return _handleSlider(value, 1);
                }
              }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.rowCenter, _Theme.Styles.marginBottom8],
                children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                  children: ["Education age of my child starts at", ' ', (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                    style: [_Theme.Styles.colorBlackTheme, _Theme.Styles.manropeBold],
                    children: [educationAge, " ", educationAge > 1 ? 'years' : 'year']
                  })]
                })
              }), (0, _jsxRuntime.jsx)(_FormElement.Slider, {
                min: educationAgeSlider['min'],
                max: educationAgeSlider['max'],
                step: educationAgeSlider['step'],
                values: [educationAge],
                type: 2,
                sliderLength: _Theme.CONSTANTS.Width296,
                error: educationAgeError,
                onValuesChange: function onValuesChange(value) {
                  return _handleSlider(value, 2);
                }
              }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.rowCenter, _Theme.Styles.marginBottom8],
                children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
                  children: ["Increase my SIP annually", ' ', (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                    style: [_Theme.Styles.colorBlackTheme, _Theme.Styles.manropeBold],
                    children: [stepSIP, "%"]
                  })]
                })
              }), (0, _jsxRuntime.jsx)(_FormElement.Slider, {
                min: stepSIPSlider['min'],
                max: stepSIPSlider['max'],
                step: stepSIPSlider['step'],
                values: [stepSIP],
                type: 3,
                sliderLength: _Theme.CONSTANTS.Width296,
                onValuesChange: function onValuesChange(value) {
                  return _handleSlider(value, 3);
                }
              })]
            }), (0, _jsxRuntime.jsx)(_Card.InvestmentStyle, {
              selectedId: investmentStyleId,
              onChange: _handleInvestmentStyleChange
            }), (0, _jsxRuntime.jsx)(_Card.GoalFunds, {
              data: fundsList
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
      })]
    });
  }
