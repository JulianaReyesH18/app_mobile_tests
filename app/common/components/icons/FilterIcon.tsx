import * as React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

function FilterIcon({fill, width, height, ...props}: SvgProps) {
  return (
    <Svg
      width={width ?? 20}
      height={height ?? 20}
      viewBox="0 0 20 20"
      fill="none"
      {...props}>
      <Path
        d="M6.3335 9.66634H13.6668V10.333H6.3335V9.66634ZM3.8335 6.33301H16.1668V6.99967H3.8335V6.33301ZM8.8335 12.9997H11.1668V13.6663H8.8335V12.9997Z"
        fill={fill ?? '#0A0D14'}
        stroke={fill ?? '#0A0D14'}
      />
    </Svg>
  );
}

export default FilterIcon;
