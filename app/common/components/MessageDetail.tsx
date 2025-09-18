import React from 'react';
import Svg, {Path, G} from 'react-native-svg';

type MessageDetailProps = {
  width?: number;
  height?: number;
};

const MessageDetail = ({
  width = 15,
  height = 15,
  ...props
}: MessageDetailProps) => {
  return (
    <Svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      {...props}>
      <G id="icons / bxs-message-square-detail">
        <Path
          id="Vector"
          d="M9.25 9.875H9.75V9.375V8.125V7.625H9.25H4.875H4.375V8.125V9.375V9.875H4.875H9.25ZM11.125 7.375H11.625V6.875V5.625V5.125H11.125H4.875H4.375V5.625V6.875V7.375H4.875H11.125ZM5.5 1.75H10.5C12.292 1.75 13.75 3.20802 13.75 5V10C13.75 11.792 12.292 13.25 10.5 13.25H2.375C2.30552 13.25 2.25 13.1945 2.25 13.125V5C2.25 3.20802 3.70802 1.75 5.5 1.75Z"
          fill="#0A0D14"
          stroke="#4B5563"
        />
      </G>
    </Svg>
  );
};

export default MessageDetail;
