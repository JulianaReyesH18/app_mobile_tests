import * as React from 'react';
import Svg, {Path, SvgProps, G} from 'react-native-svg';

function CommentCheckIcon({fill, width, height, ...props}: SvgProps) {
  return (
    <Svg
      width={width ?? 20}
      height={height ?? 20}
      viewBox="0 0 20 20"
      fill="none"
      {...props}>
      <G id="Icon">
        <Path
          id="Union"
          d="M5.00008 14.5H4.79297L4.64653 14.6464L2.16675 17.1262V3.33332C2.16675 2.6903 2.69039 2.16666 3.33341 2.16666H16.6667C17.3098 2.16666 17.8334 2.6903 17.8334 3.33332V13.3333C17.8334 13.9763 17.3098 14.5 16.6667 14.5H5.00008ZM8.8132 11.9485L9.16675 12.3021L9.5203 11.9485L14.6928 6.77604L15.0464 6.42249L14.6928 6.06894L13.5145 4.8906L13.1609 4.53705L12.8074 4.8906L9.16675 8.53122L7.60947 6.97394L7.25591 6.62038L6.90236 6.97394L5.72403 8.15227L5.37048 8.50582L5.72403 8.85938L8.8132 11.9485Z"
          fill={fill ?? '#20232D'}
          stroke={fill ?? '#20232D'}
        />
      </G>
    </Svg>
  );
}

export default CommentCheckIcon;
