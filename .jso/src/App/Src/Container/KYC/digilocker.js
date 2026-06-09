  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = DigiLocker;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _native = _$$_REQUIRE(_dependencyMap[5]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[6]));
  var _reactRedux = _$$_REQUIRE(_dependencyMap[7]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[8]);
  var _Theme = _$$_REQUIRE(_dependencyMap[9]);
  var _Header = _$$_REQUIRE(_dependencyMap[10]);
  var _Card = _$$_REQUIRE(_dependencyMap[11]);
  var _Service = _$$_REQUIRE(_dependencyMap[12]);
  var _Store = _$$_REQUIRE(_dependencyMap[13]);
  var _Helper = _$$_REQUIRE(_dependencyMap[14]);
  var _router = _$$_REQUIRE(_dependencyMap[15]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[16]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  function DigiLocker() {
    var SIGNUP_PROGRESS_DATA = _Store.Store.getState().Reducer.SIGNUP_PROGRESS;
    var _useState = (0, _react.useState)(false),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      apiLoading = _useState2[0],
      setApiLoading = _useState2[1];
    var _useState3 = (0, _react.useState)(true),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      screenLoading = _useState4[0],
      setScreenLoading = _useState4[1];
    var _useState5 = (0, _react.useState)([]),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      stepError = _useState6[0],
      setStepError = _useState6[1];
    var navigation = (0, _native.useNavigation)();
    var _handleProceed = function _handleProceed() {
      if ((SIGNUP_PROGRESS_DATA == null ? undefined : SIGNUP_PROGRESS_DATA.status) == "KYC_ESIGN_REQUIRED") {
        navigation.navigate('eSign');
      } else {
        setApiLoading(true);
        _getAadhaarDetail();
      }
    };
    function _getAadhaarDetail() {
      return _getAadhaarDetail2.apply(this, arguments);
    }
    function _getAadhaarDetail2() {
      _getAadhaarDetail2 = (0, _asyncToGenerator2.default)(function* () {
        var get = true;
        var api = "kyc/v2/get-aadhaar";
        var token = null;
        var params = null;
        try {
          var response = yield (0, _Service.Service)(get, api, params);
          if (response.status_code == 200) {
            var url = response.data.redirect_url;
            var update_signup_progress = yield (0, _Helper._getSignupProgress)();
            if (response.data.status == "SUCCESSFUL") {
              navigation.navigate('addressDetail');
            } else if (url == null) {
              _reactNativeToastMessage.default.show({
                type: 'failure',
                text1: 'Something went wrong. Please try again.'
              });
            } else {
              navigation.navigate('webview', {
                type: 'DIGILOCKER',
                url: url,
                callBackUrl: 'https://finvesto-s-payment.netlify.app/'
              });
            }
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
          }
          setApiLoading(false);
        } catch (err) {
          setApiLoading(false);
        }
      });
      return _getAadhaarDetail2.apply(this, arguments);
    }
    ;
    var KYCErrorCard = function KYCErrorCard(_ref) {
      var data = _ref.data;
      return (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.padding8, _Theme.Styles.backgroundColorVeryLightPink, _Theme.Styles.borderRadius12, _Theme.Styles.row],
        children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.marginRight8, _Theme.Styles.marginTop2],
          children: (0, _jsxRuntime.jsx)(Icon, {
            name: "info",
            size: _Theme.CONSTANTS.Width16,
            color: _Theme.COLORS.ERR_RED
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.flexOne],
          children: data == null ? undefined : data.map(function (item, index) {
            return (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.row],
              children: [(0, _jsxRuntime.jsxs)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize12, _Theme.Styles.manropeMedium, _Theme.Styles.lineHeight18, _Theme.Styles.colorErrorRed],
                children: [index + 1, ".", " "]
              }), (0, _jsxRuntime.jsx)(_reactNative.View, {
                children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [_Theme.Styles.fontSize12, _Theme.Styles.manropeMedium, _Theme.Styles.lineHeight18, _Theme.Styles.colorErrorRed],
                  children: item
                })
              })]
            });
          })
        })]
      });
    };
    return (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaContext.SafeAreaView, {
      style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
      edges: _Theme.CONSTANTS.edges,
      children: [(0, _jsxRuntime.jsx)(_reactNative.StatusBar, {
        barStyle: 'dark-content',
        backgroundColor: _Theme.COLORS.WHITE
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.paddingHorizontal16],
        children: (0, _jsxRuntime.jsx)(_Header.CustomNavBar, {
          navigationEnabled: true,
          title: 'Aadhaar verification',
          rightIcon: null
        })
      }), screenLoading == false ? (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.flexOne, _Theme.Styles.center],
        children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
          size: 'small',
          color: _Theme.COLORS.PRIMARY_COLOR
        })
      }) : (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: [_Theme.Styles.flexGrowOne, _Theme.Styles.paddingHorizontal16],
        children: [(0, _jsxRuntime.jsx)(_Card.KYCStepsCard, {
          step: 6,
          isKycCompleted: false
        }), stepError.length != 0 && (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.marginHorizontal16, _Theme.Styles.marginTop8],
          children: (0, _jsxRuntime.jsx)(KYCErrorCard, {
            data: stepError
          })
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.flexOne, _Theme.Styles.backgroundColorWhite],
          children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.marginTop16],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.fontSize14, _Theme.Styles.manropeSemiBold, _Theme.Styles.lineHeight24, _Theme.Styles.colorBlackTheme],
              children: "Fetch your identity using DigiLocker"
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginTop8],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize12, _Theme.Styles.manropeMedium, _Theme.Styles.lineHeight22, _Theme.Styles.colorGunSmokeGrey],
                children: "Securely link your address & other credentials from Aadhaar using Digilocker."
              })
            }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.marginTop12, _Theme.Styles.padding12, _Theme.Styles.borderRadius12, {
                backgroundColor: '#FFF7E6',
                borderWidth: 1,
                borderColor: '#FFD591'
              }],
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize12, _Theme.Styles.manropeSemiBold, _Theme.Styles.lineHeight18, {
                  color: '#7A4B00'
                }],
                children: "Before you continue"
              }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize12, _Theme.Styles.manropeMedium, _Theme.Styles.lineHeight18, _Theme.Styles.marginTop4, {
                  color: '#7A4B00'
                }],
                children: "Make sure the DigiLocker app is installed and your Aadhaar is linked there (visible under Issued Documents). If Aadhaar isn't linked in DigiLocker yet, verification will fail."
              })]
            })]
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.center, _Theme.Styles.marginTop40],
            children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginBottom12],
              children: (0, _jsxRuntime.jsx)(_reactNative.Image, {
                source: _$$_REQUIRE(_dependencyMap[17]),
                style: [_Theme.Styles.Width132, _Theme.Styles.height124],
                resizeMode: "contain"
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.Image, {
              source: _$$_REQUIRE(_dependencyMap[18]),
              style: [_Theme.Styles.Width148, _Theme.Styles.height30],
              resizeMode: "contain"
            })]
          })]
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.positionAbsoluteBottom, _Theme.Styles.right0, _Theme.Styles.left0, _Theme.Styles.padding16],
          children: (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
            activeOpacity: _Theme.CONSTANTS.activeOpacity,
            style: [_Theme.Styles.height56, _Theme.Styles.center, _Theme.Styles.backgroundColorPrimary, _Theme.Styles.borderRadius16, _Theme.Styles.flexOne, _Theme.Styles.paddingHorizontal12],
            onPress: _handleProceed,
            children: apiLoading == true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.center],
              children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
                size: 'small',
                color: _Theme.COLORS.PRIMARY_COLOR
              })
            }) : (0, _jsxRuntime.jsxs)(_reactNative.View, {
              style: [_Theme.Styles.row, _Theme.Styles.alignItemsCenter],
              children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.marginRight8],
                children: (0, _jsxRuntime.jsx)(_reactNative.Image, {
                  source: _$$_REQUIRE(_dependencyMap[19]),
                  style: [_Theme.Styles.height32, _Theme.Styles.Width32],
                  resizeMode: "cover"
                })
              }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24, _Theme.Styles.colorWhite],
                children: "Proceed"
              })]
            })
          })
        })]
      }), (0, _jsxRuntime.jsx)(_reactNativeToastMessage.default, {
        position: "bottom",
        bottomOffset: 20,
        config: _router.toastConfig,
        autoHide: true,
        onPress: function onPress() {
          return _reactNativeToastMessage.default.hide();
        }
      })]
    });
  }
