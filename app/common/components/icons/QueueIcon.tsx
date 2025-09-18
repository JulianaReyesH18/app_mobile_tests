import * as React from 'react';
import Svg, {Path, G, SvgProps} from 'react-native-svg';
import tw from 'styles';

function QueueIcon({
  width,
  height,
  color = tw.color('textPrimary'),
  ...props
}: SvgProps) {
  return (
    <Svg
      width={width ?? 16}
      height={height ?? 17}
      viewBox={`0 0 ${width ?? 16} ${height ?? 17}`}
      fill="none"
      {...props}>
      <G id="icons / bx-send">
        <Path
          id="Vector"
          d="M8.00016 4.93164C6.02216 4.93164 4.3795 6.37631 4.06083 8.26497H1.3335V9.59831H4.0615C4.38083 11.4863 6.02283 12.9303 8.00083 12.9303C9.97883 12.9303 11.6208 11.4863 11.9402 9.59831H14.6668V8.26497H11.9402C11.6215 6.37631 9.97883 4.93164 8.00016 4.93164ZM8.00016 11.597C6.53016 11.597 5.33416 10.401 5.33416 8.93097C5.33416 7.46097 6.53016 6.26497 8.00016 6.26497C9.47083 6.26497 10.6668 7.46097 10.6668 8.93097C10.6668 10.401 9.47083 11.597 8.00016 11.597Z"
          fill={color}
        />
      </G>
    </Svg>
  );
}

export default QueueIcon;
