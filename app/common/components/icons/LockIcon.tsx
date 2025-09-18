import React from 'react';
import Svg, {Path} from 'react-native-svg';
import {ViewStyle} from 'react-native';

interface LockIconProps {
  width?: number;
  height?: number;
  fill?: string;
  style?: ViewStyle;
}

export default function LockIcon({
  width = 31,
  height = 32,
  fill = '#20232D',
  style,
}: LockIconProps) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 31 32"
      fill="none"
      style={style}>
      <Path
        d="M25 20.8248C25 24.7781 23.7993 26 19.9145 26H11.0855C7.20074 26 6 24.7781 6 20.8248V19.0279C6 15.9551 6.72398 14.5355 8.87825 14.0503V12.7385C8.87825 11.0674 8.87825 6 15.5 6C22.1217 6 22.1217 11.0674 22.1217 12.7385V14.0503C24.276 14.5355 25 15.9551 25 19.0279V20.8248Z"
        fill={fill}
      />
      <Path
        d="M15.7119 8.69542C12.3745 8.69542 11.7388 10.115 11.7388 12.7385V13.8527H19.6849V12.7385C19.6849 10.115 19.0493 8.69542 15.7119 8.69542Z"
        fill="white"
      />
    </Svg>
  );
}
