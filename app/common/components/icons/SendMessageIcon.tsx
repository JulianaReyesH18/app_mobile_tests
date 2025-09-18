import * as React from 'react';
import Svg, {Path, G, SvgProps} from 'react-native-svg';

function SendMessageIcon({width, height, color = '#fff', ...props}: SvgProps) {
  return (
    <Svg
      width={width ?? 20}
      height={height ?? 20}
      viewBox={`0 0 ${width ?? 20} ${height ?? 20}`}
      fill="none"
      {...props}>
      <G id="icons / bx-send">
        <Path
          id="Vector"
          d="M3.12116 3.07672L3.12116 3.07672L3.12257 3.07556C3.22076 2.99451 3.35807 2.97664 3.47599 3.03176C3.47609 3.03181 3.47618 3.03185 3.47628 3.0319L17.6419 9.69807C17.7588 9.7532 17.8334 9.8706 17.8334 9.99997C17.8334 10.1293 17.7588 10.2467 17.6419 10.3019L3.47553 16.9684C3.43048 16.9896 3.38254 17 3.33343 17C3.25675 17 3.18261 16.9744 3.12123 16.9241L3.12116 16.9241C3.02219 16.843 2.97874 16.7113 3.01001 16.5868L3.01017 16.5862L3.9565 12.8001L10.1756 10.4681L11.4242 9.99997L10.1756 9.5318L3.9565 7.19982L3.01032 3.41431C3.0103 3.41424 3.01028 3.41417 3.01026 3.41409C2.97906 3.28827 3.02279 3.15732 3.12116 3.07672Z"
          fill={color}
          stroke={color}
        />
      </G>
    </Svg>
  );
}

export default SendMessageIcon;
