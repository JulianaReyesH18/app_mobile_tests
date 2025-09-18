import React from 'react';
import Svg, {Circle, Path, SvgProps} from 'react-native-svg';

const PlayButtonIcon = ({width, height, ...props}: SvgProps) => {
  return (
    <Svg
      width={width ?? 57}
      height={height ?? 57}
      viewBox="0 0 57 57"
      fill="none"
      {...props}>
      <Circle cx="28.5" cy="28.481" r="28" fill="white" fillOpacity="0.65" />
      <Path
        d="M21.4399 36.8725C21.4399 38.4433 23.1678 39.401 24.4999 38.5685L37.9263 30.177C39.1797 29.3936 39.1797 27.5683 37.9263 26.785L24.4999 18.3935C23.1678 17.5609 21.4399 18.5186 21.4399 20.0895V36.8725Z"
        fill="black"
        fillOpacity="0.85"
      />
    </Svg>
  );
};

export default PlayButtonIcon;
