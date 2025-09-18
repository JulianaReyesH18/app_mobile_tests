import React from 'react';
import {Image, ImageStyle} from 'react-native';

type OrbidiIsotypeProps = {
  width?: number;
  height?: number;
  style?: ImageStyle;
};

const OrbidiIsotype = ({
  width = 48,
  height = 48,
  style,
}: OrbidiIsotypeProps) => {
  return (
    <Image
      source={require('@assets/images/orbidi-isotype.png')}
      style={{...style, width, height, resizeMode: 'contain'}}
    />
  );
};

export default OrbidiIsotype;
