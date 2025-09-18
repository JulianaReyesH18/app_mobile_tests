import React from 'react';
import {View} from 'react-native';
import tw from 'styles';
import {useHomeStore} from '../../stores/homeStore';
import {screenHeight} from '@app/common/constants/deviceConstants';

const ModalBackgroundOverlay = () => {
  const {isMenuVisible} = useHomeStore();

  return isMenuVisible ? (
    <View
      style={tw`absolute top-0 left-0 w-full h-${screenHeight} bg-black opacity-50 z-10`}
    />
  ) : null;
};

export default ModalBackgroundOverlay;
