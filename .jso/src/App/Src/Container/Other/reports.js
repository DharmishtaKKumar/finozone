  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = Reports;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _rnFetchBlob = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[5]));
  var _reactNativeToastMessage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[6]));
  var _reactNativePermissions = _$$_REQUIRE(_dependencyMap[7]);
  var _reactNativeDeviceInfo = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[8]));
  var _Theme = _$$_REQUIRE(_dependencyMap[9]);
  var _Header = _$$_REQUIRE(_dependencyMap[10]);
  var _FormElement = _$$_REQUIRE(_dependencyMap[11]);
  var _Service = _$$_REQUIRE(_dependencyMap[12]);
  var _Toast = _$$_REQUIRE(_dependencyMap[13]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[14]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  function Reports() {
    var _useState = (0, _react.useState)(''),
      _useState2 = (0, _slicedToArray2.default)(_useState, 2),
      cgStartDate = _useState2[0],
      setCgStartDate = _useState2[1];
    var _useState3 = (0, _react.useState)(''),
      _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
      cgEndDate = _useState4[0],
      setCgEndtDate = _useState4[1];
    var _useState5 = (0, _react.useState)(''),
      _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
      transactionStartDate = _useState6[0],
      setTransactionStartDate = _useState6[1];
    var _useState7 = (0, _react.useState)(''),
      _useState8 = (0, _slicedToArray2.default)(_useState7, 2),
      transactionEndDate = _useState8[0],
      setTransactionEndDate = _useState8[1];
    var _useState9 = (0, _react.useState)(false),
      _useState10 = (0, _slicedToArray2.default)(_useState9, 2),
      loader = _useState10[0],
      setLoader = _useState10[1];
    var _useState11 = (0, _react.useState)(false),
      _useState12 = (0, _slicedToArray2.default)(_useState11, 2),
      cgLoader = _useState12[0],
      setCgLoader = _useState12[1];
    var _useState13 = (0, _react.useState)(false),
      _useState14 = (0, _slicedToArray2.default)(_useState13, 2),
      transactionLoader = _useState14[0],
      setTransactionLoader = _useState14[1];
    var _useState15 = (0, _react.useState)(false),
      _useState16 = (0, _slicedToArray2.default)(_useState15, 2),
      holdingsLoader = _useState16[0],
      setHoldingsLoader = _useState16[1];
    var _handleSetCGStartDate = function _handleSetCGStartDate(start_date) {
      setCgStartDate(start_date);
    };
    var _handleSetCGEndDate = function _handleSetCGEndDate(end_date) {
      setCgEndtDate(end_date);
    };
    var _handleSetTransactionStartDate = function _handleSetTransactionStartDate(start_date) {
      setTransactionStartDate(start_date);
    };
    var _handleSetTransactionEndDate = function _handleSetTransactionEndDate(end_date) {
      setTransactionEndDate(end_date);
    };
    function _dateConverter(val) {
      var date = val;
      date = date.split("-").reverse().join("-");
      return date;
    }
    function _validateFields(startDate, endDate) {
      var start_date = new Date(startDate);
      var end_date = new Date(endDate);
      if (start_date > end_date) {
        _reactNativeToastMessage.default.show({
          type: 'failure',
          text1: 'Start date should be greater than end date'
        });
        return false;
      }
      return true;
    }
    ;
    function _handleCg() {
      if (cgStartDate.length == 0) {
        _reactNativeToastMessage.default.show({
          type: 'failure',
          text1: 'Start date should not be empty'
        });
        return;
      }
      if (cgEndDate.length == 0) {
        _reactNativeToastMessage.default.show({
          type: 'failure',
          text1: 'End date should not be empty'
        });
        return;
      }
      var valid = _validateFields(cgStartDate, cgEndDate);
      if (valid) {
        _getCapitalGainReports();
      }
    }
    ;
    function _handleTransaction() {
      if (transactionStartDate.length == 0) {
        _reactNativeToastMessage.default.show({
          type: 'failure',
          text1: 'Start date should not be empty'
        });
        return;
      }
      if (transactionEndDate.length == 0) {
        _reactNativeToastMessage.default.show({
          type: 'failure',
          text1: 'End date should not be empty'
        });
        return;
      }
      var valid = _validateFields(transactionStartDate, transactionEndDate);
      if (valid) {
        _getTransactionReports();
      }
    }
    ;
    function _handleHolding() {
      _getHoldingReports();
    }
    var _setLoader = function _setLoader(type, status) {
      if (type == 1) {
        setCgLoader(status);
        setCgStartDate('');
        setCgEndtDate('');
      } else if (type == 2) {
        setTransactionLoader(status);
        setTransactionStartDate('');
        setTransactionEndDate('');
      } else if (type == 3) {
        setHoldingsLoader(status);
      }
    };
    var _checkPermission = function () {
      var _ref = (0, _asyncToGenerator2.default)(function* (type) {
        var deviceVersion = _reactNativeDeviceInfo.default.getSystemVersion();
        var permission_check = yield _reactNative.PermissionsAndroid.check(_reactNative.PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE);
        if (deviceVersion >= 11) {
          granted = _reactNative.PermissionsAndroid.RESULTS.GRANTED;
        } else {
          if (permission_check == false) {
            return _requestPermission(type);
          } else {
            return true;
          }
        }
      });
      return function _checkPermission(_x) {
        return _ref.apply(this, arguments);
      };
    }();
    var _requestPermission = function () {
      var _ref2 = (0, _asyncToGenerator2.default)(function* (type) {
        var permission_request = yield (0, _reactNativePermissions.request)(_reactNativePermissions.PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE);
        if (permission_request == 'granted' || permission_request == 'unavailable') {
          return true;
        } else {
          _setLoader(type, false);
          _reactNativeToastMessage.default.show({
            type: 'failure',
            text1: 'Please allow storage permission'
          });
          return false;
        }
      });
      return function _requestPermission(_x2) {
        return _ref2.apply(this, arguments);
      };
    }();
    function _downloadFile(_x3, _x4) {
      return _downloadFile2.apply(this, arguments);
    }
    function _downloadFile2() {
      _downloadFile2 = (0, _asyncToGenerator2.default)(function* (file_url, type) {
        var config = _rnFetchBlob.default.config,
          fs = _rnFetchBlob.default.fs;
        if (_reactNative.Platform.OS == 'android') {
          var is_permission_enabled = yield _checkPermission(type);
          if (is_permission_enabled == false) {
            return;
          }
        }
        var fileName = file_url.substring(file_url.lastIndexOf('/') + 1, file_url.length).split('?')[0].trim();
        var RootDir = fs.dirs.DownloadDir;
        var options = {
          fileCache: true,
          addAndroidDownloads: {
            path: RootDir + '/' + fileName,
            description: 'Downloading file',
            notification: true,
            useDownloadManager: true
          },
          path: _rnFetchBlob.default.fs.dirs.DocumentDir + '/' + fileName
        };
        config(options).fetch('GET', file_url).then(function (res) {
          if (_reactNative.Platform.OS === 'ios') {
            _rnFetchBlob.default.ios.openDocument(res.data);
            setTimeout(function () {
              _setLoader(type, false);
            }, 800);
          } else {
            _reactNativeToastMessage.default.show({
              type: 'success',
              text1: 'File downloaded'
            });
            _setLoader(type, false);
          }
        }).catch(function (err) {
          _reactNativeToastMessage.default.show({
            type: 'failure',
            text1: 'Download failed'
          });
          _setLoader(type, false);
        });
      });
      return _downloadFile2.apply(this, arguments);
    }
    function _getHoldingReports() {
      return _getHoldingReports2.apply(this, arguments);
    }
    function _getHoldingReports2() {
      _getHoldingReports2 = (0, _asyncToGenerator2.default)(function* () {
        setHoldingsLoader(true);
        var get = true;
        var api = 'profile/holdings-report';
        var params = null;
        try {
          var response = yield (0, _Service.Service)(get, api, params);
          console.log(api, 'respone ::', response);
          if (response.status_code == 200) {
            _downloadFile(response.data.url, 3);
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
            _setLoader(3, false);
          }
        } catch (err) {
          setHoldingsLoader(false);
        }
      });
      return _getHoldingReports2.apply(this, arguments);
    }
    ;
    function _getTransactionReports() {
      return _getTransactionReports2.apply(this, arguments);
    }
    function _getTransactionReports2() {
      _getTransactionReports2 = (0, _asyncToGenerator2.default)(function* () {
        setTransactionLoader(true);
        var get = false;
        var api = 'profile/transaction-report';
        var params = {
          from_date: _dateConverter(transactionStartDate),
          till_date: _dateConverter(transactionEndDate)
        };
        try {
          var response = yield (0, _Service.Service)(get, api, params);
          console.log(api, 'respone ::', response);
          if (response.status_code == 200) {
            _downloadFile(response.data.url, 2);
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
            _setLoader(2, false);
          }
        } catch (err) {
          setTransactionLoader(false);
        }
      });
      return _getTransactionReports2.apply(this, arguments);
    }
    ;
    function _getCapitalGainReports() {
      return _getCapitalGainReports2.apply(this, arguments);
    }
    function _getCapitalGainReports2() {
      _getCapitalGainReports2 = (0, _asyncToGenerator2.default)(function* () {
        setCgLoader(true);
        var get = false;
        var api = 'profile/capitalgain-report';
        var params = {
          from_date: _dateConverter(cgStartDate),
          till_date: _dateConverter(cgEndDate)
        };
        try {
          var response = yield (0, _Service.Service)(get, api, params);
          console.log('capital response....', response);
          if (response.status_code == 200) {
            if (response.data.url != null) {
              _downloadFile(response.data.url, 1);
            }
          } else {
            _reactNativeToastMessage.default.show({
              type: 'failure',
              text1: response.message
            });
            _setLoader(1, false);
          }
        } catch (err) {
          setCgLoader(false);
        }
      });
      return _getCapitalGainReports2.apply(this, arguments);
    }
    ;
    return (0, _jsxRuntime.jsxs)(_reactNative.SafeAreaView, {
      style: [_Theme.Styles.flexGrowOne, _Theme.Styles.backgroundColorWhite],
      children: [(0, _jsxRuntime.jsxs)(_reactNative.ScrollView, {
        showsVerticalScrollIndicator: false,
        keyboardShouldPersistTaps: 'always',
        bounces: false,
        contentContainerStyle: [_Theme.Styles.paddingHorizontal16],
        overScrollMode: 'never',
        children: [(0, _jsxRuntime.jsx)(_Header.CustomNavBar, {
          navigationEnabled: true,
          title: 'Reports'
        }), (0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: [_Theme.Styles.paddingTop16, _Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius16, _Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingBottom16, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorGreyishWhite, _Theme.Styles.boxShadow],
          children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight20, _Theme.Styles.colorBlackTheme],
            children: "Capital gain"
          }), (0, _jsxRuntime.jsx)(_FormElement.DateRangePicker, {
            startDate: cgStartDate,
            endDate: cgEndDate,
            onSetStartDate: _handleSetCGStartDate,
            onSetEndDate: _handleSetCGEndDate
          }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
            style: [_Theme.Styles.backgroundColorPrimary, _Theme.Styles.alignSelfFlexStart, _Theme.Styles.Width146, _Theme.Styles.height40, _Theme.Styles.center, _Theme.Styles.borderRadius10],
            activeOpacity: _Theme.CONSTANTS.activeOpacity,
            disabled: cgLoader,
            onPress: function onPress() {
              return _handleCg();
            },
            children: cgLoader == true ? (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
              color: _Theme.COLORS.WHITE,
              size: 'small'
            }) : (0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.fontSize16, _Theme.Styles.manropeBold, _Theme.Styles.lineHeight24, _Theme.Styles.colorWhite],
              children: "Download"
            })
          })]
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.paddingTop16],
          children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.paddingTop16, _Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius16, _Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingBottom16, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorGreyishWhite, _Theme.Styles.boxShadow],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight20, _Theme.Styles.colorBlackTheme],
              children: "Transaction"
            }), (0, _jsxRuntime.jsx)(_FormElement.DateRangePicker, {
              startDate: transactionStartDate,
              endDate: transactionEndDate,
              onSetStartDate: _handleSetTransactionStartDate,
              onSetEndDate: _handleSetTransactionEndDate
            }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
              style: [_Theme.Styles.backgroundColorPrimary, _Theme.Styles.alignSelfFlexStart, _Theme.Styles.Width146, _Theme.Styles.height40, _Theme.Styles.center, _Theme.Styles.borderRadius10],
              activeOpacity: _Theme.CONSTANTS.activeOpacity,
              disabled: transactionLoader,
              onPress: function onPress() {
                return _handleTransaction();
              },
              children: transactionLoader == true ? (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
                color: _Theme.COLORS.WHITE,
                size: 'small'
              }) : (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize16, _Theme.Styles.manropeBold, _Theme.Styles.lineHeight24, _Theme.Styles.colorWhite],
                children: "Download"
              })
            })]
          })
        }), (0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [_Theme.Styles.paddingTop16],
          children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
            style: [_Theme.Styles.paddingTop16, _Theme.Styles.backgroundColorWhite, _Theme.Styles.borderRadius16, _Theme.Styles.paddingHorizontal16, _Theme.Styles.paddingBottom16, _Theme.Styles.borderWidth1, _Theme.Styles.borderColorGreyishWhite, _Theme.Styles.boxShadow],
            children: [(0, _jsxRuntime.jsx)(_reactNative.Text, {
              style: [_Theme.Styles.manropeSemiBold, _Theme.Styles.fontSize16, _Theme.Styles.lineHeight20, _Theme.Styles.colorBlackTheme, _Theme.Styles.paddingBottom24],
              children: "Current holding report"
            }), (0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
              style: [_Theme.Styles.backgroundColorPrimary, _Theme.Styles.alignSelfFlexStart, _Theme.Styles.Width146, _Theme.Styles.height40, _Theme.Styles.center, _Theme.Styles.borderRadius10],
              activeOpacity: _Theme.CONSTANTS.activeOpacity,
              disabled: holdingsLoader,
              onPress: function onPress() {
                return _handleHolding();
              },
              children: holdingsLoader == true ? (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
                color: _Theme.COLORS.WHITE,
                size: 'small'
              }) : (0, _jsxRuntime.jsx)(_reactNative.Text, {
                style: [_Theme.Styles.fontSize16, _Theme.Styles.manropeBold, _Theme.Styles.lineHeight24, _Theme.Styles.colorWhite],
                children: "Download"
              })
            })]
          })
        })]
      }), (0, _jsxRuntime.jsx)(_Toast.ToastView, {})]
    });
  }
