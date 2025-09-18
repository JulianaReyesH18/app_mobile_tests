import * as React from 'react';
import Svg, {Path, SvgProps, G} from 'react-native-svg';

function GalleryEnergyIcon({fill, width, height, ...props}: SvgProps) {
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
          d="M5 21.5H19C20.104 21.5 21 20.604 21 19.5V5.5C21 4.396 20.104 3.5 19 3.5H5C3.896 3.5 3 4.396 3 5.5V19.5C3 20.604 3.896 21.5 5 21.5ZM8 14.5L10.363 16.863L14 11.5L19 18.5H5L8 14.5Z"
          fill={fill ?? '#6E3FF3'}
        />
        <Path
          id="Union"
          d="M19 15.5L18 20.5H20V24.5L23.975 18.5H22L23 15.5H19Z"
          fill={'#F2AE40'}
        />
      </G>
    </Svg>
  );
}

export default GalleryEnergyIcon;
