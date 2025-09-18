import * as React from 'react';
import Svg, {G, Circle, Path, Defs} from 'react-native-svg';
/* SVGR has dropped some elements not supported by react-native-svg: filter */
const PlayButton = (props: any) => (
  <Svg
    width={48}
    height={48}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}>
    <G filter="url(#filter0_b_1762_30452)">
      <Circle cx={24} cy={24} r={24} fill="white" fillOpacity={0.6} />
    </G>
    <Path
      d="M16 18.1335L16 29.8681C16 32.2714 18.6118 33.7796 20.6963 32.578L25.7849 29.6474L30.8736 26.7046C32.9581 25.5029 32.9581 22.4987 30.8736 21.2971L25.7849 18.3542L20.6963 15.4237C18.6118 14.222 16 15.7179 16 18.1335Z"
      fill="white"
    />
    <Defs />
  </Svg>
);
export default PlayButton;
