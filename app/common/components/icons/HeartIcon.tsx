import * as React from 'react';
import Svg, {Path, SvgProps, G} from 'react-native-svg';

function HeartIcon({fill, width, height, ...props}: SvgProps) {
  return (
    <Svg
      width={width ?? 30}
      height={height ?? 30}
      viewBox="0 0 25 25"
      fill="none"
      {...props}>
      <G id="Icon">
        <Path
          id="Union"
          d="M18.205 2.29111C17.068 1.16011 15.574 0.537109 13.996 0.537109C12.513 0.537109 11.104 1.08911 9.99998 2.09511C8.89598 1.08911 7.48798 0.537109 6.00398 0.537109C4.42598 0.537109 2.93198 1.16011 1.79098 2.29511C-0.562019 4.65811 -0.561019 8.35411 1.79298 10.7071L9.99998 18.9141L18.207 10.7071C20.561 8.35411 20.562 4.65811 18.205 2.29111Z"
          fill={fill ?? '#0A0D14'}
        />
      </G>
    </Svg>
  );
}

export default HeartIcon;
