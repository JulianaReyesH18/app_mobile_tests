import React from 'react';
import Svg, {Path, Circle, SvgProps} from 'react-native-svg';

function RightArrowIcon({width = 30, height = 31, ...props}: SvgProps) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 30 31"
      fill="none"
      {...props}>
      <Path
        d="M13.0573 10.2411L18.5566 15.7406L13.0573 21.2399"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx="15" cy="15.7405" r="14.5" stroke="white" strokeWidth="1" />
    </Svg>
  );
}

export default RightArrowIcon;
