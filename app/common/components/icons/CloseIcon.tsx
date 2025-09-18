import * as React from 'react';
import Svg, {Path, SvgProps, G} from 'react-native-svg';
import tw from 'styles';

function CloseIcon({width, height, fill, ...props}: SvgProps) {
  return (
    <Svg
      width={width ?? 20}
      height={height ?? 20}
      viewBox="0 0 20 20"
      fill="none"
      {...props}>
      <G id="x-mark">
        <Path
          id="Vector"
          d="M5 15L15 5M5 5L15 15"
          stroke={fill ?? tw.color('tagNeutralText')}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </G>
    </Svg>
  );
}

export default CloseIcon;
