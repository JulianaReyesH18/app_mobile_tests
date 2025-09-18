import * as React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

function ExternalLinkIcon({width, height, ...props}: SvgProps) {
  return (
    <Svg
      width={width ?? 16}
      height={height ?? 16}
      viewBox="0 0 16 16"
      fill="none"
      {...props}>
      <Path
        d="M12 8.66667V12.6667C12 13.0203 11.8595 13.3594 11.6095 13.6095C11.3594 13.8595 11.0203 14 10.6667 14H3.33333C2.97971 14 2.64057 13.8595 2.39053 13.6095C2.14047 13.3594 2 13.0203 2 12.6667V5.33333C2 4.97971 2.14047 4.64057 2.39053 4.39053C2.64057 4.14047 2.97971 4 3.33333 4H7.33333M10 2H14M14 2V6M14 2L6.66667 9.33333"
        stroke="#375DFB"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default ExternalLinkIcon;
