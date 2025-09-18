import {Dimensions, Platform, StatusBar} from 'react-native';

const {width: screenWidth, height: screenHeight} = Dimensions.get('screen');
const widthWithPadding = screenWidth - 32;

function isIphoneX() {
  const dimen = Dimensions.get('window');
  return (
    Platform.OS === 'ios' &&
    !Platform.isPad &&
    !Platform.isTV &&
    (dimen.height === 812 ||
      dimen.width === 812 ||
      dimen.height === 896 ||
      dimen.width === 896)
  );
}

function getStatusBarHeight(skipAndroid: boolean) {
  return Platform.select({
    ios: isIphoneX() ? 44 : 20,
    android: skipAndroid ? 0 : StatusBar.currentHeight,
    default: 0,
  });
}

export {screenWidth, widthWithPadding, screenHeight, getStatusBarHeight};
