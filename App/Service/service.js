/*
 *   File : service.js
 *   Author URI : https://evoqins.com
 *   Description : Global function for API
 *   Integrations : axios, react-native-config
 *   Version : v1.1
 */

import Config from 'react-native-config';
import axios from 'axios';

import { Store } from '../Store';
import { log } from 'react-native-reanimated';

var service = async function (
  is_get,
  api,
  params,
  auth_token,
  // isV2,
) {
  if (auth_token == undefined) {
    auth_token = Store.getState().Reducer.USER_TOKEN;
  }
  console.log('auth_token', auth_token);

  try {
    // let BASE_URL = Config.API_URL;
    // console.log('isV2: ==> service', isV2);

    // if (isV2 === true) {
    //   // BASE_URL = BASE_URL.replace('/v1/', '/v2/');
    //       var API_URL = 'https://8mujunc8vf.execute-api.ap-south-1.amazonaws.com/mfnxt-staging/api/v1/customer/' + api;
    //   // console.log('API_URL |', BASE_URL);
    // }
    let BASE_URL = Config.API_URL;
    var API_URL = BASE_URL + api;
    // var API_URL = BASE_URL + api;
    console.log('API_URL ===>:', API_URL);

    if (is_get) {
      // get request
      return await await axios
        .get(API_URL, {
          headers: {
            Authorization: 'Bearer ' + auth_token,
            'Content-Type': 'application/json',
          },
        })
        .then(function (response) {
          // console.log('responseOnGet :: => ', {response});
          return response.data;
        })
        .catch(function (error) {
          // console.log(api + ' error |', error.response);
          if (error.response.data.status_code === 400) {
            return error.response.data;
          } else if (error.response.data.status_code === 401) {
            // sign out code goes here
            return error.response.data;
          } else if (error.response.data.status_code === 410) {
            return error.response.data;
          } else if (error.response.data.status_code === 422) {
            // sign out code goes here
            return error.response.data;
          } else if (error.response.data.status_code === 504) {
            // sign out code goes here
            return {
              status: 'error',
              message:
                'We are facing issues with our third-party service providers. Please try later.',
              data: null,
              status_code: 500,
            };
          } else if (error.response.data.status_code === 500) {
            return {
              status: 'error',
              message: error.response.data.message,
              data: null,
              status_code: 500,
            };
          } else {
            // request not found
            return {
              status: 'error',
              message:
                'We are facing a server outage error now. Please try later or contact our support team.',
              data: null,
              status_code: 500,
            };
          }
        });
    } else {
      // post method
      return await await axios
        .post(API_URL, params, {
          headers: {
            Authorization: 'bearer ' + auth_token,
            'Content-Type': 'application/json',
          },
        })
        .then(function (response) {
          // console.log('response in service |', response.data);
          return response.data;
        })
        .catch(function (error) {
          // console.log(api + ' error |', error.response.data);
          if (error.response.data.status_code === 400) {
            return error.response.data;
          } else if (error.response.data.status_code === 401) {
            // sign out code goes here
            return error.response.data;
          } else if (error.response.data.status_code === 410) {
            return error.response.data;
          } else if (error.response.data.status_code === 422) {
            // sign out code goes here
            return error.response.data;
          } else if (error.response.data.status_code === 504) {
            // sign out code goes here
            return {
              status: 'error',
              message:
                'We are facing issues with our third-party service providers. Please try again later.',
              data: null,
              status_code: 504,
            };
          } else if (error.response.data.status_code === 500) {
            return {
              status: 'error',
              message: error.response.data.message,
              data: null,
              status_code: 500,
            };
          } else {
            // request not found
            // console.log("err : ", error, API_URL)
            return {
              status: 'error',
              message:
                'We are facing a server outage error now. Please try later or contact our support team.',
              data: null,
              status_code: 500,
            };
          }
        });
    }
  } catch (err) {
    // console.log(api + ' Error in api outer catch ', err)
    return {
      status: false,
      message: 'Network error',
      status_code: 500,
    };
  }
};

module.exports = service;
