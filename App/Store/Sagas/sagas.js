/*
 *   File : sagas.js
 *   Author URI : https://evoqins.com
 *   Description : sagas
 *   Integrations : redux-saga/effects
 *   Version : v1.1
 */

import { takeEvery, put } from 'redux-saga/effects';

function* _user(data) {
    try {
        yield put({
            type: 'USER',
            payload: data.payload
        })
    } catch (error) {
        // console.log(error);
    }
}

function* _refreshToken(data) {
    try {
        yield put({
            type: 'UPDATE_REFRESH_TOKEN',
            payload: data.payload
        })
    } catch (error) {
        // console.log(error);
    }
}

function* _auth(data) {
    try {
        yield put({
            type: 'AUTH',
            payload: data.payload
        })
    } catch (error) {
        // console.log(error);
    }
}

function* _generalData(data) {
    try {
        yield put({
            type: 'UPDATE_GENERAL_DATA',
            payload: data.payload
        })
    } catch (error) {
        // console.log(error);
    }
}

function* _signupProgress(data) {
    try {
        yield put({
            type: 'SIGNUP_PROGRESS_DATA',
            payload: data.payload
        })
    } catch (error) {
        // console.log(error);
    }
}

function* _fundsFilter(data) {
    try {
        yield put({
            type: 'EXPLORE_FUNDS_FILTER',
            payload: data.payload
        })
    } catch (error) {
        // console.log(error);
    }
}
// get notification count
function* _notificationStatus(data) {
    try {
        //Dispatch Action To Redux Store
        yield put({
            type: 'NOTIFICATION',
            payload: data.payload,
        });
    }
    catch (error) {
        console.log(error);
    }
}

function* _resetData(data) {
    try {
        yield put({
            type: 'RESET',
            payload: data.payload
        })
    } catch (error) {
        // console.log(error);
    }
}

// Generator: Watch profile
export function* watchUser() {
    // Take Every Action
    yield takeEvery('USER_DATA', _user);
}

// Generator: Watch refresh token
export function* watchRefreshToken() {
    yield takeEvery('REFRESH_TOKEN', _refreshToken);
}

// Generator: Watch auth
export function* watchAuth() {
    yield takeEvery('USER_TOKEN', _auth);
}

// Generator: Watch general data
export function* watchGeneralData() {
    yield takeEvery('GENERAL_DATA', _generalData);
}

// Generator: Watch signup progress
export function* watchSignupProgress() {
    yield takeEvery('SIGNUP_PROGRESS', _signupProgress);
}

// Generator: Watch funds filter
export function* watchFundsFilter() {
    yield takeEvery('FUNDS_FILTER', _fundsFilter);
}

// Generator: Watch notifStatus
export function* watchNotifStatus() {
    // Take Every Action
    yield takeEvery('NOTIFICATION_COUNT', _notificationStatus);
}

// Generator: to reset
export function* watchReset() {
    yield takeEvery('RESET_DATA', _resetData);
}