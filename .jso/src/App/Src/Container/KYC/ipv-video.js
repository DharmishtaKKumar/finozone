  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = IpvVideo;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _reactNativeSafeAreaView = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _native = _$$_REQUIRE(_dependencyMap[6]);
  var _reactNativeVisionCamera = _$$_REQUIRE(_dependencyMap[7]);
  var _reactNativeVideo = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[8]));
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[9]));
  var _Theme = _$$_REQUIRE(_dependencyMap[10]);
  var _Button = _$$_REQUIRE(_dependencyMap[11]);
  var _Header = _$$_REQUIRE(_dependencyMap[12]);
  var _Card = _$$_REQUIRE(_dependencyMap[13]);
  var _Store = _$$_REQUIRE(_dependencyMap[14]);
  var _Service = _$$_REQUIRE(_dependencyMap[15]);
  var _Modal = _$$_REQUIRE(_dependencyMap[16]);
  var _Helper = _$$_REQUIRE(_dependencyMap[17]);
  var _Toast = _$$_REQUIRE(_dependencyMap[18]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[19]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function IpvVideo(props) {
    var navigation = (0, _native.useNavigation)();
    var cameraRef = (0, _react.useRef)();
    var videoRef = (0, _react.useRef)();
    var devices = (0, _reactNativeVisionCamera.useCameraDevices)();
    var _useState = (0, _react.useState)(null),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      isKycCompleted = _useState2[0],
      setIsKycCompleted = _useState2[1];
    var _useState3 = (0, _react.useState)(false),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      apiLoading = _useState4[0],
      setApiLoading = _useState4[1];
    var _useState5 = (0, _react.useState)(false),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      kycModalVisible = _useState6[0],
      setKycModalVisible = _useState6[1];
    var _useState7 = (0, _react.useState)(props.route.params.otp),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      otpCode = _useState8[0],
      setOtpCode = _useState8[1];
    var _useState9 = (0, _react.useState)(''),
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      videoFile = _useState10[0],
      setVideoFile = _useState10[1];
    var _useState11 = (0, _react.useState)(false),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      isCameraPermitted = _useState12[0],
      setIsCameraPermitted = _useState12[1];
    var _useState13 = (0, _react.useState)(true),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      loading = _useState14[0],
      setLoading = _useState14[1];
    var _useState15 = (0, _react.useState)(0),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      timer = _useState16[0],
      setTimer = _useState16[1];
    var _useState17 = (0, _react.useState)(true),
      _useState18 = (0, _slicedToArray2.default)(_useState17, 2),
      videoPaused = _useState18[0],
      setVideoPaused = _useState18[1];
    (0, _react.useEffect)(function () {
      var waiting_time = setTimeout(function () {
        _checkPermission();
      }, 2000);
      return function () {
        return clearTimeout(waiting_time);
      };
    }, []);
    (0, _react.useEffect)(function () {
      if (timer == 0) {
        return;
      }
      setTimeout(function () {
        setTimer(timer - 1);
      }, 1000);
    }, [timer]);
    (0, _react.useEffect)(function () {
      var subscribe = navigation.addListener('focus', function () {
        var data = _Store.Store.getState().Reducer.SIGNUP_PROGRESS;
        setIsKycCompleted(data.is_kyc_compliant && data.is_kyc_compliant);
      });
      return subscribe;
    }, [navigation]);
    function _checkPermission() {
      return _checkPermission2.apply(this, arguments);
    }
    function _checkPermission2() {
      _checkPermission2 = (0, _asyncToGenerator2.default)(function* () {
        var camera_permission = yield _reactNativeVisionCamera.Camera.getCameraPermissionStatus();
        if (camera_permission != 'authorized') {
          _requestPermission();
        } else {
          setIsCameraPermitted(true);
          setLoading(false);
        }
      });
      return _checkPermission2.apply(this, arguments);
    }
    function _requestPermission() {
      return _requestPermission2.apply(this, arguments);
    }
    function _requestPermission2() {
      _requestPermission2 = (0, _asyncToGenerator2.default)(function* () {
        var Camera_permission_request = yield _reactNativeVisionCamera.Camera.requestCameraPermission();
        console.log('Camera_permission_request |', Camera_permission_request);
        if (Camera_permission_request == 'authorized') {
          setIsCameraPermitted(true);
        } else {}
        setLoading(false);
      });
      return _requestPermission2.apply(this, arguments);
    }
    var _openSettings = function _openSettings() {
      if (_reactNative.Platform.OS == 'android') {
        _requestPermission();
      } else {
        _reactNative.Linking.openURL('app-settings:');
      }
    };
    var _handlePrimaryButton = function _handlePrimaryButton() {
      if (videoFile == '') {
        _handleRecording();
      } else {
        _uploadFile();
      }
    };
    var _handleRecording = function _handleRecording() {
      if (isCameraPermitted == true) {
        _startRecording();
      } else {
        _checkPermission();
      }
    };
    var _startRecording = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        setTimer(10);
        yield cameraRef.current.startRecording({
          onRecordingFinished: function onRecordingFinished(video) {
            setVideoFile(video);
          },
          onRecordingError: function onRecordingError(error) {
            _stopRecording();
          }
        });
        setTimeout(function () {
          _stopRecording();
        }, 10000);
      });
      return function _startRecording() {
        return _ref.apply(this, arguments);
      };
    }();
    var _stopRecording = function () {
      var _ref2 = (0, _asyncToGenerator2.default)(function* () {
        if (cameraRef.current == null) {
          return;
        }
        yield cameraRef.current.stopRecording();
      });
      return function _stopRecording() {
        return _ref2.apply(this, arguments);
      };
    }();
    var _handleReRecording = function _handleReRecording() {
      setVideoFile('');
      setVideoPaused(true);
    };
    var _handleSubmit = function _handleSubmit() {
      setKycModalVisible(false);
      navigation.popToTop();
    };
    var _uploadFile = function () {
      var _ref3 = (0, _asyncToGenerator2.default)(function* () {
        var api = 'file/upload';
        var isGet = false;
        var params = {
          type: 'video/mp4',
          file: 'video.mp4',
          is_public: false
        };
        try {
          setApiLoading(true);
          var response = yield (0, _Service.Service)(isGet, api, params);
          if (response.status_code == 200) {
            var aws_fields = response.data.upload_info.fields;
            var aws_url = response.data.upload_info.url;
            var tempFile = {
              uri: videoFile.path,
              type: 'video/mp4',
              name: 'video.mp4'
            };
            try {
              var awsResponse = yield yield (0, _Service.AwsService)(aws_fields, tempFile, aws_url);
              if (awsResponse.status == 'ok') {
                _handleProceed(response.data.view_info);
              } else {
                _reactNativeToastMessage.default.show({
                  type: 'failure',
                  text1: awsResponse.message
                });
                setApiLoading(false);
              }
            } catch (error) {
              setApiLoading(false);
            }
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
            setApiLoading(false);
          }
        } catch (error) {
          setApiLoading(false);
        }
      });
      return function _uploadFile() {
        return _ref3.apply(this, arguments);
      };
    }();
    var _handleProceed = function () {
      var _ref4 = (0, _asyncToGenerator2.default)(function* (video_url) {
        var api = 'kyc/save-ipv-video';
        var isGet = false;
        var params = {
          video_url: video_url
        };
        try {
          setApiLoading(true);
          var response = yield (0, _Service.Service)(isGet, api, params);
          if (response.status_code == 200) {
            (0, _Helper._getSignupProgress)();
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
      });
      return function _handleProceed(_x) {
        return _ref4.apply(this, arguments);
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
        }), (0, _jsxRuntime.jsx)(_reactNative.ScrollView, {
          style: [_Theme.Styles.flexOne],
          keyboardShouldPersistTaps: 'always',
          bounces: false,
          showsVerticalScrollIndicator: false,
          contentContainerStyle: [_Theme.Styles.paddingHorizontal16],
          overScrollMode: 'never',
          children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.marginBottom24],
            children: [(0, _jsxRuntime.jsx)(_Card.KYCStepsCard, {
              step: 5,
              isKycCompleted: isKycCompleted
            }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24],
              children: "In person verification"
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginTop8, _Theme.Styles.marginBottom24],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeRegular, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24],
                children: "Copy the code below clearly on a white paper and hold it up while recording the video"
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.paddingHorizontal24, _Theme.Styles.paddingVertical10, _Theme.Styles.alignSelfFlexStart, _Theme.Styles.borderColorGrey77, _Theme.Styles.borderWidth1, _Theme.Styles.borderRadius5, _Theme.Styles.borderDash],
              children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight24],
                children: otpCode
              })
            }), (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.marginVertical16],
              children: loading == false ? isCameraPermitted == true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
                children: videoFile == '' ? (0, _jsxRuntime.jsx)(_reactNativeVisionCamera.Camera, {
                  style: [_Theme.Styles.fullWidth, _Theme.Styles.height336],
                  device: devices == null ? undefined : devices.front,
                  isActive: true,
                  video: true,
                  audio: false,
                  ref: cameraRef,
                  fps: 60,
                  videoStabilizationMode: 'off',
                  orientation: 'portrait',
                  onError: function onError(err) {
                    return console.log('camera error |', err);
                  }
                }) : (0, _jsxRuntime.jsxs)(_reactNative.View, {
                  children: [(0, _jsxRuntime.jsx)(_reactNativeVideo.default, {
                    source: {
                      uri: videoFile.path
                    },
                    ref: videoRef,
                    poster: videoFile.path,
                    paused: videoPaused,
                    repeat: false,
                    style: [_Theme.Styles.fullWidth, _Theme.Styles.height336],
                    resizeMode: "cover",
                    posterResizeMode: 'cover',
                    onEnd: function onEnd() {
                      return setVideoPaused(true);
                    }
                  }), videoPaused == true && (0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
                    activeOpacity: _Theme.CONSTANTS.activeOpacity,
                    style: [_Theme.Styles.rowCenter, _Theme.Styles.justifyCenter, _Theme.Styles.alignSelfCenter, _Theme.Styles.position, {
                      top: _Theme.CONSTANTS.Width147
                    }, _Theme.Styles.padding8, _Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius8],
                    onPress: function onPress() {
                      return setVideoPaused(false);
                    },
                    children: [(0, _jsxRuntime.jsx)(Icon, {
                      name: 'play',
                      size: _Theme.CONSTANTS.Width24,
                      color: _Theme.COLORS.PRIMARY_COLOR,
                      style: [_Theme.Styles.marginRight8]
                    }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                      style: [_Theme.Styles.manropeBold, _Theme.Styles.colorPrimary, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight22],
                      children: "Preview"
                    })]
                  })]
                })
              }) : (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
                label: _reactNative.Platform.OS == 'android' ? 'Request permission' : 'Go to settings',
                loading: false,
                onPress: _openSettings
              }) : (0, _jsxRuntime.jsx)(_reactNative.View, {
                style: [_Theme.Styles.fullWidth, _Theme.Styles.height336, _Theme.Styles.center],
                children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
                  color: _Theme.COLORS.PRIMARY_COLOR,
                  size: 'small'
                })
              })
            }), videoFile == '' ? (0, _jsxRuntime.jsxs)(_reactNative.Text, {
              style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.colorBlackTheme, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight20],
              children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.colorPrimary],
                children: "Note"
              }), ": Video recording should be minimum 10 sec. It should be clear too. Otherwise, chances of getting rejection is high."]
            }) : (0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
              activeOpacity: _Theme.CONSTANTS.activeOpacity,
              style: [_Theme.Styles.rowCenter, _Theme.Styles.justifyCenter],
              onPress: function onPress() {
                return _handleReRecording();
              },
              children: [(0, _jsxRuntime.jsx)(Icon, {
                name: 'replay',
                size: _Theme.CONSTANTS.Width24,
                color: _Theme.COLORS.PRIMARY_COLOR,
                style: [_Theme.Styles.marginRight8]
              }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.manropeBold, _Theme.Styles.colorPrimary, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight19],
                children: "Re-record"
              })]
            })]
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.padding16],
          children: (0, _jsxRuntime.jsx)(_Button.PrimaryButton, {
            label: videoFile == '' ? timer > 0 ? 'Recording...' : 'Record video' : 'Proceed',
            disabled: isCameraPermitted == false || timer > 0,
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
