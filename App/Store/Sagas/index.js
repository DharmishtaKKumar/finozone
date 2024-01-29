/*
 *   File : index.js
 *   Author URI : https://evoqins.com
 *   Description : index file for sagas
 *   Integrations : redux-saga/effects
 *   Version : v1.1
 */

import { all, fork } from 'redux-saga/effects';

// manual imports
import { watchUser, watchAuth, watchRefreshToken, watchGeneralData, watchSignupProgress, watchFundsFilter, watchReset } from './sagas';

// combining all sagas to rootSaga
export function* rootSaga() {
    yield all([
        fork(watchUser),
        fork(watchRefreshToken),
        fork(watchAuth),
        fork(watchGeneralData),
        fork(watchSignupProgress),
        fork(watchFundsFilter),
        fork(watchReset),
    ]);
};
