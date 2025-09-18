import * as React from 'react';
import Svg, {Path, G, SvgProps} from 'react-native-svg';

function LeftSwipeGesture({width, height, stroke, ...props}: SvgProps) {
  return (
    <Svg
      width={width ?? 41}
      height={height ?? 47}
      viewBox="0 0 41 47"
      fill="none"
      {...props}>
      <G id="Group 11">
        <Path
          id="Vector"
          d="M10.4027 25.837C9.57472 24.402 7.7397 23.91 6.3047 24.739C4.8697 25.567 4.37774 27.402 5.20674 28.837L10.2067 37.4969C14.3487 44.6709 23.5227 47.13 30.6967 42.9869C37.8707 38.8449 40.3297 29.6709 36.1867 22.497L32.1867 15.5689C31.3587 14.1339 29.5237 13.6419 28.0887 14.4709C26.6537 15.2989 26.1627 17.134 26.9907 18.569L25.9907 16.837C25.1627 15.402 23.3277 14.9099 21.8927 15.7389C20.4577 16.5669 19.9657 18.402 20.7947 19.837L19.7947 18.1049C18.9667 16.67 17.1317 16.178 15.6967 17.007C14.2617 17.835 13.7697 19.67 14.5987 21.1049L7.5987 8.98095C6.7707 7.54595 4.93574 7.05395 3.50074 7.88295C2.06574 8.71095 1.57372 10.5459 2.40272 11.9809L13.9027 31.9L10.4027 25.837Z"
          stroke={stroke ?? '#0A0D14'}
          strokeWidth="4"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          id="Vector_2"
          d="M11.1997 4.39695C19.4647 0.177946 29.8397 1.52695 36.7557 8.44295"
          stroke={stroke ?? '#2463EB'}
          strokeWidth="2"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          id="Vector_3"
          d="M11.1997 1V5L15.1997 6"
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

export default LeftSwipeGesture;
