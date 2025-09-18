import * as React from 'react';
import Svg, {Path, G, SvgProps} from 'react-native-svg';

function PlusIcon({
  width = 24,
  height = 25,
  fill = '#868C98',
  ...props
}: SvgProps) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox={`0 0 24 25`}
      fill="none"
      {...props}>
      <G id="icons / bx-plus">
        <Path
          id="Vector"
          d="M19 11.5962H13V5.59619H11V11.5962H5V13.5962H11V19.5962H13V13.5962H19V11.5962Z"
          fill={fill}
        />
      </G>
    </Svg>
  );
}

export default PlusIcon;
