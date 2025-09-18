import * as React from 'react';
import Svg, {Path, G} from 'react-native-svg';

function MinusIcon(props: any) {
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G id="icons / bx-minus">
        <Path id="Vector" d="M5 11H19V13H5V11Z" fill="#868C98" />
      </G>
    </Svg>
  );
}

export default MinusIcon;
