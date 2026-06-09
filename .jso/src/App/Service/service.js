  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _reactNativeConfig = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _axios = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[3]));
  var _Store = _$$_REQUIRE(_dependencyMap[4]);
  var service = function () {
    var _ref = (0, _asyncToGenerator2.default)(function* (is_get, api, params, auth_token) {
      if (auth_token == undefined) {
        auth_token = _Store.Store.getState().Reducer.USER_TOKEN;
      }
      try {
        var BASE_URL = _reactNativeConfig.default.API_URL;
        API_URL = BASE_URL + api;
        if (is_get) {
          return yield yield _axios.default.get(API_URL, {
            headers: {
              Authorization: 'Bearer ' + auth_token,
              'Content-Type': 'application/json'
            }
          }).then(function (response) {
            return response.data;
          }).catch(function (error) {
            if (error.response.data.status_code === 400) {
              return error.response.data;
            } else if (error.response.data.status_code === 401) {
              return error.response.data;
            } else if (error.response.data.status_code === 410) {
              return error.response.data;
            } else if (error.response.data.status_code === 422) {
              return error.response.data;
            } else if (error.response.data.status_code === 504) {
              return {
                status: 'error',
                message: 'We are facing issues with our third-party service providers. Please try later.',
                data: null,
                status_code: 500
              };
            } else if (error.response.data.status_code === 500) {
              return {
                status: 'error',
                message: error.response.data.message,
                data: null,
                status_code: 500
              };
            } else {
              return {
                status: 'error',
                message: 'We are facing a server outage error now. Please try later or contact our support team.',
                data: null,
                status_code: 500
              };
            }
          });
        } else {
          return yield yield _axios.default.post(API_URL, params, {
            headers: {
              Authorization: 'bearer ' + auth_token,
              'Content-Type': 'application/json'
            }
          }).then(function (response) {
            return response.data;
          }).catch(function (error) {
            if (error.response.data.status_code === 400) {
              return error.response.data;
            } else if (error.response.data.status_code === 401) {
              return error.response.data;
            } else if (error.response.data.status_code === 410) {
              return error.response.data;
            } else if (error.response.data.status_code === 422) {
              return error.response.data;
            } else if (error.response.data.status_code === 504) {
              return {
                status: 'error',
                message: 'We are facing issues with our third-party service providers. Please try again later.',
                data: null,
                status_code: 504
              };
            } else if (error.response.data.status_code === 500) {
              return {
                status: 'error',
                message: error.response.data.message,
                data: null,
                status_code: 500
              };
            } else {
              return {
                status: 'error',
                message: 'We are facing a server outage error now. Please try later or contact our support team.',
                data: null,
                status_code: 500
              };
            }
          });
        }
      } catch (err) {
        return {
          status: false,
          message: 'Network error',
          status_code: 500
        };
      }
    });
    return function service(_x, _x2, _x3, _x4) {
      return _ref.apply(this, arguments);
    };
  }();
  module.exports = service;
