import * as React from 'react';
import Svg, {Path, G, SvgProps} from 'react-native-svg';

function SendMessageIconOutline({
  width,
  height,
  color = '#20232D',
  ...props
}: SvgProps) {
  return (
    <Svg
      width={width ?? 24}
      height={height ?? 25}
      viewBox={`0 0 ${width ?? 24} ${height ?? 25}`}
      fill="none"
      {...props}>
      <G id="icons / bx-send">
        <Path
          id="Vector"
          d="M21.4261 11.595L4.42611 3.595C4.07611 3.432 3.66311 3.483 3.36511 3.728C3.06611 3.973 2.93711 4.368 3.03011 4.742L4.96911 12.5L3.03011 20.258C2.93611 20.632 3.06611 21.028 3.36511 21.273C3.54811 21.423 3.77211 21.5 4.00011 21.5C4.14511 21.5 4.29011 21.469 4.42611 21.405L21.4261 13.405C21.7761 13.24 22.0001 12.888 22.0001 12.5C22.0001 12.112 21.7761 11.76 21.4261 11.595ZM5.48111 18.697L6.32011 15.34L12.0001 12.5L6.32011 9.66L5.48111 6.303L18.6511 12.5L5.48111 18.697Z"
          fill={color}
        />
      </G>
    </Svg>
  );
}

export default SendMessageIconOutline;
