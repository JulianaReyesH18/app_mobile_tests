import React from 'react';
import {Image, ImageStyle} from 'react-native';

type OrbidiIsotypeProps = {
  width?: number;
  height?: number;
  style?: ImageStyle;
};

const OrbidiIsotypeLarge = ({
  width = 112,
  height = 21,
  style,
}: OrbidiIsotypeProps) => {
  return (
    <Image
      source={require('@assets/images/orbidi-isotype-large.png')}
      style={{...style, width, height, resizeMode: 'contain'}}
    />
  );
};

export default OrbidiIsotypeLarge;
