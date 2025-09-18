import * as React from 'react';
import Svg, {Path, G, SvgProps} from 'react-native-svg';

function RightSwipeGesture({width, height, stroke, ...props}: SvgProps) {
  return (
    <Svg
      width={width ?? 45}
      height={height ?? 49}
      viewBox="0 0 45 49"
      fill="none"
      {...props}>
      <G id="Group 12">
        <Path
          id="Vector"
          d="M22.813 18.309C23.641 16.874 23.1501 15.039 21.7151 14.211C20.2801 13.383 18.4451 13.874 17.6171 15.309L12.6171 23.969C8.47506 31.143 10.933 40.317 18.107 44.459C25.281 48.601 34.455 46.143 38.597 38.969L42.597 32.041C43.425 30.606 42.9341 28.771 41.4991 27.943C40.0641 27.115 38.2291 27.606 37.4011 29.041L38.4011 27.309C39.2291 25.874 38.738 24.039 37.303 23.211C35.868 22.383 34.0331 22.874 33.2051 24.309L34.2051 22.577C35.0331 21.142 34.542 19.307 33.107 18.479C31.672 17.651 29.8371 18.142 29.0091 19.577L36.0091 7.45304C36.8371 6.01804 36.3461 4.18304 34.9111 3.35504C33.4761 2.52704 31.641 3.01804 30.813 4.45304L19.313 24.372L22.813 18.309Z"
          stroke={stroke ?? '#0A0D14'}
          strokeWidth="4"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          id="Vector_2"
          d="M24.556 5.39702C17.054 1.56802 7.814 2.32602 1 7.67002"
          stroke={stroke ?? '#2463EB'}
          strokeWidth="2"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          id="Vector_3"
          d="M25 2V6L21 7"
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

export default RightSwipeGesture;
