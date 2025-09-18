import * as React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

function UpSwipeGesture({...props}: SvgProps) {
  return (
    <Svg width="35" height="49" viewBox="0 0 35 49" fill="none" {...props}>
      <Path
        d="M8.5 22C8.5 20.343 7.157 19 5.5 19C3.843 19 2.5 20.343 2.5 22V32C2.5 40.284 9.216 47 17.5 47C25.784 47 32.5 40.284 32.5 32V24C32.5 22.343 31.157 21 29.5 21C27.843 21 26.5 22.343 26.5 24V22C26.5 20.343 25.157 19 23.5 19C21.843 19 20.5 20.343 20.5 22V20C20.5 18.343 19.157 17 17.5 17C15.843 17 14.5 18.343 14.5 20V6C14.5 4.343 13.157 3 11.5 3C9.843 3 8.5 4.343 8.5 6V29V22Z"
        stroke="white"
        strokeWidth="4"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M30.5 16V2"
        stroke="white"
        strokeWidth="2"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M27.5 4L30.5 1L33.5 4"
        stroke="white"
        strokeWidth="2"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default UpSwipeGesture;
