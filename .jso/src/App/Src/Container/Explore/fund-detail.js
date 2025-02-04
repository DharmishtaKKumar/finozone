  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = FundDetail;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaView = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _Accordion = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[6]));
  var _native = _$$_REQUIRE(_dependencyMap[7]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[8]));
  var _Theme = _$$_REQUIRE(_dependencyMap[9]);
  var _Charts = _$$_REQUIRE(_dependencyMap[10]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[11]);
  var _Button = _$$_REQUIRE(_dependencyMap[12]);
  var _Header = _$$_REQUIRE(_dependencyMap[13]);
  var _Chip = _$$_REQUIRE(_dependencyMap[14]);
  var _converter = _$$_REQUIRE(_dependencyMap[15]);
  var _Service = _$$_REQUIRE(_dependencyMap[16]);
  var _Helper = _$$_REQUIRE(_dependencyMap[17]);
  var _Store = _$$_REQUIRE(_dependencyMap[18]);
  var _Toast = _$$_REQUIRE(_dependencyMap[19]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[20]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  var COMPARISON_DATA = [{
    name: 'Savings a/c'
  }, {
    name: 'Fixed deposit'
  }, {
    name: 'This fund'
  }];
  function FundDetail(props) {
    var _fundData$min_investm, _fundData$min_investm2;
    var scrollRef = (0, _react.useRef)();
    var yPosition = (0, _react.useRef)(0);
    var initialRender = (0, _react.useRef)(true);
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(true),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      screenLoading = _useState2[0],
      setScreenLoading = _useState2[1];
    var _useState3 = (0, _react.useState)(false),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      apiLoader = _useState4[0],
      setApiLoader = _useState4[1];
    var _useState5 = (0, _react.useState)(false),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      sipLoader = _useState6[0],
      setSipLoader = _useState6[1];
    var _useState7 = (0, _react.useState)(true),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      chartLoading = _useState8[0],
      setChartLoading = _useState8[1];
    var _useState9 = (0, _react.useState)(props.route.params.mf_id),
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      mfId = _useState10[0],
      setMfId = _useState10[1];
    var _useState11 = (0, _react.useState)(props.route.params.can_invest),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      canInvest = _useState12[0],
      setCanInvest = _useState12[1];
    var _useState13 = (0, _react.useState)(true),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      scrollEnabled = _useState14[0],
      setScrollEnabled = _useState14[1];
    var _useState15 = (0, _react.useState)({}),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      fundData = _useState16[0],
      setFundData = _useState16[1];
    var _useState17 = (0, _react.useState)(1),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 2),
      selectedPortfolio = _useState18[0],
      setSelectedPortfolio = _useState18[1];
    var _useState19 = (0, _react.useState)({}),
      _useState20 = (0, _slicedToArray2.default)(_useState19, 2),
      portfolioData = _useState20[0],
      setPortfolioData = _useState20[1];
    var _useState21 = (0, _react.useState)([]),
      _useState22 = (0, _slicedToArray2.default)(_useState21, 2),
      holdingsData = _useState22[0],
      setHoldingsData = _useState22[1];
    var _useState23 = (0, _react.useState)([]),
      _useState24 = (0, _slicedToArray2.default)(_useState23, 2),
      sectorData = _useState24[0],
      setSectorData = _useState24[1];
    var _useState25 = (0, _react.useState)(false),
      _useState26 = (0, _slicedToArray2.default)(_useState25, 2),
      showMore = _useState26[0],
      setShowMore = _useState26[1];
    var _useState27 = (0, _react.useState)([]),
      _useState28 = (0, _slicedToArray2.default)(_useState27, 2),
      fundManagersList = _useState28[0],
      setFundManagersList = _useState28[1];
    var _useState29 = (0, _react.useState)([]),
      _useState30 = (0, _slicedToArray2.default)(_useState29, 2),
      activeSection = _useState30[0],
      setActiveSection = _useState30[1];
    var _useState31 = (0, _react.useState)([1]),
      _useState32 = (0, _slicedToArray2.default)(_useState31, 2),
      detailsData = _useState32[0],
      setDetailsData = _useState32[1];
    var _useState33 = (0, _react.useState)(0),
      _useState34 = (0, _slicedToArray2.default)(_useState33, 2),
      sip = _useState34[0],
      setSip = _useState34[1];
    var _useState35 = (0, _react.useState)({
        min: 0,
        max: 100000
      }),
      _useState36 = (0, _slicedToArray2.default)(_useState35, 2),
      sipSlider = _useState36[0],
      setSipSlider = _useState36[1];
    var _useState37 = (0, _react.useState)(0),
      _useState38 = (0, _slicedToArray2.default)(_useState37, 2),
      lumpsum = _useState38[0],
      setLumpsum = _useState38[1];
    var _useState39 = (0, _react.useState)({
        min: 0,
        max: 100000
      }),
      _useState40 = (0, _slicedToArray2.default)(_useState39, 2),
      lumpsumSlider = _useState40[0],
      setLumpsumSlider = _useState40[1];
    var _useState41 = (0, _react.useState)(''),
      _useState42 = (0, _slicedToArray2.default)(_useState41, 2),
      finalCorpus = _useState42[0],
      setFinalCorpus = _useState42[1];
    var _useState43 = (0, _react.useState)(''),
      _useState44 = (0, _slicedToArray2.default)(_useState43, 2),
      finalReturns = _useState44[0],
      setFinalReturns = _useState44[1];
    var _useState45 = (0, _react.useState)(''),
      _useState46 = (0, _slicedToArray2.default)(_useState45, 2),
      returnsPercentage = _useState46[0],
      setReturnsPercentage = _useState46[1];
    var _useState47 = (0, _react.useState)([]),
      _useState48 = (0, _slicedToArray2.default)(_useState47, 2),
      comparisonData = _useState48[0],
      setComparisonData = _useState48[1];
    var _useState49 = (0, _react.useState)([]),
      _useState50 = (0, _slicedToArray2.default)(_useState49, 2),
      returnsData = _useState50[0],
      setReturnsData = _useState50[1];
    var _useState51 = (0, _react.useState)([]),
      _useState52 = (0, _slicedToArray2.default)(_useState51, 2),
      chartFilterData = _useState52[0],
      setChartFilterData = _useState52[1];
    var _useState53 = (0, _react.useState)(null),
      _useState54 = (0, _slicedToArray2.default)(_useState53, 2),
      chartFilterId = _useState54[0],
      setChartFilterId = _useState54[1];
    var _useState55 = (0, _react.useState)([]),
      _useState56 = (0, _slicedToArray2.default)(_useState55, 2),
      chartData = _useState56[0],
      setChartData = _useState56[1];
    var _useState57 = (0, _react.useState)(null),
      _useState58 = (0, _slicedToArray2.default)(_useState57, 2),
      comparisonFilterId = _useState58[0],
      setComparisonFilterId = _useState58[1];
    var _useState59 = (0, _react.useState)(false),
      _useState60 = (0, _slicedToArray2.default)(_useState59, 2),
      investDisabled = _useState60[0],
      setInvestDisabled = _useState60[1];
    var _useState61 = (0, _react.useState)(false),
      _useState62 = (0, _slicedToArray2.default)(_useState61, 2),
      sipDisable = _useState62[0],
      setSipDisable = _useState62[1];
    (0, _react.useEffect)(function () {
      _getFundDetails();
    }, []);
    (0, _react.useEffect)(function () {
      if (initialRender.current == true) {
        return;
      }
      if (selectedPortfolio == 1) {
        var data = portfolioData.holdings;
        showMore == true ? setHoldingsData(data) : setHoldingsData(data.slice(0, 5));
      } else {
        var _data = portfolioData.sector;
        showMore == true ? setSectorData(_data) : setSectorData(_data.slice(0, 5));
      }
    }, [showMore, selectedPortfolio]);
    (0, _react.useEffect)(function () {
      setChartLoading(true);
      _getFundPerformance();
    }, [chartFilterId]);
    (0, _react.useEffect)(function () {
      if (returnsData.length > 0 && initialRender.current == false) {
        _calculateCorpusReturnsComparisons();
      }
    }, [sip, comparisonFilterId, returnsData, lumpsum, screenLoading]);
    var _calculateCorpusReturnsComparisons = function _calculateCorpusReturnsComparisons() {
      var tenure_index = returnsData.findIndex(function (item) {
        return item.filter_type == comparisonFilterId;
      });
      var months = Number(returnsData[tenure_index].period_number);
      var amount_invested = sip * months + lumpsum;
      setFinalCorpus(amount_invested);
      var yearly_rate = returnsData[tenure_index].fund;
      var total_returns = _getTotalReturns(sip, lumpsum, months, yearly_rate);
      setFinalReturns(total_returns);
      setReturnsPercentage(yearly_rate);
      var max_returns_percentage = 0;
      var fill_data = COMPARISON_DATA.map(function (item) {
        returns_percentage = _returnPercentage(item.name, tenure_index);
        var item_amount = _getTotalReturns(sip, lumpsum, months, returns_percentage);
        max_returns_percentage = Math.max(returns_percentage, max_returns_percentage);
        return Object.assign({}, item, {
          returns_percentage: returns_percentage,
          investment_amount: item_amount
        });
      });
      var final_fill_data = fill_data.map(function (item) {
        return Object.assign({}, item, {
          fill_percentage: item.returns_percentage / max_returns_percentage * 100,
          compare: max_returns_percentage == item.returns_percentage ? true : false
        });
      });
      setComparisonData(final_fill_data);
    };
    var _returnPercentage = function _returnPercentage(type, tenure_index) {
      var percentage;
      if (type == 'Savings a/c') {
        percentage = returnsData[tenure_index].savings;
      }
      if (type == 'Fixed deposit') {
        percentage = returnsData[tenure_index].fd;
      }
      if (type == 'This fund') {
        percentage = returnsData[tenure_index].fund;
      }
      return percentage;
    };
    var _getTotalReturns = function _getTotalReturns(sip, lumpsum, months, returns_percentage) {
      var monthly_rate = returns_percentage / 12 / 100;
      var yearly_rate = returns_percentage / 100;
      var sip_returns = 0;
      if (returns_percentage != 0) {
        sip_returns = sip * ((Math.pow(1 + monthly_rate, months) - 1) / monthly_rate) * (1 + monthly_rate);
      } else {
        sip_returns = sip * months;
      }
      var lumpsum_returns = 0;
      var years = months / 12;
      lumpsum_returns = Math.round(lumpsum * Math.pow(1 + yearly_rate, years));
      return sip_returns + lumpsum_returns;
    };
    var _handlePortfolio = function _handlePortfolio(type) {
      setSelectedPortfolio(type);
    };
    var _updateAccordian = function _updateAccordian(section) {
      setActiveSection(section);
    };
    var _handleScroll = function _handleScroll(event) {
      var y = event.nativeEvent.contentOffset.y;
      yPosition.current = y;
    };
    var _handleAccordianHeader = function _handleAccordianHeader(section, is_active) {
      if (is_active == true) {
        setActiveSection([]);
      } else {
        setActiveSection([section - 1]);
        var height = _reactNative.Dimensions.get('window').height;
        var scroll_height = height * 0.65;
        scrollRef.current.scrollTo({
          y: yPosition.current + scroll_height,
          animated: true
        });
      }
    };
    var _handleSipSlider = function _handleSipSlider(value) {
      setSip(value);
    };
    var _handleLumpsumSlider = function _handleLumpsumSlider(value) {
      setLumpsum(value);
    };
    var _handleSipInvest = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        setSipLoader(true);
        var user_status = yield (0, _Helper._getProfile)();
        if (user_status.status == false) {
          setSipLoader(false);
          navigation.navigate('signIn');
          return;
        }
        var kyc_status = yield (0, _Helper._checkKycStatus)();
        if (kyc_status == 3) {
          var data = {
            id: mfId,
            type: null,
            available_investments: {
              sip_invest: fundData.sip_available,
              lumpsum_invest: fundData.lumpsum_available
            }
          };
          navigation.navigate('direct-investment', {
            data: data,
            activeTab: 1
          });
        } else if (kyc_status == 2) {
          _reactNativeToastMessage.default.show({
            type: 'success',
            text1: 'Your KYC is under verification. We will update you on the status soon.'
          });
        } else if (kyc_status == 1) {
          navigation.navigate('personalDetail');
        }
        setSipLoader(false);
      });
      return function _handleSipInvest() {
        return _ref.apply(this, arguments);
      };
    }();
    var _handleLumpsumInvest = function () {
      var _ref2 = (0, _asyncToGenerator2.default)(function* () {
        setApiLoader(true);
        var user_status = yield (0, _Helper._getProfile)();
        if (user_status.status == false) {
          setApiLoader(false);
          navigation.navigate('signIn');
          return;
        }
        var kyc_status = yield (0, _Helper._checkKycStatus)();
        if (kyc_status == 3) {
          var data = {
            id: mfId,
            type: null,
            available_investments: {
              sip_invest: fundData.sip_available,
              lumpsum_invest: fundData.lumpsum_available
            }
          };
          navigation.navigate('direct-investment', {
            data: data,
            activeTab: 2
          });
        } else if (kyc_status == 2) {
          _reactNativeToastMessage.default.show({
            type: 'success',
            text1: 'Your KYC is under verification. We will update you on the status soon.'
          });
        } else if (kyc_status == 1) {
          navigation.navigate('personalDetail');
        }
        setApiLoader(false);
      });
      return function _handleLumpsumInvest() {
        return _ref2.apply(this, arguments);
      };
    }();
    var _handleChartFilter = function _handleChartFilter(id) {
      setChartFilterId(id);
    };
    var _handleInvestedFilter = function _handleInvestedFilter(id) {
      setComparisonFilterId(id);
    };
    var _getFundDetails = function () {
      var _ref3 = (0, _asyncToGenerator2.default)(function* () {
        var is_get = false;
        var api = 'scheme/detail';
        var params = {
          mf_id: mfId,
          is_in: null
        };
        try {
          setScreenLoading(true);
          var response = yield (0, _Service.Service)(is_get, api, params);
          if (response.status_code == 200) {
            var _data$portfolio, _data$portfolio2;
            var data = response.data;
            setFundData(data);
            setSip(data.min_investment.min_invest_sip);
            setLumpsum(data.min_investment.min_invest);
            setPortfolioData(data.portfolio);
            setHoldingsData((_data$portfolio = data.portfolio) == null ? undefined : _data$portfolio.holdings.slice(0, 5));
            setSectorData((_data$portfolio2 = data.portfolio) == null ? undefined : _data$portfolio2.sector.slice(0, 5));
            setFundManagersList(data.fund_manager);
            var trailing_returns = data.trailing_returns;
            var returns_data = trailing_returns.map(function (item, index) {
              return Object.assign({}, item, {
                filter_type: data.fund_perf_filters[index].filter_type
              });
            });
            setComparisonFilterId(returns_data[0].filter_type);
            setReturnsData(returns_data);
            var fund_perf_filters = data.fund_perf_filters.map(function (item, index) {
              return Object.assign({}, item, {
                returns_percentage: trailing_returns[index].fund
              });
            });
            setChartFilterData(fund_perf_filters);
            setChartFilterId(fund_perf_filters[fund_perf_filters.length - 1].filter_type);
            if (data.lumpsum_available == false) {
              setInvestDisabled(true);
            } else if (data.sip_available == false) {
              setSipDisable(true);
            }
          }
          initialRender.current = false;
          setScreenLoading(false);
        } catch (error) {
          setScreenLoading(false);
          console.log("scheme/detail error |", error);
        }
      });
      return function _getFundDetails() {
        return _ref3.apply(this, arguments);
      };
    }();
    var _getFundPerformance = function () {
      var _ref4 = (0, _asyncToGenerator2.default)(function* () {
        var is_get = false;
        var api = 'fund/performance';
        var params = {
          mf_id: mfId,
          filter_type: chartFilterId
        };
        try {
          setChartLoading(true);
          var response = yield (0, _Service.Service)(is_get, api, params);
          if (response.status_code == 200) {
            var x_axis_data = response.data.labels;
            var y_axis_data = response.data.datasets;
            var temp_entry = {};
            var temp_data = [];
            for (var index = 0; index < y_axis_data.length; index++) {
              temp_entry = {
                x: index,
                y: y_axis_data[index],
                price: y_axis_data[index],
                date: x_axis_data[index],
                nav: y_axis_data[index]
              };
              temp_data.push(temp_entry);
            }
            setChartData([].concat(temp_data));
          }
          setChartLoading(false);
        } catch (error) {
          setChartLoading(false);
          console.log("fund/performance error |", error);
        }
      });
      return function _getFundPerformance() {
        return _ref4.apply(this, arguments);
      };
    }();
    var FundDetailItem = function FundDetailItem(props) {
      return (0, _jsxRuntime.jsxs)(_reactNative.View, {
        children: [(0, _jsxRuntime.jsxs)(_reactNative.Text, {
          style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight22],
          children: [props.label, ":"]
        }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight22],
          children: props.data
        })]
      });
    };
    var FundPortfolio = function FundPortfolio(_ref5) {
      var data = _ref5.data;
      return (0, _jsxRuntime.jsxs)(_reactNative.View, {
        children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.row],
          children: [(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
            activeOpacity: _Theme.CONSTANTS.activeOpacity,
            style: [_Theme.Styles.marginRight16, selectedPortfolio == 1 && _Theme.Styles.borderBottomWidth2, _Theme.Styles.borderBottomColorPrimary],
            onPress: function onPress() {
              return _handlePortfolio(1);
            },
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, selectedPortfolio == 1 ? [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme] : [_Theme.Styles.manropeRegular, _Theme.Styles.colorSecondaryGrey]],
              children: "Holdings"
            })
          }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
            activeOpacity: _Theme.CONSTANTS.activeOpacity,
            style: [selectedPortfolio == 2 && _Theme.Styles.borderBottomWidth2, _Theme.Styles.borderBottomColorPrimary],
            onPress: function onPress() {
              return _handlePortfolio(2);
            },
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, selectedPortfolio == 2 ? [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme] : [_Theme.Styles.manropeRegular, _Theme.Styles.colorSecondaryGrey]],
              children: "Sector"
            })
          })]
        }), data.length != 0 && (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.marginTop16, _Theme.Styles.rowSpaceCenter],
          children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24],
            children: "Name"
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [, _Theme.Styles.paddingRight16],
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24],
              children: "% Assets"
            })
          })]
        })]
      });
    };
    var PortFolioItem = function PortFolioItem(portfolioProps) {
      return (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.paddingVertical8, _Theme.Styles.rowSpaceCenter],
        children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.fullWidth70],
          children: portfolioProps.data.name
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.paddingRight28],
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24],
            children: portfolioProps.data.allocation
          })
        })]
      });
    };
    var _renderHeader = function _renderHeader(section, _, is_active) {
      return (0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
        style: [_Theme.Styles.rowSpaceCenter, _Theme.Styles.backgroundColorWhite, _Theme.Styles.marginRight2, _Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingBottom16],
        activeOpacity: _Theme.CONSTANTS.activeOpacity,
        onPress: function onPress() {
          return _handleAccordianHeader(section, is_active);
        },
        children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight26],
          children: "Other details"
        }), (0, _jsxRuntime.jsx)(Icon, {
          name: "down",
          size: _Theme.CONSTANTS.Width19,
          style: is_active ? _Theme.Styles.transForm180 : null,
          color: _Theme.COLORS.THEME_BLACK
        })]
      });
    };
    var _renderContent = function _renderContent() {
      return (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.padding16, canInvest == true && _Theme.Styles.paddingBottom96],
        children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight26],
          children: "Returns Calculator"
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.marginTop16],
          children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
            style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorSecondary, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
            children: ["Select your Monthly SIP ", (0, _jsxRuntime.jsxs)(_reactNative.Text, {
              style: [_Theme.Styles.colorBlackTheme, _Theme.Styles.manropeSemiBold],
              children: ["\u20B9", (0, _converter._formatToRupees)(sip)]
            })]
          })
        }), (0, _jsxRuntime.jsx)(_FormElement.Slider, {
          min: sipSlider['min'],
          max: sipSlider['max'],
          values: [sip],
          step: 100,
          type: 1,
          sliderLength: _Theme.CONSTANTS.Width328,
          onValuesChange: function onValuesChange(value) {
            return _handleSipSlider(value);
          }
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.marginTop16],
          children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
            style: [_Theme.Styles.manropeMedium, _Theme.Styles.colorSecondary, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
            children: ["Select Lumpsum ", (0, _jsxRuntime.jsxs)(_reactNative.Text, {
              style: [_Theme.Styles.colorBlackTheme, _Theme.Styles.manropeSemiBold],
              children: ["\u20B9", (0, _converter._formatToRupees)(lumpsum)]
            })]
          })
        }), (0, _jsxRuntime.jsx)(_FormElement.Slider, {
          min: lumpsumSlider['min'],
          max: lumpsumSlider['max'],
          values: [lumpsum],
          step: 500,
          type: 1,
          sliderLength: _Theme.CONSTANTS.Width328,
          onValuesChange: function onValuesChange(value) {
            return _handleLumpsumSlider(value);
          }
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.rowCenter],
          children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.marginRight16],
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
              children: "Invested for"
            })
          }), (0, _jsxRuntime.jsx)(_reactNative.ScrollView, {
            horizontal: true,
            showsHorizontalScrollIndicator: true,
            bounces: false,
            overScrollMode: 'never',
            children: returnsData.map(function (item, index) {
              return (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                activeOpacity: _Theme.CONSTANTS.activeOpacity,
                style: [_Theme.Styles.paddingHorizontal12, _Theme.Styles.paddingVertical8, _Theme.Styles.marginRight10, _Theme.Styles.borderRadius8, comparisonFilterId == item.filter_type ? [_Theme.Styles.backgroundColorGreen] : [_Theme.Styles.borderColorSoftPeachGrey, _Theme.Styles.borderWidth1]],
                hitSlop: _Theme.Styles.hitSlop5,
                onPress: function onPress() {
                  return _handleInvestedFilter(item.filter_type);
                },
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.fontSize12, _Theme.Styles.lineHeight17, comparisonFilterId == item.filter_type ? [_Theme.Styles.colorWhite, _Theme.Styles.manropeBold] : [_Theme.Styles.colorBlackTheme, _Theme.Styles.manropeRegular]],
                  children: item.period
                })
              }, index);
            })
          })]
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.marginTop32],
          children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
            style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight20],
            children: ["Final corpus:", ' ', (0, _jsxRuntime.jsxs)(_reactNative.Text, {
              style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize18],
              children: ["\u20B9", (0, _converter._formatToRupees)(finalCorpus)]
            })]
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.marginTop16],
          children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
            style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight20],
            children: ["Total returns:", ' ', (0, _jsxRuntime.jsxs)(_reactNative.Text, {
              style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize18],
              children: ["\u20B9", (0, _converter._formatToRupees)(finalReturns - finalCorpus), ' ']
            }), (0, _jsxRuntime.jsxs)(_reactNative.Text, {
              style: [_Theme.Styles.manropeRegular, returnsPercentage >= 0 ? _Theme.Styles.colorSuccessGreen : _Theme.Styles.colorRed],
              children: ["(", returnsPercentage, "%)"]
            })]
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.marginTop24],
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight18],
            numberOfLines: 2,
            children: "*Note: The corpus and return calculation is based on fund actual returns for the selected years."
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.marginTop16, _Theme.Styles.marginBottom8],
          children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight20],
            numberOfLines: 2,
            children: "Investment Comparison"
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.backgroundColorGreyWhite, _Theme.Styles.paddingVertical16, _Theme.Styles.paddingHorizontal28, _Theme.Styles.borderRadius16, _Theme.Styles.rowSpaceCenter],
          children: comparisonData.map(function (item, index) {
            return (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.justifyCenter, _Theme.Styles.alignContentCenter],
              children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius2, _Theme.Styles.padding4, _Theme.Styles.cardShadow],
                children: [(0, _jsxRuntime.jsxs)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize10, _Theme.Styles.lineHeight15, _Theme.Styles.textAlignCenter],
                  children: ["\u20B9", (0, _converter._formatToRupees)(item.investment_amount)]
                }), (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeMedium, _Theme.Styles.fontSize10, _Theme.Styles.lineHeight15, _Theme.Styles.textAlignCenter, item.returns_percentage >= 0 ? _Theme.Styles.colorSuccessGreen : _Theme.Styles.colorRed],
                  children: ["(", item.returns_percentage, "%)"]
                })]
              }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.Width32, _Theme.Styles.borderRadius4, _Theme.Styles.backgroundColorSoftPeachGrey, _Theme.Styles.marginTop6, _Theme.Styles.alignSelfCenter, _Theme.Styles.columnReverse, {
                  height: _Theme.CONSTANTS.Width104
                }],
                children: (0, _jsxRuntime.jsx)(_reactNative.View, {
                  style: [_Theme.Styles.borderRadius4, item.compare == true ? _Theme.Styles.backgroundColorGreen : _Theme.Styles.backgroundColorDarkishGrey, {
                    height: _Theme.CONSTANTS.Width104 * item.fill_percentage / 100
                  }]
                })
              }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.marginTop8],
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight17, _Theme.Styles.textAlignCenter, item.compare == true ? _Theme.Styles.colorBlackTheme : _Theme.Styles.colorGunSmokeGrey],
                  numberOfLines: 2,
                  children: item.name
                })
              })]
            }, index);
          })
        })]
      });
    };
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaView.default, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
      forceInset: _Theme.CONSTANTS.forceInset,
      children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.WHITE
      }), screenLoading == true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.flexOne, _Theme.Styles.center],
        children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
          size: 'small',
          color: _Theme.COLORS.PRIMARY_COLOR
        })
      }) : (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.flexOne],
        children: [(0, _jsxRuntime.jsxs)(_reactNative.ScrollView, {
          style: [_Theme.Styles.flexOne],
          showsVerticalScrollIndicator: false,
          scrollEnabled: scrollEnabled,
          bounces: false,
          ref: scrollRef,
          scrollToOverflowEnabled: true,
          onScroll: _handleScroll,
          contentContainerStyle: [activeSection.length == 0 && canInvest == true && _Theme.Styles.paddingBlottom80],
          overScrollMode: 'never',
          children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.backgroundColorWhite],
            children: [(0, _jsxRuntime.jsx)(_Header.CustomNavBar, {
              navigationEnabled: true,
              title: null,
              rightIcon: null
            }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.marginBottom20, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorBrightGrey, _Theme.Styles.borderRadius16, _Theme.Styles.paddingVertical12],
              children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.Width56, _Theme.Styles.height56, _Theme.Styles.center, _Theme.Styles.borderRadius8, _Theme.Styles.paddingVertical10, _Theme.Styles.paddingHorizontal8],
                children: (0, _jsxRuntime.jsx)(_reactNative.Image, {
                  source: {
                    uri: fundData.image
                  },
                  style: [_Theme.Styles.heightWidth36],
                  resizeMode: "contain"
                })
              }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.marginLeft8],
                children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                  style: [_Theme.Styles.row],
                  children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                    style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight20, _Theme.Styles.fullWidth90, _Theme.Styles.flexWrap],
                    children: fundData.scheme_name
                  })
                }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
                  style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter, _Theme.Styles.marginTop4, _Theme.Styles.flexWrap],
                  children: [fundData.asset_category != null && (0, _jsxRuntime.jsx)(_reactNative.View, {
                    style: [_Theme.Styles.marginRight8],
                    children: (0, _jsxRuntime.jsx)(_Chip.Chip, {
                      name: fundData.asset_category,
                      type: 2,
                      disabled: true
                    })
                  }), fundData.option_name != null && (0, _jsxRuntime.jsx)(_Chip.Chip, {
                    name: fundData.option_name,
                    type: 2,
                    disabled: true
                  })]
                })]
              })]
            }), chartFilterData != undefined && (0, _jsxRuntime.jsx)(_Charts.AreaChart, {
              filterId: chartFilterId,
              filterData: chartFilterData,
              loading: chartLoading || screenLoading,
              data: chartData,
              handleFilter: _handleChartFilter
            }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.marginTop24],
              children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter, _Theme.Styles.marginBottom16],
                children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                  style: [_Theme.Styles.flexTwo],
                  children: (0, _jsxRuntime.jsx)(FundDetailItem, {
                    label: "NAV (" + fundData.nav_date + ")",
                    data: "\u20B9" + fundData.nav
                  })
                }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                  style: [_Theme.Styles.flexTwo],
                  children: (0, _jsxRuntime.jsx)(FundDetailItem, {
                    label: "Fund Size",
                    data: "\u20B9" + fundData.fund_size + " Cr"
                  })
                })]
              }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter, _Theme.Styles.marginBottom16],
                children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                  style: [_Theme.Styles.flexTwo],
                  children: (0, _jsxRuntime.jsx)(FundDetailItem, {
                    label: "Min. SIP Invest",
                    data: "\u20B9" + (0, _converter._formatToRupees)((_fundData$min_investm = fundData.min_investment) == null ? undefined : _fundData$min_investm.min_invest_sip)
                  })
                }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                  style: [_Theme.Styles.flexTwo],
                  children: (0, _jsxRuntime.jsx)(FundDetailItem, {
                    label: "Min. lumpsum Invest",
                    data: "\u20B9" + (0, _converter._formatToRupees)((_fundData$min_investm2 = fundData.min_investment) == null ? undefined : _fundData$min_investm2.min_invest)
                  })
                })]
              }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter, _Theme.Styles.marginBottom16],
                children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                  style: [_Theme.Styles.flexTwo],
                  children: (0, _jsxRuntime.jsx)(FundDetailItem, {
                    label: "Risk",
                    data: fundData.risk_profile
                  })
                }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                  style: [_Theme.Styles.flexTwo],
                  children: (0, _jsxRuntime.jsx)(FundDetailItem, {
                    label: "Expense ratio",
                    data: fundData.direct_expense + "%"
                  })
                })]
              })]
            }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.marginTop8],
              children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.marginBottom8],
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight26, _Theme.Styles.colorBlackTheme],
                  children: "Fund Portfolio"
                })
              }), (0, _jsxRuntime.jsx)(FundPortfolio, {
                data: selectedPortfolio == 1 ? holdingsData : sectorData
              }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                children: selectedPortfolio == 1 ? (0, _jsxRuntime.jsx)(_reactNative.FlatList, {
                  data: holdingsData,
                  keyExtractor: function keyExtractor(item, i) {
                    return "key-" + i;
                  },
                  showsVerticalScrollIndicator: false,
                  ItemSeparatorComponent: (0, _jsxRuntime.jsx)(_reactNative.View, {
                    style: [_Theme.Styles.borderBottomColorSoftPeachGrey, _Theme.Styles.borderBottomWidth1]
                  }),
                  renderItem: function renderItem(_ref6) {
                    var item = _ref6.item,
                      index = _ref6.index;
                    return (0, _jsxRuntime.jsx)(PortFolioItem, {
                      data: item
                    });
                  },
                  ListEmptyComponent: function ListEmptyComponent() {
                    return (0, _jsxRuntime.jsx)(_reactNative.Text, {
                      style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24],
                      children: "No data found"
                    });
                  },
                  ListFooterComponent: function ListFooterComponent() {
                    var _portfolioData$holdin;
                    return (0, _jsxRuntime.jsx)(_reactNative.View, {
                      children: (portfolioData == null ? undefined : (_portfolioData$holdin = portfolioData.holdings) == null ? undefined : _portfolioData$holdin.length) > 5 && (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                        activeOpacity: _Theme.CONSTANTS.activeOpacity,
                        onPress: function onPress() {
                          return setShowMore(!showMore);
                        },
                        style: [_Theme.Styles.center],
                        children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                          style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24],
                          children: ["View ", showMore ? 'less' : 'more']
                        })
                      })
                    });
                  }
                }) : (0, _jsxRuntime.jsx)(_reactNative.FlatList, {
                  data: sectorData,
                  keyExtractor: function keyExtractor(item, i) {
                    return "key-" + i;
                  },
                  showsVerticalScrollIndicator: false,
                  ItemSeparatorComponent: (0, _jsxRuntime.jsx)(_reactNative.View, {
                    style: [_Theme.Styles.borderBottomColorSoftPeachGrey, _Theme.Styles.borderBottomWidth1]
                  }),
                  renderItem: function renderItem(_ref7) {
                    var item = _ref7.item,
                      index = _ref7.index;
                    return (0, _jsxRuntime.jsx)(PortFolioItem, {
                      data: item
                    });
                  },
                  ListEmptyComponent: function ListEmptyComponent() {
                    return (0, _jsxRuntime.jsx)(_reactNative.Text, {
                      style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24],
                      children: "No data found"
                    });
                  },
                  ListFooterComponent: function ListFooterComponent() {
                    return (0, _jsxRuntime.jsx)(_reactNative.View, {
                      children: portfolioData.sector.length > 5 && (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                        activeOpacity: _Theme.CONSTANTS.activeOpacity,
                        onPress: function onPress() {
                          return setShowMore(!showMore);
                        },
                        style: [_Theme.Styles.center],
                        children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
                          style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24],
                          children: ["View ", showMore ? 'less' : 'more']
                        })
                      })
                    });
                  }
                })
              })]
            }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.marginTop16],
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight26],
                children: "Fund Managers"
              }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.row, _Theme.Styles.flexWrap, _Theme.Styles.marginTop8],
                children: fundManagersList.map(function (item, index) {
                  return (0, _jsxRuntime.jsx)(_reactNative.View, {
                    style: [_Theme.Styles.marginRight8, _Theme.Styles.marginBottom8],
                    children: (0, _jsxRuntime.jsx)(_Chip.Chip, {
                      name: item,
                      type: 2,
                      disabled: true
                    })
                  }, index);
                })
              })]
            })]
          }), (0, _jsxRuntime.jsx)(_react.Fragment, {
            children: (0, _jsxRuntime.jsx)(_Accordion.default, {
              activeSections: activeSection,
              sections: detailsData,
              touchableComponent: _reactNative.View,
              renderHeader: _renderHeader,
              renderContent: _renderContent,
              onChange: _updateAccordian
            })
          })]
        }), canInvest == true && (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.positikon, _Theme.Styles.backgroundColorWhite, _Theme.Styles.row, _Theme.Styles.width, _Theme.Styles.paddingHorizontal16, _Theme.Styles.marginVertical16],
          children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.flexTwo, _Theme.Styles.marginRight8],
            children: (0, _jsxRuntime.jsx)(_Button.LineButton, {
              label: 'Start SIP',
              disabled: sipDisable,
              loading: sipLoader,
              color: _Theme.COLORS.PRIMARY_COLOR,
              onPress: function onPress() {
                return _handleSipInvest();
              }
            })
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.flexTwo, _Theme.Styles.marginRight8],
            children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
              label: "LUMPSUM",
              loading: apiLoader,
              disabled: investDisabled,
              type: 2,
              onPress: function onPress() {
                return _handleLumpsumInvest();
              }
            })
          })]
        })]
      }), (0, _jsxRuntime.jsx)(_Toast.ToastView, {})]
    });
  }
