import * as React from 'react';
import Svg, {Path, SvgProps, Rect} from 'react-native-svg';

function FillCloseIcon({width, height, ...props}: SvgProps) {
  return (
    <Svg
      width={width ?? 23}
      height={height ?? 23}
      viewBox="0 0 23 23"
      fill="none"
      {...props}>
      <Rect
        x="0.123291"
        y="-0.000976562"
        width="22.8777"
        height="22.8779"
        rx="11.4388"
        fill="#3B3B3B"
      />
      <Path
        d="M8.12329 7.99902L15.001 14.877"
        stroke="white"
        stroke-width="2"
        stroke-linecap="round"
      />
      <Path
        d="M15.001 7.99902L8.12329 14.877"
        stroke="white"
        stroke-width="2"
        stroke-linecap="round"
      />
    </Svg>
  );
}

export default FillCloseIcon;
