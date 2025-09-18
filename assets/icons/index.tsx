import {ImageSourcePropType} from 'react-native';

const Icons: Record<string, ImageSourcePropType> = {
  dataSheet: require('./dataSheet.png'),
};

export {Icons};
export type IconName = keyof typeof Icons;
