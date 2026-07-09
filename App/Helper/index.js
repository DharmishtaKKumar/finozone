/*
 *   File : index.js
 *   Author URI : https://evoqins.com
 *   Description : index for helper functions
 *   Integrations : null
 *   Version : v1.1
 */

import { _formatToRupees, _amountInWords, _getAge } from "./converter";
import { _getFinvestoReturns, _getFdReturns, _getCorpus } from './returns';
import { _getGoalDetails, _setGoalDetails, _getProfile, _sendAuthenticationOtp, _getSignupProgress, _getGeneralData, _checkKycStatus } from './api';
import { _getInstalledUpiApps, _launchUpiApp } from './upi';

export { _getProfile, _getSignupProgress, _formatToRupees, _amountInWords, _getAge, _getFinvestoReturns,
        _getFdReturns, _getCorpus, _getGoalDetails, _setGoalDetails, _sendAuthenticationOtp, _getGeneralData, _checkKycStatus,
        _getInstalledUpiApps, _launchUpiApp };