import * as React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';
import tw from 'styles';

function ClockIconFilled({
  width = 42,
  height = 42,
  fill = tw.color('white'),
  ...props
}: SvgProps) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 42 42"
      fill="none"
      {...props}>
      <Path
        d="M21.5 3.5C11.8505 3.5 4 11.3505 4 21C4 30.6495 11.8505 38.5 21.5 38.5C31.1495 38.5 39 30.6495 39 21C39 11.3505 31.1495 3.5 21.5 3.5ZM27.2628 29.2373L19.75 21.7245V10.5H23.25V20.2755L29.7373 26.7628L27.2628 29.2373Z"
        fill={fill}
      />
    </Svg>
  );
}

export default ClockIconFilled;
