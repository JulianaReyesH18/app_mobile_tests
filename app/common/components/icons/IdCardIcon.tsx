import * as React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

function IdCardIcon(props: SvgProps) {
  return (
    <Svg width={24} height={24} viewBox="0 0 21 20" fill="none" {...props}>
      <Path
        d="M17.167 3.333H3.833c-.919 0-1.666.701-1.666 1.563v10.208c0 .862.747 1.563 1.666 1.563h13.334c.919 0 1.666-.701 1.666-1.563V4.896c0-.862-.747-1.563-1.666-1.563zm0 11.667l-13.334-.01V5l13.334.01V15z"
        fill="#0A0D14"
      />
      <Path
        d="M12.167 7.5H15.5v1.667h-3.333V7.5zM13 10.833h2.5V12.5H13v-1.667zm-1.308 2.114c0-1.145-1.397-2.322-3.096-2.322-1.7 0-3.096 1.177-3.096 2.322v.386h6.192v-.386z"
        fill="#0A0D14"
      />
    </Svg>
  );
}

export default IdCardIcon;
