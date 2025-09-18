import React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

function LeftArrowIcon({width = 24, height = 24, fill, ...props}: SvgProps) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      {...props}>
      <Path
        d="M12 6L6 12M6 12L12 18M6 12H18"
        stroke={fill ?? 'black'}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default LeftArrowIcon;
