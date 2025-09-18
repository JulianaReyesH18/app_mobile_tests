import React from 'react';
import Svg, {Path} from 'react-native-svg';

type MessageDetailAltProps = {
  width?: number;
  height?: number;
};

const MessageDetailAlt = ({
  width = 15,
  height = 15,
  ...props
}: MessageDetailAltProps) => {
  return (
    <Svg width={width} height={height} fill="#fff" {...props}>
      <Path
        stroke="#fff"
        d="M6.333 15v-.5h-3a1.168 1.168 0 0 1-1.166-1.167v-10c0-.643.523-1.166 1.166-1.166h13.334c.643 0 1.166.523 1.166 1.166v10c0 .643-.523 1.167-1.166 1.167h-5.741l-.12.071-4.473 2.685V15Zm10.334-1.167h.5v-11H2.833v11H7V16.077l.757-.454 2.984-1.79h5.926Z"
      />
      <Path d="M5.833 5.833h8.334V7.5H5.833V5.833Zm0 3.334h5.834v1.666H5.833V9.167Z" />
    </Svg>
  );
};

export default MessageDetailAlt;
