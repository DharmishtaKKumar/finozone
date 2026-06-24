/*
 *   File : reports.js
 *   Author URI : https://evoqins.com
 *   Description : reports screen
 *   Integrations : ReactNativeBlobUtil, react-native-toast-message, react-native-permissions
 *   Version : v1.1
 */

import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Platform,
  PermissionsAndroid,
  Linking,
} from 'react-native';
import ReactNativeBlobUtil from 'react-native-blob-util';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import {PERMISSIONS, request} from 'react-native-permissions';
import DeviceInfo from 'react-native-device-info';

// manual imports
import {Styles, CONSTANTS, COLORS} from '../../../Theme';
import {CustomNavBar} from '../../Components/Header';
import {DateRangePicker} from '../../Components/FormElement';
import {Service} from '../../../Service';

export default function Reports() {
  // useNavigation
  const navigation = useNavigation();

  // useState variables
  const [cgStartDate, setCgStartDate] = useState('');
  const [cgEndDate, setCgEndtDate] = useState('');
  const [transactionStartDate, setTransactionStartDate] = useState('');
  const [transactionEndDate, setTransactionEndDate] = useState('');
  const [loader, setLoader] = useState(false);
  const [cgLoader, setCgLoader] = useState(false);
  const [transactionLoader, setTransactionLoader] = useState(false);
  const [holdingsLoader, setHoldingsLoader] = useState(false);
  // view loaders (in-app report preview)
  const [cgViewLoader, setCgViewLoader] = useState(false);
  const [transactionViewLoader, setTransactionViewLoader] = useState(false);
  const [holdingsViewLoader, setHoldingsViewLoader] = useState(false);

  // handle cg startDate
  const _handleSetCGStartDate = start_date => {
    setCgStartDate(start_date);
  };

  // handle cg endDate
  const _handleSetCGEndDate = end_date => {
    setCgEndtDate(end_date);
  };

  // handle transaction StartDate
  const _handleSetTransactionStartDate = start_date => {
    setTransactionStartDate(start_date);
  };

  // handle transaction EndDate
  const _handleSetTransactionEndDate = end_date => {
    setTransactionEndDate(end_date);
  };

  // change date format from DD-MM-YYYY to YYYY-MM-DD
  function _dateConverter(val) {
    let date = val;
    date = date.split('-').reverse().join('-');
    return date;
  }

  // handling the validation of date
  function _validateFields(startDate, endDate) {
    const start_date = new Date(startDate);
    const end_date = new Date(endDate);
    // console.log('dates |', start_date, end_date, start_date > end_date);
    if (start_date > end_date) {
      Toast.show({
        type: 'failure',
        text1: 'Start date should be greater than end date',
      });
      return false;
    }

    return true;
  }

  // validating the captain gain report
  function _handleCg(action = 'download') {
    if (cgStartDate.length == 0) {
      Toast.show({type: 'failure', text1: 'Start date should not be empty'});
      return;
    }
    if (cgEndDate.length == 0) {
      Toast.show({type: 'failure', text1: 'End date should not be empty'});
      return;
    }
    let valid = _validateFields(cgStartDate, cgEndDate);
    if (valid) {
      action == 'view' ? _getCapitalGainReportView() : _getCapitalGainReports();
    }
  }

  // validating the transaction report
  function _handleTransaction(action = 'download') {
    if (transactionStartDate.length == 0) {
      Toast.show({type: 'failure', text1: 'Start date should not be empty'});
      return;
    }
    if (transactionEndDate.length == 0) {
      Toast.show({type: 'failure', text1: 'End date should not be empty'});
      return;
    }
    let valid = _validateFields(transactionStartDate, transactionEndDate);
    if (valid) {
      action == 'view'
        ? _getTransactionReportView()
        : _getTransactionReports();
    }
  }

  // validating the current holding report
  function _handleHolding(action = 'download') {
    action == 'view' ? _getHoldingReportView() : _getHoldingReports();
  }

  // common function to handle loaders
  const _setLoader = (type, status) => {
    if (type == 1) {
      setCgLoader(status);
      setCgStartDate('');
      setCgEndtDate('');
    } else if (type == 2) {
      setTransactionLoader(status);
      setTransactionStartDate('');
      setTransactionEndDate('');
    } else if (type == 3) {
      setHoldingsLoader(status);
    }
  };

  // permission check
  const _checkPermission = async type => {
    let deviceVersion = DeviceInfo.getSystemVersion();
    let permission_check = await PermissionsAndroid.check(
      PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
    );
    if (deviceVersion >= 11) {
      granted = PermissionsAndroid.RESULTS.GRANTED;
    } else {
      if (permission_check == false) {
        return _requestPermission(type);
      } else {
        return true;
      }
    }
  };

  // request permission
  const _requestPermission = async type => {
    let permission_request = await request(
      PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE,
    );
    if (
      permission_request == 'granted' ||
      permission_request == 'unavailable'
    ) {
      return true;
    } else {
      _setLoader(type, false);
      Toast.show({type: 'failure', text1: 'Please allow storage permission'});
      return false;
    }
  };

  // downloading the file from url
  async function _downloadFile(file_url, type) {
    const {config, fs} = ReactNativeBlobUtil;

    let fileName = file_url
      .substring(file_url.lastIndexOf('/') + 1, file_url.length)
      .split('?')[0]
      .trim(); //get file name from link
    if (!fileName) {
      fileName = `report_${type}.pdf`;
    }

    console.log('[report] download start', {type, file_url, fileName});

    try {
      if (Platform.OS === 'ios') {
        // Download the file to DocumentDir, then hand it to the iOS document
        // previewer (Quick Look) which offers "Save to Files" / "Open in…".
        // NOTE: do NOT switch to ReactNativeBlobUtil.ios.openDocument — it
        // hangs on presigned URLs (see commit f33d393).
        try {
          const res = await config({
            fileCache: true,
            appendExt: 'pdf',
            path: fs.dirs.DocumentDir + '/' + fileName,
          }).fetch('GET', file_url);
          await ReactNativeBlobUtil.ios.previewDocument(res.path());
          console.log('[report] iOS previewDocument', {path: res.path()});
        } catch (iosErr) {
          // Fall back to handing the URL to the OS if the blob download fails.
          console.log('[report] iOS blob download error, falling back to Linking', iosErr);
          const opened = await Linking.openURL(file_url)
            .then(() => true)
            .catch(e => {
              console.log('[report] iOS Linking.openURL error', e);
              return false;
            });
          if (!opened) {
            Toast.show({type: 'failure', text1: 'Unable to open report'});
          }
        }
      } else {
        // Android 10+ scoped storage: do NOT hand DownloadManager a public
        // file:// `path` (setDestinationUri throws -> "Download failed").
        // storeInDownloads -> setDestinationInExternalPublicDir(DIRECTORY_DOWNLOADS),
        // the API that actually works under scoped storage.
        const ext = (fileName.split('.').pop() || 'xlsx').toLowerCase();
        const mime =
          ext === 'pdf'
            ? 'application/pdf'
            : ext === 'xlsx'
            ? 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
            : '*/*';
        await config({
          fileCache: true,
          appendExt: ext,
          addAndroidDownloads: {
            useDownloadManager: true,
            storeInDownloads: true,
            title: fileName,
            description: 'Downloading report',
            mime,
            notification: true,
            mediaScannable: true,
          },
        }).fetch('GET', file_url);
        Toast.show({type: 'success', text1: 'File downloaded'});
      }
    } catch (err) {
      console.log('[report] download error', err);
      Toast.show({type: 'failure', text1: 'Download failed'});
    } finally {
      // Always stop the spinner, regardless of where it failed.
      _setLoader(type, false);
    }
  }

  // API - Get holding reports
  async function _getHoldingReports() {
    setHoldingsLoader(true);
    let get = true;
    let api = 'profile/holdings-report';
    // let isV2 = true;
    let params = null;

    try {
      let response = await Service(get, api, params);
      console.log(api, 'respone ::', response, params);
      if (response.status_code == 200) {
        _downloadFile(response.data.url, 3);
      } else {
        Toast.show({type: 'failure', text1: response.message});
        _setLoader(3, false);
      }
    } catch (err) {
      // console.log('err', err);
      setHoldingsLoader(false);
    }
  }

  // API - Get transaction report
  async function _getTransactionReports() {
    setTransactionLoader(true);
    let get = false;
    let api = 'profile/transaction-report';
    // let isV2 = true;
    let params = {
      from_date: _dateConverter(transactionStartDate),
      till_date: _dateConverter(transactionEndDate),
    };

    try {
      let response = await Service(get, api, params);
      console.log(api, 'respone ::', response);

      if (response.status_code == 200) {
        _downloadFile(response.data.url, 2);
      } else {
        Toast.show({type: 'failure', text1: response.message});
        _setLoader(2, false);
      }
    } catch (err) {
      // console.log('err', err);
      setTransactionLoader(false);
    }
  }

  // API - Get Capital_gain Report
  async function _getCapitalGainReports() {
    setCgLoader(true);
    let get = false;
    let api = 'profile/capitalgain-report';
    // let isV2 = true;
    let params = {
      from_date: _dateConverter(cgStartDate),
      till_date: _dateConverter(cgEndDate),
    };

    try {
      let response = await Service(get, api, params);
      console.log(api,'response', response, params);

      if (response.status_code == 200) {
        if (response.data.url != null) {
          _downloadFile(response.data.url, 1);
        } else {
          console.log('[report] capital gain: no url in response', response.data);
          Toast.show({type: 'failure', text1: 'Report not available'});
          _setLoader(1, false);
        }
      } else {
        Toast.show({type: 'failure', text1: response.message});
        _setLoader(1, false);
      }
    } catch (err) {
      // console.log('err', err);
      setCgLoader(false);
    }
  }

  // open the fetched HTML report inside the app
  const _openReport = (title, html) => {
    navigation.navigate('report-view', {title: title, html: html});
  };

  // common handler for the *-report-view endpoints.
  // on success the Service returns the raw HTML string; on error an object with message.
  function _handleViewResponse(response, title) {
    if (typeof response === 'string' && response.trim().length > 0) {
      _openReport(title, response);
    } else {
      Toast.show({
        type: 'failure',
        text1: response?.message || 'Unable to load report',
      });
    }
  }

  // API - View capital gain report (in-app HTML preview)
  async function _getCapitalGainReportView() {
    setCgViewLoader(true);
    let get = false;
    let api = 'profile/capitalgain-report-view';
    let params = {
      from_date: _dateConverter(cgStartDate),
      till_date: _dateConverter(cgEndDate),
    };

    try {
      let response = await Service(get, api, params);
      _handleViewResponse(response, 'Capital gain');
    } catch (err) {
      // console.log('err', err);
    } finally {
      setCgViewLoader(false);
    }
  }

  // API - View transaction report (in-app HTML preview)
  async function _getTransactionReportView() {
    setTransactionViewLoader(true);
    let get = false;
    let api = 'profile/transaction-report-view';
    let params = {
      from_date: _dateConverter(transactionStartDate),
      till_date: _dateConverter(transactionEndDate),
    };

    try {
      let response = await Service(get, api, params);
      _handleViewResponse(response, 'Transaction');
    } catch (err) {
      // console.log('err', err);
    } finally {
      setTransactionViewLoader(false);
    }
  }

  // API - View current holding report (in-app HTML preview)
  async function _getHoldingReportView() {
    setHoldingsViewLoader(true);
    let get = true;
    let api = 'profile/holdings-report-view';
    let params = null;

    try {
      let response = await Service(get, api, params);
      _handleViewResponse(response, 'Current holding report');
    } catch (err) {
      // console.log('err', err);
    } finally {
      setHoldingsViewLoader(false);
    }
  }

  return (
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
      edges={CONSTANTS.edges}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        contentContainerStyle={[Styles.paddingHorizontal16]}
        overScrollMode={'never'}>
        {/* custom navbar */}
        <CustomNavBar navigationEnabled={true} title={'Reports'} />

        {/* capital gain card */}
        <View
          style={[
            Styles.paddingTop16,
            Styles.backgroundColorWhite,
            Styles.borderRadius16,
            Styles.paddingHorizontal16,
            Styles.paddingBottom16,
            Styles.borderWidth1,
            Styles.borderColorGreyishWhite,
            Styles.boxShadow,
          ]}>
          <Text
            style={[
              Styles.manropeSemiBold,
              Styles.fontSize16,
              Styles.lineHeight20,
              Styles.colorBlackTheme,
            ]}>
            Capital gain
          </Text>
          <DateRangePicker
            startDate={cgStartDate}
            endDate={cgEndDate}
            onSetStartDate={_handleSetCGStartDate}
            onSetEndDate={_handleSetCGEndDate}
          />

          {/* action buttons for capital gain */}
          <View style={[Styles.row]}>
            {/* view button */}
            <TouchableOpacity
              style={[
                Styles.flexOne,
                Styles.backgroundColorWhite,
                Styles.borderWidth1,
                Styles.borderColorPrimary,
                Styles.height40,
                Styles.center,
                Styles.borderRadius10,
                Styles.marginRight12,
              ]}
              activeOpacity={CONSTANTS.activeOpacity}
              disabled={cgViewLoader}
              onPress={() => _handleCg('view')}>
              {cgViewLoader == true ? (
                <ActivityIndicator color={COLORS.PRIMARY_COLOR} size={'small'} />
              ) : (
                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.manropeBold,
                    Styles.lineHeight24,
                    Styles.colorPrimary,
                  ]}>
                  View
                </Text>
              )}
            </TouchableOpacity>

            {/* download button */}
            <TouchableOpacity
              style={[
                Styles.flexOne,
                Styles.backgroundColorPrimary,
                Styles.height40,
                Styles.center,
                Styles.borderRadius10,
              ]}
              activeOpacity={CONSTANTS.activeOpacity}
              disabled={cgLoader}
              onPress={() => _handleCg('download')}>
              {cgLoader == true ? (
                <ActivityIndicator color={COLORS.WHITE} size={'small'} />
              ) : (
                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.manropeBold,
                    Styles.lineHeight24,
                    Styles.colorWhite,
                  ]}>
                  Download
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Transaction card */}
        <View style={[Styles.paddingTop16]}>
          <View
            style={[
              Styles.paddingTop16,
              Styles.backgroundColorWhite,
              Styles.borderRadius16,
              Styles.paddingHorizontal16,
              Styles.paddingBottom16,
              Styles.borderWidth1,
              Styles.borderColorGreyishWhite,
              Styles.boxShadow,
            ]}>
            <Text
              style={[
                Styles.manropeSemiBold,
                Styles.fontSize16,
                Styles.lineHeight20,
                Styles.colorBlackTheme,
              ]}>
              Transaction
            </Text>
            <DateRangePicker
              startDate={transactionStartDate}
              endDate={transactionEndDate}
              onSetStartDate={_handleSetTransactionStartDate}
              onSetEndDate={_handleSetTransactionEndDate}
            />

            {/* action buttons for transaction */}
            <View style={[Styles.row]}>
              {/* view button */}
              <TouchableOpacity
                style={[
                  Styles.flexOne,
                  Styles.backgroundColorWhite,
                  Styles.borderWidth1,
                  Styles.borderColorPrimary,
                  Styles.height40,
                  Styles.center,
                  Styles.borderRadius10,
                  Styles.marginRight12,
                ]}
                activeOpacity={CONSTANTS.activeOpacity}
                disabled={transactionViewLoader}
                onPress={() => _handleTransaction('view')}>
                {transactionViewLoader == true ? (
                  <ActivityIndicator
                    color={COLORS.PRIMARY_COLOR}
                    size={'small'}
                  />
                ) : (
                  <Text
                    style={[
                      Styles.fontSize16,
                      Styles.manropeBold,
                      Styles.lineHeight24,
                      Styles.colorPrimary,
                    ]}>
                    View
                  </Text>
                )}
              </TouchableOpacity>

              {/* download button */}
              <TouchableOpacity
                style={[
                  Styles.flexOne,
                  Styles.backgroundColorPrimary,
                  Styles.height40,
                  Styles.center,
                  Styles.borderRadius10,
                ]}
                activeOpacity={CONSTANTS.activeOpacity}
                disabled={transactionLoader}
                onPress={() => _handleTransaction('download')}>
                {transactionLoader == true ? (
                  <ActivityIndicator color={COLORS.WHITE} size={'small'} />
                ) : (
                  <Text
                    style={[
                      Styles.fontSize16,
                      Styles.manropeBold,
                      Styles.lineHeight24,
                      Styles.colorWhite,
                    ]}>
                    Download
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* primary button */}
        <View style={[Styles.paddingTop16]}>
          <View
            style={[
              Styles.paddingTop16,
              Styles.backgroundColorWhite,
              Styles.borderRadius16,
              Styles.paddingHorizontal16,
              Styles.paddingBottom16,
              Styles.borderWidth1,
              Styles.borderColorGreyishWhite,
              Styles.boxShadow,
            ]}>
            <Text
              style={[
                Styles.manropeSemiBold,
                Styles.fontSize16,
                Styles.lineHeight20,
                Styles.colorBlackTheme,
                Styles.paddingBottom24,
              ]}>
              Current holding report
            </Text>

            {/* action buttons for holding data */}
            <View style={[Styles.row]}>
              {/* view button */}
              <TouchableOpacity
                style={[
                  Styles.flexOne,
                  Styles.backgroundColorWhite,
                  Styles.borderWidth1,
                  Styles.borderColorPrimary,
                  Styles.height40,
                  Styles.center,
                  Styles.borderRadius10,
                  Styles.marginRight12,
                ]}
                activeOpacity={CONSTANTS.activeOpacity}
                disabled={holdingsViewLoader}
                onPress={() => _handleHolding('view')}>
                {holdingsViewLoader == true ? (
                  <ActivityIndicator
                    color={COLORS.PRIMARY_COLOR}
                    size={'small'}
                  />
                ) : (
                  <Text
                    style={[
                      Styles.fontSize16,
                      Styles.manropeBold,
                      Styles.lineHeight24,
                      Styles.colorPrimary,
                    ]}>
                    View
                  </Text>
                )}
              </TouchableOpacity>

              {/* download button */}
              <TouchableOpacity
                style={[
                  Styles.flexOne,
                  Styles.backgroundColorPrimary,
                  Styles.height40,
                  Styles.center,
                  Styles.borderRadius10,
                ]}
                activeOpacity={CONSTANTS.activeOpacity}
                disabled={holdingsLoader}
                onPress={() => _handleHolding('download')}>
                {holdingsLoader == true ? (
                  <ActivityIndicator color={COLORS.WHITE} size={'small'} />
                ) : (
                  <Text
                    style={[
                      Styles.fontSize16,
                      Styles.manropeBold,
                      Styles.lineHeight24,
                      Styles.colorWhite,
                    ]}>
                    Download
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

    </SafeAreaView>
  );
}
