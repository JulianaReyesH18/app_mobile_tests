import AppBar from '@app/common/components/AppBar';
import React from 'react';
import {SafeAreaView} from 'react-native';
import {WebView} from 'react-native-webview';
import tw from 'styles';

export type WebViewScreenParams = {
  params: {uri: string; title?: string};
};

const WebViewScreen = ({route: {params}}: {route: WebViewScreenParams}) => {
  return (
    <SafeAreaView style={tw`flex-1`}>
      <AppBar title={params?.title ?? ''} leadingIcon="close" />
      <WebView source={{uri: params?.uri}} />
    </SafeAreaView>
  );
};

export default WebViewScreen;
