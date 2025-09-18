import * as React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

function LogoutIcon({width, height, ...props}: SvgProps) {
  return (
    <Svg
      width={width ?? 20}
      height={height ?? 20}
      viewBox="0 0 20 20"
      fill="none"
      {...props}>
      <Path
        d="M7.83338 5.83333V8.6675H3.00171V4.16667C3.00171 3.52364 3.52535 3 4.16838 3H15.835C16.4781 3 17.0017 3.52364 17.0017 4.16667V15.8333C17.0017 16.4764 16.4781 17 15.835 17H4.16838C3.52535 17 3.00171 16.4764 3.00171 15.8333V11.3342H7.83338V14.1667V15.2342L8.65347 14.5508L13.6535 10.3841L14.1144 10L13.6535 9.61589L8.65347 5.44922L7.83338 4.76581V5.83333Z"
        fill="#0A0D14"
        stroke="#0A0D14"
      />
    </Svg>
  );
}

export default LogoutIcon;
