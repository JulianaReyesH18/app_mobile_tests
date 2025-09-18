import * as React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

function RetryIcon({width = 21, height = 20, ...props}: SvgProps) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 21 20"
      fill="none"
      {...props}>
      <Path
        d="M13.5 8.33333V7.83333H13H7.99998C6.3455 7.83333 4.99998 9.17886 4.99998 10.8333C4.99998 12.4878 6.3455 13.8333 7.99998 13.8333H9.99998V14.5H7.99998C5.97862 14.5 4.33331 12.8547 4.33331 10.8333C4.33331 8.81198 5.97862 7.16667 7.99998 7.16667H13H13.5V6.66667V5.20698L16.3663 7.5L13.5 9.79302V8.33333Z"
        fill="#484848"
        stroke="#4B5563"
      />
    </Svg>
  );
}

export default RetryIcon;
