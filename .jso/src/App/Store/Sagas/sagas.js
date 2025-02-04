  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.watchAuth = watchAuth;
  exports.watchFundsFilter = watchFundsFilter;
  exports.watchGeneralData = watchGeneralData;
  exports.watchNotifStatus = watchNotifStatus;
  exports.watchRefreshToken = watchRefreshToken;
  exports.watchReset = watchReset;
  exports.watchSignupProgress = watchSignupProgress;
  exports.watchUser = watchUser;
  var _effects = _$$_REQUIRE(_dependencyMap[0]);
  function* _user(data) {
    try {
      yield (0, _effects.put)({
        type: 'USER',
        payload: data.payload
      });
    } catch (error) {}
  }
  function* _refreshToken(data) {
    try {
      yield (0, _effects.put)({
        type: 'UPDATE_REFRESH_TOKEN',
        payload: data.payload
      });
    } catch (error) {}
  }
  function* _auth(data) {
    try {
      yield (0, _effects.put)({
        type: 'AUTH',
        payload: data.payload
      });
    } catch (error) {}
  }
  function* _generalData(data) {
    try {
      yield (0, _effects.put)({
        type: 'UPDATE_GENERAL_DATA',
        payload: data.payload
      });
    } catch (error) {}
  }
  function* _signupProgress(data) {
    try {
      yield (0, _effects.put)({
        type: 'SIGNUP_PROGRESS_DATA',
        payload: data.payload
      });
    } catch (error) {}
  }
  function* _fundsFilter(data) {
    try {
      yield (0, _effects.put)({
        type: 'EXPLORE_FUNDS_FILTER',
        payload: data.payload
      });
    } catch (error) {}
  }
  function* _notificationStatus(data) {
    try {
      yield (0, _effects.put)({
        type: 'NOTIFICATION',
        payload: data.payload
      });
    } catch (error) {
      console.log(error);
    }
  }
  function* _resetData(data) {
    try {
      yield (0, _effects.put)({
        type: 'RESET',
        payload: data.payload
      });
    } catch (error) {}
  }
  function* watchUser() {
    yield (0, _effects.takeEvery)('USER_DATA', _user);
  }
  function* watchRefreshToken() {
    yield (0, _effects.takeEvery)('REFRESH_TOKEN', _refreshToken);
  }
  function* watchAuth() {
    yield (0, _effects.takeEvery)('USER_TOKEN', _auth);
  }
  function* watchGeneralData() {
    yield (0, _effects.takeEvery)('GENERAL_DATA', _generalData);
  }
  function* watchSignupProgress() {
    yield (0, _effects.takeEvery)('SIGNUP_PROGRESS', _signupProgress);
  }
  function* watchFundsFilter() {
    yield (0, _effects.takeEvery)('FUNDS_FILTER', _fundsFilter);
  }
  function* watchNotifStatus() {
    yield (0, _effects.takeEvery)('NOTIFICATION_COUNT', _notificationStatus);
  }
  function* watchReset() {
    yield (0, _effects.takeEvery)('RESET_DATA', _resetData);
  }
