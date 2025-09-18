import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

interface InboxProps {
  width?: number;
  height?: number;
}

const Inbox = ({height, width}: Readonly<InboxProps>) => (
  <Svg
    width={width ?? 40}
    height={height ?? 40}
    viewBox="0 0 40 40"
    fill="none">
    <Path
      d="M33.3333 5H6.66659C4.82825 5 3.33325 6.495 3.33325 8.33333V21.6667V23.3333V31.6667C3.33325 33.5067 4.82659 35 6.66659 35H33.3333C35.1733 35 36.6666 33.5067 36.6666 31.6667V23.3333V21.6667V8.33333C36.6666 6.495 35.1716 5 33.3333 5ZM31.6666 20H26.6666H26.4299C25.6866 22.87 23.1016 25 19.9999 25C16.8983 25 14.3133 22.87 13.5699 20H13.3333H6.66659V8.33333H33.3333V20H31.6666Z"
      fill="#CDD0D5"
    />
  </Svg>
);
export default Inbox;
