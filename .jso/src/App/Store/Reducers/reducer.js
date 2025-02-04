  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var initialState = {
    USER_DATA: {},
    REFRESH_TOKEN: null,
    USER_TOKEN: null,
    SIGNUP_PROGRESS: {},
    NOTIFICATION_COUNT: null,
    GENERAL_DATA: {},
    FUNDS_FILTER: {
      category_code: [null],
      amc_code: [null]
    }
  };
  var Reducer = function Reducer() {
    var state = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : initialState;
    var action = arguments.length > 1 ? arguments[1] : undefined;
    switch (action.type) {
      case 'USER':
        {
          return Object.assign({}, state, {
            USER_DATA: action.payload
          });
        }
      case 'UPDATE_REFRESH_TOKEN':
        {
          return Object.assign({}, state, {
            REFRESH_TOKEN: action.payload
          });
        }
      case 'AUTH':
        {
          return Object.assign({}, state, {
            USER_TOKEN: action.payload
          });
        }
      case 'UPDATE_GENERAL_DATA':
        {
          return Object.assign({}, state, {
            GENERAL_DATA: action.payload
          });
        }
      case 'SIGNUP_PROGRESS_DATA':
        {
          return Object.assign({}, state, {
            SIGNUP_PROGRESS: action.payload
          });
        }
      case 'EXPLORE_FUNDS_FILTER':
        {
          return Object.assign({}, state, {
            FUNDS_FILTER: action.payload
          });
        }
      case 'NOTIFICATION':
        {
          return Object.assign({}, state, {
            NOTIFICATION_COUNT: action.payload
          });
        }
      case 'RESET':
        {
          return Object.assign({}, state, {
            USER_DATA: {},
            REFRESH_TOKEN: null,
            USER_TOKEN: null,
            SIGNUP_PROGRESS: {},
            NOTIFICATION_COUNT: null,
            GENERAL_DATA: {},
            FUNDS_FILTER: {
              category_code: [null],
              amc_code: [null]
            }
          });
        }
      default:
        {
          return state;
        }
    }
  };
  var _default = exports.default = Reducer;
