import * as React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

const Messages = ({width, height, ...props}: SvgProps) => (
  <Svg
    width={width ?? 24}
    height={height ?? 24}
    viewBox="0 0 24 24"
    fill="none"
    {...props}>
    <Path
      d="M4 18H5H6V22.081L11.101 18H12H16C17.103 18 18 17.103 18 16V8C18 6.897 17.103 6 16 6H4C2.897 6 2 6.897 2 8V16C2 17.103 2.897 18 4 18Z"
      fill={props.fill ?? '#0A0D14'}
    />
    <Path
      d="M20 2H19H16.998H9H8C6.897 2 6 2.897 6 4H9H16.586H18C19.103 4 20 4.897 20 6V7.414V11V14C21.103 14 22 13.103 22 12V11V7V5V4C22 2.897 21.103 2 20 2Z"
      fill={props.fill ?? '#0A0D14'}
    />
  </Svg>
);
export default Messages;
