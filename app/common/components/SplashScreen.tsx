import React from 'react';
import {Image, View} from 'react-native';
import tw from 'styles';
import {TEST_IDS} from '@app/common/constants/testIds';

const SplashScreen = () => {
  return (
    <View
      testID={TEST_IDS.SPLASH_SCREEN}
      style={tw`flex-1 items-center justify-center bg-[#0a0c14]`}>
      <Image
        testID={TEST_IDS.SPLASH_LOGO}
        source={require('@assets/images/orbidi-isotype-white.png')}
        style={[{width: 90, height: 90, resizeMode: 'contain'}]}
      />
    </View>
  );
};

export default SplashScreen;
