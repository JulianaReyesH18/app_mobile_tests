import * as React from 'react';
import Svg, {Path, SvgProps, G} from 'react-native-svg';

function SupportEnergyIcon({fill, width, height, ...props}: SvgProps) {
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
          d="M12 2.5C6.486 2.5 2 6.089 2 10.5C2 13.407 3.897 16.015 7 17.434V22.5L12.34 18.495C17.697 18.353 22 14.82 22 10.5C22 6.089 17.514 2.5 12 2.5ZM11 14.914L7.293 11.207L8.707 9.793L11 12.086L15.793 7.293L17.207 8.707L11 14.914Z"
          fill={fill ?? '#6E3FF3'}
        />
        <Path
          id="Union"
          d="M19 15.5L18 20.5H20V24.5L23.975 18.5H22L23 15.5H19Z"
          fill={fill ?? '#F2AE40'}
        />
      </G>
    </Svg>
  );
}

export default SupportEnergyIcon;
