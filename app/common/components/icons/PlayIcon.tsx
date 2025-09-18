import * as React from 'react';
import Svg, {Path, G, SvgProps, Defs, ClipPath, Rect} from 'react-native-svg';

function PlayIcon({width, height, ...props}: SvgProps) {
  return (
    <Svg
      width={width ?? 32}
      height={height ?? 32}
      viewBox="0 0 32 32"
      fill="none"
      {...props}>
      <G clip-path="url(#clip0_2_4194)">
        <Path
          d="M16 0C7.2 0 0 7.2 0 16C0 24.8 7.2 32 16 32C24.8 32 32 24.8 32 16C32 7.2 24.8 0 16 0ZM12 24V8L24 16L12 24Z"
          fill="#FFFFFFCC"
          fill-opacity="0.8"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_2_4194">
          <Rect width={width ?? 32} height={height ?? 32} fill="#FFFFFFCC" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default PlayIcon;
