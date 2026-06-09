  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = CancelSip;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[5]);
  var _native = _$$_REQUIRE(_dependencyMap[6]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[7]));
  var _Theme = _$$_REQUIRE(_dependencyMap[8]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[9]);
  var _Button = _$$_REQUIRE(_dependencyMap[10]);
  var _Modal = _$$_REQUIRE(_dependencyMap[11]);
  var _Service = _$$_REQUIRE(_dependencyMap[12]);
  var _Helper = _$$_REQUIRE(_dependencyMap[13]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[14]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  function CancelSip(props) {
    var scrollRef = (0, _react.useRef)();
    var navigation = (0, _native.useNavigation)();
    var _useState = (0, _react.useState)(false),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      apiLoading = _useState2[0],
      setApiLoading = _useState2[1];
    var _useState3 = (0, _react.useState)(props.route.params.data),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      data = _useState4[0],
      setData = _useState4[1];
    var _useState5 = (0, _react.useState)(false),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      modalVisible = _useState6[0],
      setModalVisible = _useState6[1];
    var _useState7 = (0, _react.useState)([]),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      reasonData = _useState8[0],
      setReasonData = _useState8[1];
    var _useState9 = (0, _react.useState)(null),
      _useState0 = (0, _slicedToArray2.default)(_useState9, 2),
      reasonId = _useState0[0],
      setReasonId = _useState0[1];
    var _useState1 = (0, _react.useState)(''),
      _useState10 = (0, _slicedToArray2.default)(_useState1, 2),
      reasonIdError = _useState10[0],
      setReasonError = _useState10[1];
    (0, _react.useEffect)(function () {
      setData(props.route.params.data);
      _sipCancelReason();
    }, [reasonData, props.route.params.data]);
    function FocusAwareStatusBar(props) {
      var isFocused = (0, _native.useIsFocused)();
      return isFocused ? (0, _jsxRuntime.jsx)(_reactNative.StatusBar, Object.assign({}, props)) : null;
    }
    var _goBack = function _goBack() {
      navigation.goBack();
    };
    var _closeModal = function _closeModal() {
      setModalVisible(false);
      setApiLoading(false);
    };
    var _validateFields = function _validateFields() {
      if (reasonId == null) {
        _reactNative.Keyboard.isVisible() && _reactNative.Keyboard.dismiss();
        setReasonError('Please select the reason to cancel the SIP');
        _reactNative.Keyboard.dismiss();
        return false;
      }
      return true;
    };
    var _handleDropdowns = function _handleDropdowns(id, status, type) {
      if (status == true) {
        if (type == 1) {
          setReasonId(id);
          setReasonError('');
        }
      }
    };
    var _handleCancelSIP = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        setModalVisible(false);
        _cancelSip();
      });
      return function _handleCancelSIP() {
        return _ref.apply(this, arguments);
      };
    }();
    var _cancelled = function _cancelled() {
      var valid = _validateFields();
      if (valid == true) {
        setApiLoading(true);
        setModalVisible(true);
      }
    };
    function _sipCancelReason() {
      return _sipCancelReason2.apply(this, arguments);
    }
    function _sipCancelReason2() {
      _sipCancelReason2 = (0, _asyncToGenerator2.default)(function* () {
        var get = true;
        var api = 'sip/cancel-reason';
        var params = null;
        try {
          var response = yield (0, _Service.Service)(get, api, params);
          if (response.status_code == 200) {
            setReasonData(response.data);
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
          }
        } catch (error) {}
      });
      return _sipCancelReason2.apply(this, arguments);
    }
    function _cancelSip() {
      return _cancelSip2.apply(this, arguments);
    }
    function _cancelSip2() {
      _cancelSip2 = (0, _asyncToGenerator2.default)(function* () {
        setApiLoading(true);
        var get = false;
        var api = 'sip/cancel';
        var params = {
          sip_id: data.id,
          cancelled_reason_id: reasonId
        };
        try {
          var response = yield (0, _Service.Service)(get, api, params);
          if (response.status_code == 200) {
            _reactNativeToastMessage.default.show({
              type: 'success',
              text1: 'SIP cancelled successfully'
            });
            navigation.goBack();
            setApiLoading(false);
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
            navigation.goBack();
            setApiLoading(false);
          }
        } catch (err) {
          setApiLoading(false);
        }
      });
      return _cancelSip2.apply(this, arguments);
    }
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaContext.SafeAreaView, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.justifyFlexEnd],
      edges: _Theme.CONSTANTS.edges,
      children: [(0, _jsxRuntime.jsx)(FocusAwareStatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.MOlDAL
      }), (0, _jsxRuntime.jsx)(_reactNative.KeyboardAvoidingView, {
        behavior: _reactNative.Platform.OS === 'ios' ? 'padding' : 'height',
        keyboardVerticalOffset: _reactNative.Platform.OS === 'ios' ? 20 : 20,
        enabled: true,
        style: [_Theme.Styles.flexOne, _Theme.Styles.justifyFlexEnd, _Theme.Styles.backgroundTransparent],
        children: (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.backgroundColorWhite, _Theme.Styles.borderTopLeftRadius16, _Theme.Styles.borderTopRightRadius16],
          children: (0, _jsxRuntime.jsx)(_reactNative.ScrollView, {
            bounces: false,
            overScrollMode: 'never',
            keyboardShouldPersistTaps: 'always',
            contentContainerStyle: [_Theme.Styles.flexGrowOne, _Theme.Styles.justifyFlexEnd],
            ref: scrollRef,
            showsVerticalScrollIndicator: false,
            children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.padding16, _Theme.Styles.borderTopLeftRadius16, _Theme.Styles.borderTopRightRadius16],
              children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.row, _Theme.Styles.spaceBetween, _Theme.Styles.paddingBottom16],
                children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.fontSize18, _Theme.Styles.lineHeight32, _Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme],
                  children: "Cancel SIP"
                }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
                  activeOpacity: _Theme.CONSTANTS.activeOpacity,
                  hitSlop: _Theme.Styles.hitSlop5,
                  style: [_Theme.Styles.heightWidth22, _Theme.Styles.borderRadius30, _Theme.Styles.backgroundColorGreyGradient, _Theme.Styles.center],
                  onPress: function onPress() {
                    return _goBack();
                  },
                  children: (0, _jsxRuntime.jsx)(Icon, {
                    name: 'close',
                    size: _Theme.CONSTANTS.Width24,
                    color: _Theme.COLORS.THEME_BLACK
                  })
                })]
              }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                children: (0, _jsxRuntime.jsx)(_FormElement.DropdownList, {
                  name: 'Why do you want to cancel this SIP',
                  label: 'Select Reason for cancelling SIP',
                  error: reasonIdError,
                  isMandatory: true,
                  data: reasonData,
                  selectedId: reasonId,
                  onSelect: function onSelect(id, status) {
                    return _handleDropdowns(id, status, 1);
                  }
                })
              }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: [_Theme.Styles.row, _Theme.Styles.paddingTop24],
                children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                  style: [_Theme.Styles.flexOne, _Theme.Styles.paddingRight8],
                  children: (0, _jsxRuntime.jsx)(_Button.LineButton, {
                    label: 'Cancel',
                    onPress: _goBack
                  })
                }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                  style: [_Theme.Styles.flexOne],
                  children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
                    label: 'Continue',
                    loading: apiLoading,
                    onPress: _cancelled
                  })
                })]
              })]
            })
          })
        })
      }), modalVisible == true && (0, _jsxRuntime.jsx)(_Modal.SIPCancelModal, {
        show: modalVisible,
        name: data.name,
        onClose: _closeModal,
        onCancel: _handleCancelSIP
      })]
    });
  }
