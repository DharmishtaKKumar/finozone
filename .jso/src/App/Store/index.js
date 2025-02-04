  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.Store = undefined;
  var _redux = _$$_REQUIRE(_dependencyMap[1]);
  var _reduxSaga = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _index = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[3]));
  var _index2 = _$$_REQUIRE(_dependencyMap[4]);
  var sagaMiddleware = (0, _reduxSaga.default)();
  var middlewares = [sagaMiddleware];
  var Store = exports.Store = (0, _redux.createStore)(_index.default, _redux.applyMiddleware.apply(undefined, middlewares));
  sagaMiddleware.run(_index2.rootSaga);
