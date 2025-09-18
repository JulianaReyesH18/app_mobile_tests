import * as React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

function ChronometerRunIcon({
  width = 17,
  height = 16,
  stroke,
  ...props
}: SvgProps) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 17 16"
      fill="none"
      {...props}>
      <Path
        d="M8.50004 14.6667C11.72 14.6667 14.3334 12.0533 14.3334 8.83333C14.3334 5.61333 11.72 3 8.50004 3C5.28004 3 2.66671 5.61333 2.66671 8.83333"
        stroke={stroke ?? '#DF1C41'}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M8.5 5.33337V8.66671"
        stroke={stroke ?? '#DF1C41'}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M10.5 0.960083H6.5"
        stroke={stroke ?? '#DF1C41'}
        strokeWidth="1.2"
        stroke-miterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M3.83337 13L7.16671 13"
        stroke={stroke ?? '#DF1C41'}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M1.16663 11L4.49996 11"
        stroke={stroke ?? '#DF1C41'}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default ChronometerRunIcon;
