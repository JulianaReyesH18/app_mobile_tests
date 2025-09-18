import * as React from 'react';
import Svg, {Path, G, SvgProps} from 'react-native-svg';

function RadioCircleIcon({width, height, ...props}: SvgProps) {
  return (
    <Svg
      width={width ?? 24}
      height={height ?? 24}
      viewBox="0 0 24 24"
      fill="none"
      {...props}>
      <G id="icons / bx-radio-circle">
        <Path
          id="Vector"
          d="M2.0835 12C2.0835 17.467 6.53183 21.9167 12.0002 21.9167C17.4671 21.9167 21.9168 17.467 21.9168 12C21.9168 6.53312 17.4671 2.08337 12.0002 2.08337C6.53183 2.08337 2.0835 6.53312 2.0835 12ZM19.0835 12C19.0835 15.9058 15.9059 19.0834 12.0002 19.0834C8.09441 19.0834 4.91683 15.9058 4.91683 12C4.91683 8.09429 8.09441 4.91671 12.0002 4.91671C15.9059 4.91671 19.0835 8.09429 19.0835 12Z"
          fill="white"
        />
      </G>
    </Svg>
  );
}

export default RadioCircleIcon;
