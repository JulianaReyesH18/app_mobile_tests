import * as React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

function AnalyticsIcon(props: SvgProps) {
  return (
    <Svg width={16} height={16} viewBox={`0 0 16 16`} fill="none" {...props}>
      <Path
        d="M3.33333 14H12.6667C13.402 14 14 13.402 14 12.6667V3.33333C14 2.598 13.402 2 12.6667 2H3.33333C2.598 2 2 2.598 2 3.33333V12.6667C2 13.402 2.598 14 3.33333 14ZM3.33333 3.33333H12.6667L12.6673 12.6667H3.33333V3.33333Z"
        fill="#20232D"
      />
      <Path
        d="M9.03536 7.772L6.36869 6.43866L4.73669 9.702L5.93003 10.298L6.96469 8.228L9.63136 9.56133L11.2634 6.298L10.07 5.702L9.03536 7.772Z"
        fill="#484848"
      />
    </Svg>
  );
}

export default AnalyticsIcon;
