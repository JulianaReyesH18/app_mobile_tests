import * as React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

const ChevronDownIcon = ({width, height, ...props}: SvgProps) => (
  <Svg
    width={width ?? 20}
    height={height ?? 20}
    viewBox="0 0 20 20"
    fill="none"
    {...props}>
    <Path
      d="M4 7L10.5 13L17 7"
      stroke="#9CA3AF"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </Svg>
);
export default ChevronDownIcon;
