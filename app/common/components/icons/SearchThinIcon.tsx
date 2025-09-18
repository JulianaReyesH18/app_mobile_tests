import * as React from 'react';
import Svg, {Path, Circle, SvgProps} from 'react-native-svg';

const SearchThinIcon = ({width = 21, height = 20}: SvgProps) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 21 20" fill="none">
      <Circle cx="9.9" cy="9.9" r="7.9" stroke="#17191C" stroke-width="1.2" />
      <Path
        d="M16.0417 15.417L18.9584 18.3337"
        stroke="#17191C"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </Svg>
  );
};

export default SearchThinIcon;
