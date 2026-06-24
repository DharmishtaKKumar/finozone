/*
 *   File : report-viewer.js
 *   Author URI : https://evoqins.com
 *   Description : Renders an HTML report (capital gain / transaction / holdings) inside the app
 *   Integrations : react-native-webview
 *   Version : v1.1
 */

import React from 'react';
import {ActivityIndicator, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import WebView from 'react-native-webview';

// manual imports
import {Styles, CONSTANTS, COLORS} from '../../../Theme';
import {CustomNavBar} from '../../Components/Header';

// Reports ship their own viewport meta (often user-scalable=no), which locks
// pinch-to-zoom. Override it after load so users can zoom the wide tables.
const ENABLE_ZOOM_JS = `
  (function() {
    try {
      var meta = document.querySelector('meta[name="viewport"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'viewport');
        (document.head || document.documentElement).appendChild(meta);
      }
      meta.setAttribute('content', 'width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=5.0, user-scalable=yes');
    } catch (e) {}
  })();
  true;
`;

export default function ReportViewer(props) {
  const html = props?.route?.params?.html || '';
  const title = props?.route?.params?.title || 'Report';

  return (
    <SafeAreaView
      style={[Styles.flexOne, Styles.backgroundColorLightBlue]}
      edges={CONSTANTS.edges}>
      {/* custom navbar */}
      <View style={[Styles.paddingHorizontal16]}>
        <CustomNavBar navigationEnabled={true} title={title} />
      </View>

      <WebView
        originWhitelist={['*']}
        source={{html: html}}
        style={[Styles.flexOne, Styles.backgroundColorWhite]}
        showsVerticalScrollIndicator={false}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        scalesPageToFit={true}
        injectedJavaScript={ENABLE_ZOOM_JS}
        minimumZoomScale={1}
        maximumZoomScale={5}
        startInLoadingState={true}
        renderLoading={() => (
          <View style={[Styles.flexOne, Styles.center]}>
            <ActivityIndicator color={COLORS.PRIMARY_COLOR} size={'large'} />
          </View>
        )}
      />
    </SafeAreaView>
  );
}
