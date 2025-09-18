import * as React from 'react';
import Svg, {Circle, Path, SvgProps} from 'react-native-svg';

function GalleryPlayIcon({width = 48, height = 48, ...props}: SvgProps) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 48 48"
      fill="none"
      {...props}>
      <Circle cx="24" cy="24" r="24" fill="black" fill-opacity="0.5" />
      <Path
        d="M19 30.3915C19 31.9624 20.7279 32.9201 22.06 32.0875L32.2864 25.696C33.5397 24.9127 33.5397 23.0873 32.2864 22.304L22.06 15.9125C20.7279 15.0799 19 16.0376 19 17.6085V30.3915Z"
        fill="white"
      />
    </Svg>
  );
}

export default GalleryPlayIcon;
