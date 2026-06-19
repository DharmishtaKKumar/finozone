/**
 * @format
 */

import 'react-native-gesture-handler';

import { AppRegistry, Text, TextInput } from 'react-native';
import App from './App/Navigator/router';
import { name as appName } from './app.json';

// Force disable font scaling app-wide (React 19 + RN 0.81: Text/TextInput are plain
// function components, so defaultProps and Text.render patches no longer work.
// Instead, intercept the JSX runtime and React.createElement to inject props.)
const ENFORCE = { allowFontScaling: false, maxFontSizeMultiplier: 1 };
const TARGETS = new Set([Text, TextInput]);

function patchJsx(mod, names) {
    for (const name of names) {
        const orig = mod[name];
        if (typeof orig !== 'function') continue;
        mod[name] = function (type, props, ...rest) {
            if (TARGETS.has(type)) props = { ...ENFORCE, ...props };
            return orig.call(this, type, props, ...rest);
        };
    }
}

patchJsx(require('react/jsx-runtime'), ['jsx', 'jsxs']);
try { patchJsx(require('react/jsx-dev-runtime'), ['jsxDEV']); } catch (e) {}

const React = require('react');
const _createElement = React.createElement;
React.createElement = function (type, props, ...children) {
    if (TARGETS.has(type)) props = { ...ENFORCE, ...props };
    return _createElement.call(this, type, props, ...children);
};

AppRegistry.registerComponent(appName, () => App);
