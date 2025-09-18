import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

interface Props {
  width?: number;
  height?: number;
}

function EditTextIcon({width = 16, height = 16}: Readonly<Props>) {
  return (
    <Svg width={width} height={height} viewBox="0 0 16 16" fill="none">
      <Path
        d="M10.55 2.302l1.341 1.342-.896.896-1.341-1.341.896-.897z"
        fill="#fff"
        stroke="#fff"
        strokeWidth={0.747967}
      />
      <Path
        d="M3.07 9.245v1.87h1.87l5.173-5.165-1.87-1.87L3.07 9.245zm0 3.74h9.973v1.247H3.07v-1.247z"
        fill="#525866"
      />
    </Svg>
  );
}

export default EditTextIcon;
