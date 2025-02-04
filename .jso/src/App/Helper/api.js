  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports._checkKycStatus = undefined;
  exports._getGeneralData = _getGeneralData;
  exports._getGoalDetails = _getGoalDetails;
  exports._getNotificationCount = _getNotificationCount;
  exports._getProfile = _getProfile;
  exports._getSignupProgress = _getSignupProgress;
  exports._sendAuthenticationOtp = _sendAuthenticationOtp;
  exports._setGoalDetails = _setGoalDetails;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _Service = _$$_REQUIRE(_dependencyMap[2]);
  var _Store = _$$_REQUIRE(_dependencyMap[3]);
  function _getGeneralData() {
    return _getGeneralData2.apply(this, arguments);
  }
  function _getGeneralData2() {
    _getGeneralData2 = (0, _asyncToGenerator2.default)(function* () {
      return new Promise(function () {
        var _ref2 = (0, _asyncToGenerator2.default)(function* (resolve, reject) {
          var isGet = true;
          var api = 'general/get';
          try {
            var response = yield (0, _Service.Service)(isGet, api);
            if (response.status_code == 200) {
              _Store.Store.dispatch({
                type: 'UPDATE_GENERAL_DATA',
                payload: response.data
              });
              resolve({
                'status': true,
                'data': response.data
              });
            } else {
              resolve({
                'status': false,
                'data': null
              });
            }
          } catch (err) {
            console.log(err);
            resolve({
              'status': false,
              'data': null
            });
          }
        });
        return function (_x4, _x5) {
          return _ref2.apply(this, arguments);
        };
      }());
    });
    return _getGeneralData2.apply(this, arguments);
  }
  function _sendAuthenticationOtp(_x) {
    return _sendAuthenticationOtp2.apply(this, arguments);
  }
  function _sendAuthenticationOtp2() {
    _sendAuthenticationOtp2 = (0, _asyncToGenerator2.default)(function* (params) {
      return new Promise(function () {
        var _ref3 = (0, _asyncToGenerator2.default)(function* (resolve, reject) {
          var api = 'consent/generate-2fa';
          var is_get = false;
          try {
            var response = yield (0, _Service.Service)(is_get, api, params);
            if (response.status_code == 200) {
              resolve({
                'status': true
              });
            } else {
              resolve({
                'status': false,
                'message': response.message
              });
            }
          } catch (err) {
            console.log(err);
            resolve({
              'status': false
            });
          }
        });
        return function (_x6, _x7) {
          return _ref3.apply(this, arguments);
        };
      }());
    });
    return _sendAuthenticationOtp2.apply(this, arguments);
  }
  function _getGoalDetails(_x2) {
    return _getGoalDetails2.apply(this, arguments);
  }
  function _getGoalDetails2() {
    _getGoalDetails2 = (0, _asyncToGenerator2.default)(function* (params) {
      return new Promise(function () {
        var _ref4 = (0, _asyncToGenerator2.default)(function* (resolve, reject) {
          var api = 'goal/get';
          var isGet = false;
          try {
            var response = yield (0, _Service.Service)(isGet, api, params);
            if (response.status_code == 200) {
              resolve({
                'status': true,
                'data': response.data
              });
            } else {
              resolve({
                'status': false,
                'data': response.message
              });
            }
          } catch (err) {
            console.log(err);
            resolve({
              'status': false,
              'data': response.message
            });
          }
        });
        return function (_x8, _x9) {
          return _ref4.apply(this, arguments);
        };
      }());
    });
    return _getGoalDetails2.apply(this, arguments);
  }
  function _setGoalDetails(_x3) {
    return _setGoalDetails2.apply(this, arguments);
  }
  function _setGoalDetails2() {
    _setGoalDetails2 = (0, _asyncToGenerator2.default)(function* (params) {
      return new Promise(function () {
        var _ref5 = (0, _asyncToGenerator2.default)(function* (resolve, reject) {
          var api = 'goal/set';
          var isGet = false;
          try {
            var response = yield (0, _Service.Service)(isGet, api, params);
            if (response.status_code == 200) {
              resolve({
                'status': true,
                'data': response.data
              });
            } else {
              resolve({
                'status': false,
                'data': response.message
              });
            }
          } catch (err) {
            console.log(err);
            resolve({
              'status': false,
              'data': response.message
            });
          }
        });
        return function (_x10, _x11) {
          return _ref5.apply(this, arguments);
        };
      }());
    });
    return _setGoalDetails2.apply(this, arguments);
  }
  function _getProfile() {
    return _getProfile2.apply(this, arguments);
  }
  function _getProfile2() {
    _getProfile2 = (0, _asyncToGenerator2.default)(function* () {
      return new Promise(function () {
        var _ref6 = (0, _asyncToGenerator2.default)(function* (resolve, reject) {
          var api = 'profile/get';
          var isGet = true;
          var parameters = null;
          try {
            if (_Store.Store.getState().Reducer.USER_TOKEN == null) {
              resolve({
                'status': false
              });
              return;
            }
            var response = yield (0, _Service.Service)(isGet, api, parameters);
            if (response.status_code == 200) {
              yield _Store.Store.dispatch({
                type: 'USER',
                payload: response.data
              });
              resolve({
                'status': true
              });
            } else {
              if (response.status_code == 401 && _Store.Store.getState().Reducer.USER_TOKEN == null) {}
            }
          } catch (err) {
            console.log('profile err catch ||', err);
            resolve({
              'status': false
            });
          }
        });
        return function (_x12, _x13) {
          return _ref6.apply(this, arguments);
        };
      }());
    });
    return _getProfile2.apply(this, arguments);
  }
  function _getSignupProgress() {
    return _getSignupProgress2.apply(this, arguments);
  }
  function _getSignupProgress2() {
    _getSignupProgress2 = (0, _asyncToGenerator2.default)(function* () {
      return new Promise(function () {
        var _ref7 = (0, _asyncToGenerator2.default)(function* (resolve, reject) {
          var api = 'profile/signup-progress';
          var isGet = true;
          var parameters = null;
          try {
            var response = yield (0, _Service.Service)(isGet, api, parameters);
            console.log("profile/signup-progress response |", JSON.stringify(response));
            if (response.status_code == 200) {
              _Store.Store.dispatch({
                type: 'SIGNUP_PROGRESS_DATA',
                payload: response.data
              });
              resolve({
                'status': true
              });
            } else {
              resolve({
                'status': false
              });
            }
          } catch (err) {
            console.log(err);
            resolve({
              'status': false
            });
          }
        });
        return function (_x14, _x15) {
          return _ref7.apply(this, arguments);
        };
      }());
    });
    return _getSignupProgress2.apply(this, arguments);
  }
  function _getNotificationCount() {
    return _getNotificationCount2.apply(this, arguments);
  }
  function _getNotificationCount2() {
    _getNotificationCount2 = (0, _asyncToGenerator2.default)(function* () {
      return new Promise(function () {
        var _ref8 = (0, _asyncToGenerator2.default)(function* (resolve, reject) {
          var get = true;
          var api = 'notification/count';
          var params = null;
          try {
            var response = yield (0, _Service.Service)(get, api, params);
            if (response.status_code == 200) {
              console.log(api, 'response ::', JSON.stringify(response));
              var count = response.data.notification_count;
              resolve({
                count: count,
                status: 'true'
              });
              _Store.Store.dispatch({
                type: 'NOTIFICATION',
                payload: count
              });
            } else {
              resolve({
                'status': 'error'
              });
            }
          } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            resolve({
              'status': 'error'
            });
          }
        });
        return function (_x16, _x17) {
          return _ref8.apply(this, arguments);
        };
      }());
    });
    return _getNotificationCount2.apply(this, arguments);
  }
  var _checkKycStatus = exports._checkKycStatus = function () {
    var _ref = (0, _asyncToGenerator2.default)(function* () {
      var api = 'home/get';
      var is_get = true;
      var params = null;
      var kyc_status = 1;
      try {
        var response = yield (0, _Service.Service)(is_get, api, params);
        console.log('response:::', response);
        if (response.status_code == 200) {
          var kyc = response.data.kyc;
          var status = kyc.status;
          if (status == 5 || status == 4) {
            kyc_status = 3;
          } else if (status == 3) {
            kyc_status = 2;
          } else if (status == 2 || status == 1 || status == 0) {
            kyc_status = 1;
          }
        }
      } catch (error) {
        console.log(api, 'error |', error);
      }
      return kyc_status;
    });
    return function _checkKycStatus() {
      return _ref.apply(this, arguments);
    };
  }();
