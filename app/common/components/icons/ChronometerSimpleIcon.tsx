import * as React from 'react';
import Svg, {Path, G, SvgProps} from 'react-native-svg';

function ChronometerSimpleIcon({width, height, ...props}: SvgProps) {
  return (
    <Svg
      width={width ?? 16}
      height={height ?? 17}
      viewBox="0 0 16 17"
      fill="none"
      {...props}>
      <G id="icons / bx-stopwatch">
        <Path
          id="Vector"
          d="M7.99984 3.58594C5.05917 3.58594 2.6665 5.9786 2.6665 8.91927C2.6665 11.8599 5.05917 14.2526 7.99984 14.2526C10.9405 14.2526 13.3332 11.8599 13.3332 8.91927C13.3332 5.9786 10.9405 3.58594 7.99984 3.58594ZM7.99984 12.9193C5.79384 12.9193 3.99984 11.1253 3.99984 8.91927C3.99984 6.71327 5.79384 4.91927 7.99984 4.91927C10.2058 4.91927 11.9998 6.71327 11.9998 8.91927C11.9998 11.1253 10.2058 12.9193 7.99984 12.9193Z"
          fill="#525866"
        />
        <Path
          id="Vector_2"
          d="M7.33333 6.2526H8.66667V9.58594H7.33333V6.2526ZM6 1.58594H10V2.91927H6V1.58594Z"
          fill="#525866"
        />
        <Path
          id="Vector_3"
          d="M12.8618 5.39062L11.5287 4.05747L12.4715 3.11468L13.8046 4.44783L12.8618 5.39062Z"
          fill="#525866"
        />
      </G>
    </Svg>
  );
}

export default ChronometerSimpleIcon;
