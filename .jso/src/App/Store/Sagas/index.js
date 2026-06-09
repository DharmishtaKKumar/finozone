  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.rootSaga = rootSaga;
  var _effects = _$$_REQUIRE(_dependencyMap[0]);
  var _sagas = _$$_REQUIRE(_dependencyMap[1]);
  function* rootSaga() {
    yield (0, _effects.all)([(0, _effects.fork)(_sagas.watchUser), (0, _effects.fork)(_sagas.watchRefreshToken), (0, _effects.fork)(_sagas.watchAuth), (0, _effects.fork)(_sagas.watchGeneralData), (0, _effects.fork)(_sagas.watchSignupProgress), (0, _effects.fork)(_sagas.watchFundsFilter), (0, _effects.fork)(_sagas.watchReset)]);
  }
  ;
