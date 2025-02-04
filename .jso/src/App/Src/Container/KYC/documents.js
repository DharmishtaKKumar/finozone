  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Documents;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaView = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _native = _$$_REQUIRE(_dependencyMap[6]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[7]));
  var _Theme = _$$_REQUIRE(_dependencyMap[8]);
  var _Button = _$$_REQUIRE(_dependencyMap[9]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[10]);
  var _Header = _$$_REQUIRE(_dependencyMap[11]);
  var _Card = _$$_REQUIRE(_dependencyMap[12]);
  var _Store = _$$_REQUIRE(_dependencyMap[13]);
  var _Service = _$$_REQUIRE(_dependencyMap[14]);
  var _Helper = _$$_REQUIRE(_dependencyMap[15]);
  var _Toast = _$$_REQUIRE(_dependencyMap[16]);
  var _Modal = _$$_REQUIRE(_dependencyMap[17]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[18]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function Documents() {
    var navigation = (0, _native.useNavigation)();
    var addressProofNumberRef = (0, _react.useRef)();
    var proofIssueDateRef = (0, _react.useRef)();
    var proofExpiryDateRef = (0, _react.useRef)();
    var _useState = (0, _react.useState)(null),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      isKycCompleted = _useState2[0],
      setIsKycCompleted = _useState2[1];
    var _useState3 = (0, _react.useState)(false),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      apiLoading = _useState4[0],
      setApiLoading = _useState4[1];
    var _useState5 = (0, _react.useState)(''),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      bankProof = _useState6[0],
      setBankProof = _useState6[1];
    var _useState7 = (0, _react.useState)(''),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      bankProofError = _useState8[0],
      setBankProofError = _useState8[1];
    var _useState9 = (0, _react.useState)(''),
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      panCard = _useState10[0],
      setPanCard = _useState10[1];
    var _useState11 = (0, _react.useState)(''),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      panCardError = _useState12[0],
      setPanCardError = _useState12[1];
    var _useState13 = (0, _react.useState)(''),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      iinProofError = _useState14[0],
      setIinProofError = _useState14[1];
    var _useState15 = (0, _react.useState)(false),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      kycModalVisible = _useState16[0],
      setKycModalVisible = _useState16[1];
    (0, _react.useEffect)(function () {
      var backHandler = _reactNative.BackHandler.addEventListener('hardwareBackPress', function () {
        if (!apiLoading) {
          navigation.popToTop();
          return true;
        }
        return false;
      });
      return function () {
        return backHandler.remove();
      };
    }, [apiLoading, navigation]);
    (0, _react.useEffect)(function () {
      var subscribe = navigation.addListener('focus', function () {
        _updateDetails();
      });
      return subscribe;
    }, [navigation]);
    var _updateDetails = function _updateDetails() {
      var data = _Store.Store.getState().Reducer.SIGNUP_PROGRESS;
      console.log('data |', data);
      if (data['status'] != 'NOMINEE_ADDED') {
        setBankProof(data.bank_proof_url);
        setPanCard(data.identity_proof_url);
      }
    };
    var _handleFileUploads = function _handleFileUploads(status, data, type) {
      if (status == true) {
        if (type == 1) {
          setBankProofError('');
          setBankProof(data);
        } else if (type == 2) {
          setPanCardError('');
          setPanCard(data);
        }
      }
    };
    var _handleSubmit = function _handleSubmit() {
      setKycModalVisible(false);
      navigation.popToTop();
    };
    var _validateFields = function _validateFields() {
      if (bankProof == null || bankProof.length == 0) {
        setBankProofError('Bank proof is required');
        return false;
      }
      if (panCard == null || panCard.length == 0) {
        setPanCardError('PAN card proof is required');
        return false;
      }
      return true;
    };
    var _handlePrimaryButton = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        var is_valid = _validateFields();
        if (is_valid == true) {
          var api = 'kyc/proof-upload';
          var isGet = false;
          var params = {
            bank_proof_url: bankProof,
            identity_proof_url: panCard
          };
          try {
            _reactNative.Keyboard.dismiss();
            setApiLoading(true);
            var response = yield (0, _Service.Service)(isGet, api, params);
            console.log("kyc/proof-upload response |", JSON.stringify(response), params);
            if (response.status_code == 200) {
              yield (0, _Helper._getSignupProgress)();
              setKycModalVisible(true);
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
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaView.default, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
      forceInset: _Theme.CONSTANTS.forceInset,
      children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.WHITE
      }), (0, _jsxRuntime.jsxs)(_reactNative.KeyboardAvoidingView, {
        behavior: _reactNative.Platform.OS === 'ios' ? 'padding' : null,
        enabled: true,
        style: [_Theme.Styles.flexGrowOne],
        children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.paddingHorizontal16],
          children: (0, _jsxRuntime.jsx)(_Header.CustomNavBar, {
            navigationEnabled: true,
            title: 'Account setup',
            rightIcon: null
          })
        }), (0, _jsxRuntime.jsxs)(_reactNative.ScrollView, {
          style: [_Theme.Styles.flexOne],
          nestedScrollEnabled: true,
          keyboardShouldPersistTaps: 'always',
          bounces: false,
          showsVerticalScrollIndicator: false,
          contentContainerStyle: [_Theme.Styles.paddingHorizontal16],
          overScrollMode: 'never',
          children: [(0, _jsxRuntime.jsx)(_Card.KYCStepsCard, {
            step: 5,
            isKycCompleted: false
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.marginBottom16],
            children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24],
              children: "Other documents"
            })
          }), (0, _jsxRuntime.jsx)(_FormElement.FileInput, {
            label: 'Upload bank proof',
            isMandatory: true,
            error: bankProofError,
            defaultValue: bankProof,
            type: 'doc',
            title: 'Upload document',
            isBackgroundColor: _Theme.COLORS.WHITE,
            onRemoveDoc: function onRemoveDoc() {
              return setBankProof('');
            },
            onPress: function onPress(status, data) {
              return _handleFileUploads(status, data, 1);
            }
          }), (0, _jsxRuntime.jsx)(_FormElement.FileInput, {
            label: 'Upload PAN proof',
            isMandatory: true,
            error: panCardError,
            defaultValue: panCard,
            type: 'doc',
            title: 'Upload document',
            isBackgroundColor: _Theme.COLORS.WHITE,
            onRemoveDoc: function onRemoveDoc() {
              return setPanCard('');
            },
            onPress: function onPress(status, data) {
              return _handleFileUploads(status, data, 2);
            }
          }), (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.marginBottom16]
          })]
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.padding16],
          children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
            label: 'Continue',
            loading: apiLoading,
            type: 2,
            onPress: _handlePrimaryButton
          })
        })]
      }), (0, _jsxRuntime.jsx)(_Toast.ToastView, {}), kycModalVisible == true && (0, _jsxRuntime.jsx)(_Modal.KYCStatusModal, {
        show: kycModalVisible,
        type: 1,
        onClose: _handleSubmit,
        onSubmit: _handleSubmit
      })]
    });
  }
