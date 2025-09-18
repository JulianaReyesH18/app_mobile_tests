import * as React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

function RoundedCloseIcon({width = 15, height = 18, ...props}: SvgProps) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox={`0 0 15 18`}
      fill="none"
      {...props}>
      <Path
        d="M0.0178223 15.3905C0.0178223 16.9614 1.74572 17.9191 3.07782 17.0865L13.3042 10.695C14.5576 9.91168 14.5576 8.08636 13.3042 7.30303L3.07782 0.911521C1.74572 0.0789613 0.0178223 1.03665 0.0178223 2.60752V15.3905Z"
        fill="white"
      />
    </Svg>
  );
}

export default RoundedCloseIcon;
