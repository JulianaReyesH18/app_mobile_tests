import * as React from 'react';
import Svg, {Path, G, SvgProps} from 'react-native-svg';

function BottomSwipeGesture({width, height, stroke, ...props}: SvgProps) {
  return (
    <Svg
      width={width ?? 45}
      height={height ?? 49}
      viewBox="0 0 45 49"
      fill="none"
      {...props}>
      <G id="Group 10">
        <Path
          id="Vector"
          d="M8 21C8 19.343 6.657 18 5 18C3.343 18 2 19.343 2 21V31C2 39.284 8.716 46 17 46C25.284 46 32 39.284 32 31V23C32 21.343 30.657 20 29 20C27.343 20 26 21.343 26 23V21C26 19.343 24.657 18 23 18C21.343 18 20 19.343 20 21V19C20 17.343 18.657 16 17 16C15.343 16 14 17.343 14 19V5C14 3.343 12.657 2 11 2C9.343 2 8 3.343 8 5V28V21Z"
          stroke={stroke ?? '#0A0D14'}
          strokeWidth="4"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          id="Vector_2"
          d="M30 15V1"
          stroke={stroke ?? '#2463EB'}
          strokeWidth="2"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          id="Vector_3"
          d="M33 12L30 15L27 12"
          stroke={stroke ?? '#2463EB'}
          strokeWidth="2"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </G>
    </Svg>
  );
}

export default BottomSwipeGesture;
