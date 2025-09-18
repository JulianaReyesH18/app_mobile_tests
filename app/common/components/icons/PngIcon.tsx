import React from 'react';
import {Image} from 'react-native';

import {Icons} from '@assets/icons';

const PngIcon = ({
  iconName,
  iconSize,
}: {
  iconName: string;
  iconSize?: number;
}) => {
  if (!Icons[iconName]) {
    console.log('**** PngIcon Component Error: No Icon name registered!');
    return null;
  }
  return (
    <Image
      source={Icons[iconName]}
      style={!iconSize ? {} : {height: iconSize, width: iconSize}}
    />
  );
};

export {PngIcon};
