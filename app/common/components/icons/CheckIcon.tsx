import * as React from 'react';
import Svg, {Path, G, SvgProps} from 'react-native-svg';

function CheckIcon({width, height, ...props}: SvgProps) {
  return (
    <Svg
      width={width ?? 20}
      height={height ?? 20}
      viewBox="0 0 20 20"
      fill="none"
      {...props}>
      <G id="icons / bx-check">
        <Path
          id="Vector"
          d="M8.33314 12.9883L5.58898 10.2442L4.41064 11.4225L8.33314 15.345L16.4223 7.25585L15.244 6.07751L8.33314 12.9883Z"
          fill="white"
        />
      </G>
    </Svg>
  );
}

export default CheckIcon;
