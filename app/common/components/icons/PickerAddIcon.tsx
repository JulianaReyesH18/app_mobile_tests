import * as React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

function PickerAddIcon({
  width,
  height,
  color = '#9F9F9F',
  ...props
}: SvgProps) {
  return (
    <Svg
      width={width ?? 18}
      height={height ?? 18}
      viewBox={`0 0 18 18`}
      fill="transparent"
      {...props}>
      <Path
        d="M10 1.60571V19.6057"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <Path
        d="M19 10.6057L1 10.6057"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export default PickerAddIcon;
