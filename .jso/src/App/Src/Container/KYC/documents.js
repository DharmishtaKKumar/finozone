  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Documents;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[5]);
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
  var _Modal = _$$_REQUIRE(_dependencyMap[16]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[17]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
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
      _useState0 = (0, _slicedToArray2.default)(_useState9, 2),
      panCard = _useState0[0],
      setPanCard = _useState0[1];
    var _useState1 = (0, _react.useState)(''),
      _useState10 = (0, _slicedToArray2.default)(_useState1, 2),
      panCardError = _useState10[0],
      setPanCardError = _useState10[1];
    var _useState11 = (0, _react.useState)(''),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      signatureProof = _useState12[0],
      setSignatureProof = _useState12[1];
    var _useState13 = (0, _react.useState)(''),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      signatureProofError = _useState14[0],
      setSignatureProofError = _useState14[1];
    var originalProofs = (0, _react.useRef)({
      bankProof: '',
      panCard: '',
      signatureProof: ''
    });
    var _useState15 = (0, _react.useState)(''),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      iinProofError = _useState16[0],
      setIinProofError = _useState16[1];
    var _useState17 = (0, _react.useState)(false),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 2),
      kycModalVisible = _useState18[0],
      setKycModalVisible = _useState18[1];
    (0, _react.useEffect)(function () {
      var backHandler = _reactNative.BackHandler.addEventListener('hardwareBackPress', function () {
        if (!apiLoading) {
          navigation.goBack();
          return true;
        }
        return false;
      });
      return function () {
        return backHandler.remove();
      };
    }, [apiLoading, navigation]);
    (0, _react.useEffect)(function () {
      var subscribe = navigation.addListener('focus', (0, _asyncToGenerator2.default)(function* () {
        yield (0, _Helper._getSignupProgress)();
        _updateDetails();
      }));
      return subscribe;
    }, [navigation]);
    var _updateDetails = function _updateDetails() {
      var data = _Store.Store.getState().Reducer.SIGNUP_PROGRESS;
      if (data['status'] != 'NOMINEE_ADDED') {
        var _data$bank_proof_url, _data$identity_proof_, _data$signature_proof;
        var bp = (_data$bank_proof_url = data.bank_proof_url) != null ? _data$bank_proof_url : '';
        var pc = (_data$identity_proof_ = data.identity_proof_url) != null ? _data$identity_proof_ : '';
        var sp = (_data$signature_proof = data.signature_proof_url) != null ? _data$signature_proof : '';
        setBankProof(bp);
        setPanCard(pc);
        setSignatureProof(sp);
        originalProofs.current = {
          bankProof: bp,
          panCard: pc,
          signatureProof: sp
        };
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
        } else if (type == 3) {
          setSignatureProofError('');
          setSignatureProof(data);
        }
      }
    };
    var _handleSubmit = function _handleSubmit() {
      setKycModalVisible(false);
      navigation.popToTop();
    };
    var _validateFields = function _validateFields() {
      if (panCard == null || panCard.length == 0) {
        setPanCardError('PAN card proof is required');
        return false;
      }
      if (signatureProof == null || signatureProof.length == 0) {
        setSignatureProofError('Signature proof is required');
        return false;
      }
      return true;
    };
    var _handlePrimaryButton = function () {
      var _ref2 = (0, _asyncToGenerator2.default)(function* () {
        var _Store$getState$Reduc;
        var status = (_Store$getState$Reduc = _Store.Store.getState().Reducer.SIGNUP_PROGRESS) == null ? undefined : _Store$getState$Reduc.status;
        if (status == 'KYC_PROOFS_UPLOADED') {
          navigation.navigate('digiLocker');
          return;
        }
        var is_valid = _validateFields();
        if (is_valid == true) {
          var orig = originalProofs.current;
          if (orig.bankProof === bankProof && orig.panCard === panCard && orig.signatureProof === signatureProof && panCard.length > 0 && signatureProof.length > 0) {
            navigation.navigate('digiLocker');
            return;
          }
          var api = 'kyc/v2/proof-upload';
          var isGet = false;
          var params = {
            bank_proof_url: bankProof || null,
            identity_proof_url: panCard,
            signature_proof_url: signatureProof
          };
          try {
            _reactNative.Keyboard.dismiss();
            setApiLoading(true);
            var response = yield (0, _Service.Service)(isGet, api, params);
            if (response.status_code == 200) {
              yield (0, _Helper._getSignupProgress)();
              navigation.navigate('digiLocker');
            } else {
              setTimeout(function () {
                _reactNativeToastMessage.default.show({
                  type: 'failure',
                  text1: response.message
                });
              }, 0);
            }
            setApiLoading(false);
          } catch (error) {
            setApiLoading(false);
          }
        }
      });
      return function _handlePrimaryButton() {
        return _ref2.apply(this, arguments);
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
            isMandatory: false,
            error: bankProofError,
            defaultValue: bankProof,
            type: 'jpeg-png-pdf',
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
            type: 'jpeg-png-pdf',
            title: 'Upload document',
            isBackgroundColor: _Theme.COLORS.WHITE,
            onRemoveDoc: function onRemoveDoc() {
              return setPanCard('');
            },
            onPress: function onPress(status, data) {
              return _handleFileUploads(status, data, 2);
            }
          }), (0, _jsxRuntime.jsx)(_FormElement.FileInput, {
            label: 'Upload signature proof',
            isMandatory: true,
            error: signatureProofError,
            defaultValue: signatureProof,
            type: 'jpeg-png-pdf',
            title: 'Upload document',
            isBackgroundColor: _Theme.COLORS.WHITE,
            onRemoveDoc: function onRemoveDoc() {
              return setSignatureProof('');
            },
            onPress: function onPress(status, data) {
              return _handleFileUploads(status, data, 3);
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
      }), kycModalVisible == true && (0, _jsxRuntime.jsx)(_Modal.KYCStatusModal, {
        show: kycModalVisible,
        type: 4,
        onClose: _handleSubmit,
        onSubmit: _handleSubmit
      })]
    });
  }
