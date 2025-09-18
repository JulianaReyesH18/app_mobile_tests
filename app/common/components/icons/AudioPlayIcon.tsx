import * as React from 'react';
import Svg, {Path, G, SvgProps, Defs, ClipPath, Rect} from 'react-native-svg';

type AudioPlayIconProps = SvgProps & {
  fillArrow?: string;
  fillCircle?: string;
};

function AudioPlayIcon({
  width = 20,
  height = 20,
  fillArrow = '#6E3FF3',
  fillCircle = '#8D33FF',
  ...props
}: AudioPlayIconProps) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 21 20"
      fill="none"
      {...props}>
      <G clipPath="url(#clip0_11604_8491)">
        <Path
          d="M10.5 0C4.986 0 0.5 4.486 0.5 10C0.5 15.514 4.986 20 10.5 20C16.014 20 20.5 15.514 20.5 10C20.5 4.486 16.014 0 10.5 0ZM10.5 18C6.089 18 2.5 14.411 2.5 10C2.5 5.589 6.089 2 10.5 2C14.911 2 18.5 5.589 18.5 10C18.5 14.411 14.911 18 10.5 18Z"
          fill={fillCircle}
        />
        <Path d="M7.5 15L15.5 10L7.5 5V15Z" fill={fillArrow} />
      </G>
      <Defs>
        <ClipPath id="clip0_11604_8491">
          <Rect
            width="20"
            height="20"
            fill="white"
            transform="translate(0.5)"
          />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default AudioPlayIcon;
