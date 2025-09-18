import * as React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

const SwipeCheckIcon = (props: SvgProps) => {
  return (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" {...props}>
      <Path
        d="M4 14.999L9.07143 18.999L20.5 4.99902"
        stroke="#38C793"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default SwipeCheckIcon;
