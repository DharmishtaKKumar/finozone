/*
 *   File : reducer.js
 *   Author URI : https://evoqins.com
 *   Description : reducers
 *   Integrations : null
 *   Version : v1.1
 */


//initial states
const initialState = {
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
}

// reducers
const Reducer = (state = initialState, action) => {
    switch (action.type) {
        case 'USER': {
            return {
                ...state,
                USER_DATA: action.payload
            };
        }
        case 'UPDATE_REFRESH_TOKEN': {
            return {
                ...state,
                REFRESH_TOKEN: action.payload
            }
        }
        case 'AUTH': {
            return {
                ...state,
                USER_TOKEN: action.payload
            }
        }
        case 'UPDATE_GENERAL_DATA': {
            return {
                ...state,
                GENERAL_DATA: action.payload
            }
        }
        case 'SIGNUP_PROGRESS_DATA': {
            return {
                ...state,
                SIGNUP_PROGRESS: action.payload
            }
        }
        case 'EXPLORE_FUNDS_FILTER': {
            return {
                ...state,
                FUNDS_FILTER: action.payload
            }
        }
        case 'NOTIFICATION': {
            return {
                ...state,
                NOTIFICATION_COUNT: action.payload
            };
        }
        case 'RESET': {
            return {
                ...state,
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
            }
        }
        default: {
            return state;
        }
    }
}

export default Reducer;