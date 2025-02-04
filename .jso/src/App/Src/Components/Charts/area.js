  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[3]);
  var _reactNativeResponsiveLinechart = _$$_REQUIRE(_dependencyMap[4]);
  var _Theme = _$$_REQUIRE(_dependencyMap[5]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[6]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  var _default = exports.default = (0, _react.memo)(AreaChart);
  function AreaChart(props) {
    var _props$filterData$, _props$filterData$2;
    var lineRef = (0, _react.useRef)();
    var _useState = (0, _react.useState)(props.filterData),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      filterData = _useState2[0],
      setFilterData = _useState2[1];
    var _useState3 = (0, _react.useState)((_props$filterData$ = props.filterData[0]) == null ? undefined : _props$filterData$.period),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      tenureCode = _useState4[0],
      setTenureCode = _useState4[1];
    var _useState5 = (0, _react.useState)(props.data),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      chartData = _useState6[0],
      setChartData = _useState6[1];
    var _useState7 = (0, _react.useState)((_props$filterData$2 = props.filterData[0]) == null ? undefined : _props$filterData$2.returns_percentage),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      returnsPercentage = _useState8[0],
      setReturnsPercentage = _useState8[1];
    var _useState9 = (0, _react.useState)(null),
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      xMax = _useState10[0],
      setXMax = _useState10[1];
    var _useState11 = (0, _react.useState)(null),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      yMax = _useState12[0],
      setYMax = _useState12[1];
    var _useState13 = (0, _react.useState)(0),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      permissableX = _useState14[0],
      setPermissableX = _useState14[1];
    (0, _react.useEffect)(function () {
      setChartData(props.data);
      if (props.data.length != 0) {
        var x = props.data.reduce(function (prev, cur) {
          return prev.x > cur.x ? prev : cur;
        });
        var y = props.data.reduce(function (prev, cur) {
          return prev.y > cur.y ? prev : cur;
        });
        setXMax(x.x);
        setYMax(y.y + 5);
      }
    }, [props.data]);
    (0, _react.useEffect)(function () {
      var filter_index = props.filterData.findIndex(function (item) {
        return item.filter_type == props.filterId;
      });
      if (filter_index != -1) {
        setTenureCode(props.filterData[filter_index].period);
        setReturnsPercentage(props.filterData[filter_index].returns_percentage);
      }
    }, [props.filterId]);
    var _getTenureText = function _getTenureText(id) {
      var tenure_text;
      if (id == '1M') {
        tenure_text = '1 month';
      }
      if (id == '3M') {
        tenure_text = '3 months';
      }
      if (id == '6M') {
        tenure_text = '6 months';
      }
      if (id == '1Y') {
        tenure_text = '1 year';
      }
      if (id == '3Y') {
        tenure_text = '3 years';
      }
      if (id == '5Y') {
        tenure_text = '5 years';
      }
      if (id == 'All') {
        tenure_text = 'life time';
      }
      return tenure_text;
    };
    var _handleTenure = function _handleTenure(item) {
      var _lineRef$current;
      props.handleFilter(item.filter_type);
      (_lineRef$current = lineRef.current) == null ? undefined : _lineRef$current.setTooltipIndex(0);
    };
    var CustomToolTip = function CustomToolTip(tooltipProps) {
      var _tooltipProps$value, _tooltipProps$value2;
      var leftSpace = _Theme.CONSTANTS.Width32;
      var leftRigthSpace = 64 + leftSpace;
      var fullWidth = 360;
      if (tooltipProps.position.x < leftSpace) {
        var moveToRight = leftSpace - tooltipProps.position.x;
        setPermissableX(moveToRight);
      } else if (tooltipProps.position.x + leftRigthSpace > fullWidth - _Theme.CONSTANTS.Width32) {
        var x = tooltipProps.position.x + leftRigthSpace + _Theme.CONSTANTS.Width32;
        var moveToLeft = 360 - x;
        setPermissableX(moveToLeft);
      } else {
        setPermissableX(0);
      }
      return (0, _jsxRuntime.jsxs)(_react.Fragment, {
        children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.backgroundColorRaisinBlack, _Theme.Styles.padding4, _Theme.Styles.borderRadius4, _Theme.Styles.position, {
            top: tooltipProps.position.y - 35,
            left: tooltipProps.position.x - 48 + permissableX
          }],
          children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
            style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorWhite, _Theme.Styles.fontSize11],
            children: ["NAV \u20B9", (_tooltipProps$value = tooltipProps.value) == null ? undefined : _tooltipProps$value.price, " (", (_tooltipProps$value2 = tooltipProps.value) == null ? undefined : _tooltipProps$value2.date, ")"]
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [{
            width: 6,
            height: 6,
            top: tooltipProps.position.y - 16,
            left: tooltipProps.position.x - 4
          }],
          children: (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.width0, _Theme.Styles.height0, {
              backgroundColor: 'transparent'
            }, _Theme.Styles.solidBorder, _Theme.Styles.borderTriangleWidth, _Theme.Styles.borderTriangleColorTransparent, _Theme.Styles.borderBottomColorRaisinBlack, {
              transform: [{
                rotate: '180deg'
              }]
            }]
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.Image, {
          source: _$$_REQUIRE(_dependencyMap[7]),
          style: [_Theme.Styles.heightWidth12, _Theme.Styles.position, {
            top: tooltipProps.position.y - 6,
            left: tooltipProps.position.x - 6
          }]
        })]
      });
    };
    return (0, _jsxRuntime.jsxs)(_reactNative.View, {
      style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius16, _Theme.Styles.padding16, _Theme.Styles.borderWidth1, _Theme.Styles.boxShadow, _Theme.Styles.borderColorGreyishWhite],
      children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.row, _Theme.Styles.marginBottom8],
        children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
          style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorGunSmokeGrey, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
          children: ["Total returns in ", _getTenureText(tenureCode)]
        })
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.row, _Theme.Styles.marginBottom20],
        children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
          style: [_Theme.Styles.manropeMedium, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize18, _Theme.Styles.lineHeight30],
          children: ["Returns  ", (0, _jsxRuntime.jsxs)(_reactNative.Text, {
            style: [_Theme.Styles.manropeBold, returnsPercentage >= 0 ? _Theme.Styles.colorSuccessGreen : _Theme.Styles.colorRed],
            children: [returnsPercentage, "%"]
          })]
        })
      }), (0, _jsxRuntime.jsx)(_reactNative.FlatList, {
        data: filterData,
        bounces: false,
        overScrollMode: 'never',
        horizontal: true,
        keyExtractor: function keyExtractor(item, i) {
          return "key-" + i;
        },
        showsHorizontalScrollIndicator: false,
        contentContainerStyle: [_Theme.Styles.paddingLeft6, _Theme.Styles.marginBottom30],
        renderItem: function renderItem(_ref) {
          var item = _ref.item,
            index = _ref.index;
          return (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
            style: [_Theme.Styles.row, _Theme.Styles.paddingVertical5, _Theme.Styles.paddingHorizontal8, _Theme.Styles.marginRight12, tenureCode == item.period && _Theme.Styles.borderWidth1, _Theme.Styles.borderRadius8, _Theme.Styles.borderColorLiteRed],
            activeOpacity: _Theme.CONSTANTS.activeOpacity,
            disabled: props.loading,
            hitSlop: _Theme.Styles.hitSlop5,
            onPress: function onPress() {
              return _handleTenure(item);
            },
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.fontSize12, _Theme.Styles.lineHeight17, props.filterId == item.filter_type ? [_Theme.Styles.manropeBold, _Theme.Styles.colorPrimary] : [_Theme.Styles.manropeRegular, _Theme.Styles.colorBlackTheme]],
              children: item.period
            })
          });
        }
      }), props.loading == true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.flexOne, _Theme.Styles.height126, _Theme.Styles.center],
        children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
          color: _Theme.COLORS.PRIMARY_COLOR,
          size: 'small'
        })
      }) : (0, _jsxRuntime.jsxs)(_reactNativeResponsiveLinechart.Chart, {
        style: [_Theme.Styles.fullWidth, _Theme.Styles.height126],
        data: chartData,
        xDomain: {
          min: 0,
          max: xMax
        },
        yDomain: {
          min: 0,
          max: yMax
        },
        disableGestures: false,
        children: [(0, _jsxRuntime.jsx)(_reactNativeResponsiveLinechart.VerticalAxis, {
          tickCount: 4,
          theme: {
            axis: {
              stroke: {
                color: _Theme.COLORS.LIGHTISH_GREY,
                width: 1
              }
            },
            labels: {
              visible: false
            },
            ticks: {
              visible: false
            },
            grid: {
              stroke: {
                color: _Theme.COLORS.LIGHTISH_GREY,
                width: 1,
                dashArray: [5]
              }
            }
          }
        }), (0, _jsxRuntime.jsx)(_reactNativeResponsiveLinechart.HorizontalAxis, {
          theme: {
            axis: {
              stroke: {
                color: _Theme.COLORS.LIGHTISH_GREY,
                width: 2
              }
            }
          }
        }), (0, _jsxRuntime.jsx)(_reactNativeResponsiveLinechart.Area, {
          smoothing: 'cubic-spline',
          theme: {
            gradient: {
              from: {
                color: _Theme.COLORS.DARK_GREEN,
                opacity: 0.5
              },
              to: {
                color: _Theme.COLORS.DARK_GREEN,
                opacity: 0
              }
            }
          }
        }), (0, _jsxRuntime.jsx)(_reactNativeResponsiveLinechart.Line, {
          smoothing: 'cubic-spline',
          ref: lineRef,
          theme: {
            stroke: {
              color: _Theme.COLORS.GREEN,
              width: 1
            }
          },
          initialTooltipIndex: 0,
          tooltipComponent: (0, _jsxRuntime.jsx)(CustomToolTip, {})
        })]
      })]
    });
  }
  ;
