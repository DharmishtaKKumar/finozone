  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _axios = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var awsService = function () {
    var _ref = (0, _asyncToGenerator2.default)(function* (params, file, url) {
      try {
        var AWS_BASE_URL = url;
        var FormData = _$$_REQUIRE(_dependencyMap[3]);
        var formData = new FormData();
        Object.entries(params).map(function (item) {
          formData.append(item[0], item[1]);
        });
        formData.append('file', {
          uri: file.uri,
          type: file.type,
          name: file.name
        });
        formData.append('Content-Type', file.type);
        var config = {
          method: 'post',
          url: AWS_BASE_URL,
          headers: {
            'Content-Type': 'multipart/form-data',
            'Accept': "application/json"
          },
          data: formData,
          transformRequest: function transformRequest(formData) {
            return formData;
          }
        };
        return yield yield (0, _axios.default)(config).then(function (response) {
          return {
            status: 'ok'
          };
        }).catch(function (error) {
          console.log("AWS ERR: ", error);
          return {
            status: false,
            message: 'We are facing issues with our third-party service providers. Please try later.'
          };
        });
      } catch (err) {
        console.log('Error in aws api outer catch ', err);
        return {
          status: false,
          message: 'We are facing issues with our third-party service providers. Please try later.'
        };
      }
    });
    return function awsService(_x, _x2, _x3) {
      return _ref.apply(this, arguments);
    };
  }();
  module.exports = awsService;
