import AppBar from '@app/common/components/AppBar';
import React from 'react';
import {View} from 'react-native';
import Pdf from 'react-native-pdf';
import tw from 'styles';

export type PDFViewerScreenParams = {
  params?: any;
};

const PDFViewerScreen = (route: {route: PDFViewerScreenParams}) => {
  const source = {
    uri: route.route.params.uri,
    cache: true,
  };

  return (
    <View style={tw`flex-1`}>
      <AppBar title="PDF" />
      <Pdf
        trustAllCerts={false}
        source={source}
        style={tw`flex-1`}
        onLoadComplete={numberOfPages => {
          console.log(`Number of pages: ${numberOfPages}`);
        }}
        onPageChanged={page => {
          console.log(`Current page: ${page}`);
        }}
        onError={error => {
          console.log(error);
        }}
        onPressLink={uri => {
          console.log(`Link pressed: ${uri}`);
        }}
      />
    </View>
  );
};

export default PDFViewerScreen;
