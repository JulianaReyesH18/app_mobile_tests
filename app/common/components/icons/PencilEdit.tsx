import * as React from 'react';
import Svg, {Path, G, SvgProps} from 'react-native-svg';

function PencilEdit({width, height, color = 'white', ...props}: SvgProps) {
  return (
    <Svg
      width={width ?? 20}
      height={height ?? 20}
      viewBox="0 0 21 20"
      fill="none"
      {...props}>
      <G id="icons / bxs-edit-alt">
        <Path
          id="Vector"
          d="M13.8335 2.38386L15.6266 4.177L14.428 5.37553L12.6349 3.58239L13.8335 2.38386Z"
          fill={color}
          stroke={color}
        />
        <Path
          id="Vector_2"
          d="M3.8335 11.6666V14.1666H6.3335L13.2493 7.2608L10.7493 4.7608L3.8335 11.6666ZM3.8335 16.6666H17.1668V18.3333H3.8335V16.6666Z"
          fill={color}
        />
      </G>
    </Svg>
  );
}

export default PencilEdit;
