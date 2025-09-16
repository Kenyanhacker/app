import 'react-native-url-polyfill/auto';
import './src/__create/polyfills';
global.Buffer = require('buffer').Buffer;

import 'expo-router/entry';
import { App } from 'expo-router/build/qualified-entry';
import { AppRegistry } from 'react-native';
import { DeviceErrorBoundaryWrapper } from './__create/DeviceErrorBoundary';

function WrapperComponentProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DeviceErrorBoundaryWrapper>{children}</DeviceErrorBoundaryWrapper>;
}

AppRegistry.setWrapperComponentProvider(() => WrapperComponentProvider);
AppRegistry.registerComponent('main', () => App);

// Uncomment the following block if you want to suppress logs and errors in development
/*
if (__DEV__) {
  const ExceptionsManager = require('react-native/Libraries/Core/ExceptionsManager').default;
  ExceptionsManager.handleException = (error, isFatal) => {
    // no-op
  };
  const { LogBox } = require('react-native');
  LogBox.ignoreAllLogs();
  LogBox.uninstall();
}
*/
