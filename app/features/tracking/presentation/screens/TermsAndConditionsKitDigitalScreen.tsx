import {SafeAreaView} from 'react-native';
import React from 'react';
import WebView from 'react-native-webview';
import tw from 'styles';

const TermsAndConditionsURL =
  'https://www.orbidi.com/terminos-y-condiciones-de-contratacion/';

const TermsAndConditionsKitDigitalScreen = () => {
  return (
    <SafeAreaView style={tw`flex-1`}>
      <WebView source={{uri: TermsAndConditionsURL}} style={{marginTop: 20}} />
    </SafeAreaView>
  );
};

export default TermsAndConditionsKitDigitalScreen;
