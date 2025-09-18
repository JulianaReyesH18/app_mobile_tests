import * as React from 'react';
import Svg, {Path, SvgProps, G} from 'react-native-svg';

function LaptopIcon({fill, width, height, ...props}: SvgProps) {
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
          d="M20 18.222C20.595 17.875 21 17.237 21 16.5V5.5C21 4.397 20.103 3.5 19 3.5H5C3.897 3.5 3 4.397 3 5.5V16.5C3 17.236 3.405 17.875 4 18.222V18.5H2V20.5H22V18.5H20V18.222ZM5 16.5V5.5H19L19.002 16.5H5Z"
          fill={fill ?? '#0A0D14'}
        />
      </G>
    </Svg>
  );
}

export default LaptopIcon;
