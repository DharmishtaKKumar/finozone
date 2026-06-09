  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _converter = _$$_REQUIRE(_dependencyMap[5]);
  var _reactNativeDocumentPicker = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[6]));
  var _reactNativeImagePicker = _$$_REQUIRE(_dependencyMap[7]);
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[8]));
  var _Theme = _$$_REQUIRE(_dependencyMap[9]);
  var _Service = _$$_REQUIRE(_dependencyMap[10]);
  var _fileInputOptions = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[11]));
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[12]);
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  var _default = exports.default = (0, _react.memo)(FileInput);
  function FileInput(props) {
    var _useState = (0, _react.useState)(props.defaultValue == null ? '' : props.defaultValue),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      fileUrl = _useState2[0],
      setFileUrl = _useState2[1];
    var _useState3 = (0, _react.useState)(''),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      fileName = _useState4[0],
      setFileName = _useState4[1];
    var _useState5 = (0, _react.useState)(''),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      fileType = _useState6[0],
      setFileType = _useState6[1];
    var _useState7 = (0, _react.useState)(false),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      fileLoading = _useState8[0],
      setFileLoading = _useState8[1];
    var _useState9 = (0, _react.useState)(false),
      _useState0 = (0, _slicedToArray2.default)(_useState9, 2),
      selectorModalVisible = _useState0[0],
      setSelectorModalVisible = _useState0[1];
    var DOC_TYPE = props.type == 'jpeg-png-pdf' ? [_reactNativeDocumentPicker.default.types.pdf, _reactNativeDocumentPicker.default.types.images] : [];
    (0, _react.useEffect)(function () {
      setFileUrl(props.defaultValue == null ? '' : props.defaultValue);
      if (props.defaultValue != null && props.defaultValue.length > 0) {
        var extractedName = props.defaultValue.substring(props.defaultValue.lastIndexOf('/') + 1).split('?')[0].split('%3F')[0].trim();
        extractedName = decodeURIComponent(extractedName);
        setFileName(extractedName);
        var ext = extractedName.split('.').pop().toLowerCase();
        if (ext === 'pdf') {
          setFileType('doc');
        } else {
          setFileType(ext);
        }
      }
    }, [props.defaultValue]);
    var _handleImageSelector = function _handleImageSelector() {
      _reactNative.Keyboard.dismiss();
      setSelectorModalVisible(true);
    };
    var _handleImageModalClose = function _handleImageModalClose() {
      setSelectorModalVisible(false);
    };
    var _handleImageSelect = function _handleImageSelect(selectedSource) {
      if (selectedSource == 1) {
        setSelectorModalVisible(false);
        setTimeout(function () {
          _handleCamera();
        }, 200);
      } else if (selectedSource == 2) {
        _handleUploadDoc();
      }
    };
    function _handleCamera() {
      return _handleCamera2.apply(this, arguments);
    }
    function _handleCamera2() {
      _handleCamera2 = (0, _asyncToGenerator2.default)(function* () {
        if (_reactNative.Platform.OS === 'android') {
          var granted = yield _reactNative.PermissionsAndroid.request(_reactNative.PermissionsAndroid.PERMISSIONS.CAMERA, {
            title: 'Camera Permission',
            message: 'App needs access to your camera to take photos.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK'
          });
          if (granted !== _reactNative.PermissionsAndroid.RESULTS.GRANTED) {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: 'Camera permission denied'
            });
            return;
          }
        }
        setSelectorModalVisible(false);
        var options = {
          mediaType: 'photo',
          includeBase64: false,
          saveToPhotos: true,
          quality: 0.9
        };
        (0, _reactNativeImagePicker.launchCamera)(options, function (response) {
          if (response.assets && response.assets.length > 0) {
            var asset = response.assets[0];
            var file = {
              uri: asset.uri,
              name: asset.fileName || 'photo.jpg',
              type: asset.type
            };
            if (asset.fileSize > 5000000) {
              _reactNativeToastMessage.default.show({
                type: 'failure',
                text1: 'Image should not be greater than 5MB'
              });
            } else {
              _uploadFile(file);
            }
          }
        });
      });
      return _handleCamera2.apply(this, arguments);
    }
    var _handleUploadDoc = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
        setSelectorModalVisible(false);
        if (fileUrl.length != 0) {
          return false;
        }
        try {
          _reactNativeDocumentPicker.default.pick({
            type: DOC_TYPE
          }).then(function (document) {
            var file = {
              name: document[0].name,
              uri: document[0].uri,
              type: document[0].type
            };
            _uploadFile(file);
          }).catch(function (err) {
            if (_reactNativeDocumentPicker.default.isCancel(err)) {} else {
              props.onPress(false, 'Something went wrong');
            }
          });
        } catch (error) {}
      });
      return function _handleUploadDoc() {
        return _ref.apply(this, arguments);
      };
    }();
    var _removeDoc = function _removeDoc() {
      setFileName('');
      setFileUrl('');
      setFileType('');
      props.onRemoveDoc();
    };
    var _uploadFile = function () {
      var _ref2 = (0, _asyncToGenerator2.default)(function* (file) {
        var api = 'file/upload';
        var isGet = false;
        var params = {
          type: file.type,
          file: file.name,
          is_public: false
        };
        try {
          setFileLoading(true);
          var response = yield (0, _Service.Service)(isGet, api, params);
          if (response.status_code == 200) {
            var aws_fields = response.data.upload_info.fields;
            var aws_url = response.data.upload_info.url;
            try {
              var awsResponse = yield yield (0, _Service.AwsService)(aws_fields, file, aws_url);
              if (awsResponse.status == 'ok') {
                setFileName(file.name);
                setFileUrl(response.data.view_info);
                setFileType(file.type);
                setFileLoading(false);
                props.onPress(true, response.data.view_info);
              } else {
                _reactNativeToastMessage.default.show({
                  type: 'failure',
                  text1: awsResponse.message
                });
                setFileLoading(false);
              }
            } catch (error) {
              setFileLoading(false);
            }
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
            setFileLoading(false);
          }
        } catch (error) {
          setFileLoading(false);
        }
      });
      return function _uploadFile(_x) {
        return _ref2.apply(this, arguments);
      };
    }();
    return (0, _jsxRuntime.jsxs)(_react.Fragment, {
      children: [props.label != undefined && props.label != null && (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.marginBottom8],
        children: (0, _jsxRuntime.jsxs)(_reactNative.Text, {
          style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.colorSecondary],
          children: [props.label, props.isMandatory == true && (0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.colorRed],
            children: "*"
          })]
        })
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [fileUrl.length != 0 && props.type == 'image' && [_Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius8, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorLiteDarkGreyish]],
        children: fileUrl.length != 0 ? fileType == 'jpeg-png-pdf' ? (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.paddingTop8, _Theme.Styles.overFlow],
          children: [(0, _jsxRuntime.jsx)(_reactNative.Image, {
            source: {
              uri: fileUrl
            },
            resizeMode: 'cover',
            style: [_Theme.Styles.width312, _Theme.Styles.height126, _Theme.Styles.alignSelfCenter, _Theme.Styles.borderRadius8]
          }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
            activeOpacity: _Theme.CONSTANTS.activeOpacity,
            onPress: function onPress() {
              return _removeDoc();
            },
            style: [_Theme.Styles.position, _Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius25, _Theme.Styles.top16, _Theme.Styles.right16],
            children: (0, _jsxRuntime.jsx)(Icon, {
              name: 'close',
              size: _Theme.CONSTANTS.Width24,
              color: _Theme.COLORS.THEME_BLACK
            })
          }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.rowCenter, _Theme.Styles.justifyCenter, _Theme.Styles.paddingVertical16],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.colorPrimary],
              children: props.title
            }), (0, _jsxRuntime.jsx)(Icon, {
              name: 'upload',
              size: _Theme.CONSTANTS.Width24,
              color: _Theme.COLORS.PRIMARY_COLOR,
              style: [_Theme.Styles.marginLeft8]
            })]
          })]
        }) : (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.padding16, _Theme.Styles.backgroundColorWhite, _Theme.Styles.rowSpaceCenter, _Theme.Styles.borderRadius8, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorSoftPeachGrey],
          children: [(0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.rowCenter, _Theme.Styles.flexOne],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Image, {
              source: _$$_REQUIRE(_dependencyMap[13]),
              style: [_Theme.Styles.heightWidth24, _Theme.Styles.marginRight8]
            }), (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeMedium, _Theme.Styles.flexOne, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight18, _Theme.Styles.colorRaisinBlack],
              numberOfLines: 1,
              ellipsizeMode: "middle",
              children: fileName
            })]
          }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
            activeOpacity: _Theme.CONSTANTS.activeOpacity,
            onPress: function onPress() {
              return _removeDoc();
            },
            children: (0, _jsxRuntime.jsx)(Icon, {
              name: 'close',
              size: _Theme.CONSTANTS.Width24,
              color: _Theme.COLORS.THEME_BLACK
            })
          })]
        }) : (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
          activeOpacity: _Theme.CONSTANTS.activeOpacity,
          disabled: fileLoading,
          onPress: function onPress() {
            return _handleImageSelector();
          },
          style: [_Theme.Styles.paddingVertical16, _Theme.Styles.borderRadius8, props.type == 'image' ? fileUrl.length == 0 && [_Theme.Styles.borderWidth1, _Theme.Styles.borderColorPrimary] : [_Theme.Styles.borderWidth1, _Theme.Styles.borderColorPrimary]],
          children: fileLoading == true ? (0, _jsxRuntime.jsx)(_reactNative.View, {
            style: [_Theme.Styles.center],
            children: (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
              size: 'small',
              color: _Theme.COLORS.PRIMARY_COLOR
            })
          }) : (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.rowCenter, _Theme.Styles.justifyCenter],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeBold, _Theme.Styles.fontSize14, _Theme.Styles.lineHeight24, _Theme.Styles.colorPrimary],
              children: props.title
            }), (0, _jsxRuntime.jsx)(Icon, {
              name: 'upload',
              size: _Theme.CONSTANTS.Width24,
              color: _Theme.COLORS.PRIMARY_COLOR,
              style: [_Theme.Styles.marginLeft8]
            })]
          })
        })
      }), (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.height24],
        children: props.error.length != 0 && (0, _jsxRuntime.jsxs)(_reactNative.Text, {
          style: [_Theme.Styles.manropeRegular, _Theme.Styles.fontSize12, _Theme.Styles.lineHeight20, _Theme.Styles.colorRed],
          numberOfLines: 1,
          children: ['* ', props.error]
        })
      }), selectorModalVisible && (0, _jsxRuntime.jsx)(_fileInputOptions.default, {
        show: selectorModalVisible,
        onClose: _handleImageModalClose,
        onSelect: _handleImageSelect
      })]
    });
  }
