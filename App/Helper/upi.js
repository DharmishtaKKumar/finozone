/*
 *   File : upi.js
 *   Author URI : https://evoqins.com
 *   Description : UPI intent helpers (installed-app detection + app launch)
 *   Integrations : null
 *   Version : v1.1
 */

import { NativeModules, Platform } from 'react-native';

const { UpiIntent } = NativeModules;

// Query the device for UPI apps that can actually handle a UPI intent so
// callers don't render rows for apps that aren't installed / set up.
// Android returns a JSON string; iOS returns an array of URL schemes.
export async function _getInstalledUpiApps() {
  try {
    const result = await UpiIntent.getInstalledUpiApps();
    const packages = Platform.OS === 'android'
      ? (typeof result === 'string' ? JSON.parse(result) : (result || []))
      : (result || []);
    return Array.isArray(packages) ? packages : [];
  } catch (e) {
    console.warn('Error fetching installed UPI apps:', e);
    return [];
  }
}

// Launch a UPI app with the given payment/mandate URI. Returns true if the
// launch succeeded, false otherwise (e.g. selected UPI app not installed on
// the device). Callers are expected to check the result and surface a
// user-visible toast / route reset on failure — don't leave the user on the
// UPI loader.
export async function _launchUpiApp(uri, pkg) {
  try {
    const response = await UpiIntent.launchApp(uri, pkg);
    console.log('UPI launchApp response:', response);
    return true;
  } catch (e) {
    console.warn('Error launching UPI:', e);
    return false;
  }
}
