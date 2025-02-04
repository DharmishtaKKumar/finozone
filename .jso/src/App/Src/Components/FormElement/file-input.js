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
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[7]));
  var _Theme = _$$_REQUIRE(_dependencyMap[8]);
  var _Service = _$$_REQUIRE(_dependencyMap[9]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[10]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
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
    var DOC_TYPE = props.type == 'image' ? _reactNativeDocumentPicker.default.types.images : props.type == 'doc' ? _reactNativeDocumentPicker.default.types.pdf : [_reactNativeDocumentPicker.default.types.pdf, _reactNativeDocumentPicker.default.types.images];
    (0, _react.useEffect)(function () {
      setFileUrl(props.defaultValue == null ? '' : props.defaultValue);
      if (props.type == 'image') {
        setFileType('png');
      } else if (props.type == 'doc') {
        setFileName(props.defaultValue != null && props.defaultValue.substring(props.defaultValue.lastIndexOf('/') + 1, props.defaultValue.length).split('?')[0].trim());
      }
    }, [props.defaultValue]);
    var _handleUploadDoc = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* () {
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
            if (_reactNativeDocumentPicker.default.isCancel(err)) {
              console.log('picker cancelled');
            } else {
              props.onPress(false, 'Something went wrong');
            }
          });
        } catch (error) {
          console.log('failed', error);
        }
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
          console.log("file/upload error |", error);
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
        children: fileUrl.length != 0 ? fileType == 'jpeg' || fileType == 'png' || fileType == 'jpg' || fileType == 'image/jpeg' || fileType == 'image/png' || fileType == 'image/jpg' ? (0, _jsxRuntime.jsxs)(_reactNative.View, {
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
              source: _$$_REQUIRE(_dependencyMap[11]),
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
            return _handleUploadDoc();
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
      })]
    });
  }
