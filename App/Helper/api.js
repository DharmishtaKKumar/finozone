/*
 *   File : api.js
 *   Author URI : https://evoqins.com
 *   Description : file for repeated api calls
 *   Integrations : null
 *   Version : v1.1
 */

import { Service } from "../Service";
import { Store } from "../Store";

// api to get the general data
export async function _getGeneralData() {
    return new Promise(async (resolve, reject) => {

        let isGet = true;
        let api = 'general/get';

        try {
            var response = await Service(isGet, api);
            // console.log('api, get api  response |', JSON.stringify(response));
            if (response.status_code == 200) {
                Store.dispatch({ type: 'UPDATE_GENERAL_DATA', payload: response.data });
                resolve({ 'status': true, 'data': response.data });
            } else {
                resolve({ 'status': false, 'data': null });
            }
        } catch (err) {
            console.log(err);
            resolve({ 'status': false, 'data': null });
        }
    }
    )
}

// api for otp in investment
export async function _sendAuthenticationOtp(params) {
    return new Promise(async (resolve, reject) => {

        let api = 'consent/generate-2fa';
        let is_get = false;

        try {
            var response = await Service(is_get, api, params);
            // console.log('2fa otp response |', JSON.stringify(response));
            if (response.status_code == 200) {
                resolve({
                    'status': true,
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
                'status': false,
            });
        }
    });
}

// api to get the goal details
export async function _getGoalDetails(params) {
    return new Promise(async (resolve, reject) => {

        let api = 'goal/get';
        let isGet = false;

        try {
            var response = await Service(isGet, api, params);
            // console.log(api + ' response |', response);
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
}

// api to set the goal details
export async function _setGoalDetails(params) {
    return new Promise(async (resolve, reject) => {

        let api = 'goal/set';
        let isGet = false;

        try {
            var response = await Service(isGet, api, params);
            // console.log(api + ' response |', response);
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
}

// api to get the profile data
export async function _getProfile() {
    return new Promise(async (resolve, reject) => {

        let api = 'profile/v2/get';
        let isGet = true;
        let parameters = null;

        try {
            if (Store.getState().Reducer.USER_TOKEN == null) {
                resolve({
                    'status': false,
                });
                return;
            }
            var response = await Service(isGet, api, parameters);
            console.log(api, 'response:', JSON.stringify(response));
            
            if (response.status_code == 200) {
                await Store.dispatch({ type: 'USER', payload: response.data });
                resolve({
                    'status': true,
                });
            } else {
                if (response.status_code == 401 && Store.getState().Reducer.USER_TOKEN == null) {
                    // navigation.navigate('signIn')
                }
                // console.log('response fail  ||', JSON.stringify(response));
                // resolve({
                //     'status': false,
                // });
            }
        } catch (err) {
            console.log('profile err catch ||', err);
            resolve({
                'status': false,
            });
        }
    });
}

// api to get the signup progress data
export async function _getSignupProgress() {
    return new Promise(async (resolve, reject) => {

        let api = 'profile/v2/signup-progress';
        let isGet = true;
        let parameters = null;

        try {
            var response = await Service(isGet, api, parameters);
            console.log(api + ' response |', JSON.stringify(response));
            if (response.status_code == 200) {
                Store.dispatch({ type: 'SIGNUP_PROGRESS_DATA', payload: response.data });
                resolve({
                    'status': true,
                });
            } else {
                resolve({
                    'status': false,
                });
            }
        } catch (err) {
            console.log(err);
            resolve({
                'status': false,
            });
        }
    });
}

// get notification count 
export async function _getNotificationCount() {
    return new Promise(async (resolve, reject) => {
        let get = true;
        let api = 'notification/count';
        let params = null;

        try {

            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                console.log(api, 'response ::', JSON.stringify(response));
                let count = response.data.notification_count;
                resolve({ count: count, status: 'true' })
                Store.dispatch({ type: 'NOTIFICATION', payload: count });
            } else {
                resolve({
                    'status': 'error'
                });
            }
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            resolve({ 'status': 'error' });
        }
    });
}

// function to check the kyc status
export const _checkKycStatus = async () => {
    let api = 'home/get';
    let is_get = true;
    let params = null;

    let kyc_status = 1;
    try {
        var response = await Service(is_get, api, params);
        console.log(api,'response:::', response);

        if (response.status_code == 200) {
            let kyc = response.data.kyc;
            let status = kyc.status;

            if (status == 5 || status == 4) {                           // 'ACCOUNT_CREATED', 'INVESTED'
                kyc_status = 3;
            } else if (status == 3) {                                   //'SUBMITTED' 
                kyc_status = 2;
            } else if (status == 2 || status == 1 || status == 0) {     //'YET_TO_START', 'PENDING', 'KYC_REJECTED' 
                kyc_status = 1;
            }
        }
    } catch (error) {
        console.log(api, 'error |', error);
    }
    return kyc_status;
}