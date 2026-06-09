  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var _redux = _$$_REQUIRE(_dependencyMap[1]);
  var _reducer = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var rootReducer = (0, _redux.combineReducers)({
    Reducer: _reducer.default
  });
  var _default = exports.default = rootReducer;
