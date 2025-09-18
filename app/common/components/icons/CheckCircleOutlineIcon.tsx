import * as React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

function CheckCircleOutlineIcon({width, height, ...props}: SvgProps) {
  return (
    <Svg
      width={width ?? 25}
      height={height ?? 24}
      viewBox="0 0 25 24"
      fill="none"
      {...props}>
      <Path
        d="M12.5 22C18 22 22.5 17.5 22.5 12C22.5 6.5 18 2 12.5 2C7 2 2.5 6.5 2.5 12C2.5 17.5 7 22 12.5 22Z"
        stroke="#38C793"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M8.25 12L11.08 14.83L16.75 9.16998"
        stroke="#38C793"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default CheckCircleOutlineIcon;
