import * as React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

const ArrowRightIcon = ({width, height, ...props}: SvgProps) => (
  <Svg
    width={width ?? 7}
    height={height ?? 10}
    viewBox="0 0 7 10"
    fill="none"
    {...props}>
    <Path
      d="M1.92253 9.75583L6.67837 5L1.92253 0.244164L0.744202 1.4225L4.3217 5L0.744202 8.5775L1.92253 9.75583Z"
      fill="#868C98"
    />
  </Svg>
);
export default ArrowRightIcon;
