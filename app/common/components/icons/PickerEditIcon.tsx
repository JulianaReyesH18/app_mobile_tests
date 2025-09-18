import * as React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';
import tw from 'styles';

function PickerEditIcon({
  width,
  height,
  color = tw.color('white'),
  ...props
}: SvgProps) {
  return (
    <Svg
      width={width ?? 22}
      height={height ?? 22}
      viewBox={`0 0 22 22`}
      fill="transparent"
      {...props}>
      <Path
        d="M14.0896 2.72703C15.2612 1.55546 17.1607 1.55546 18.3323 2.72703L19.8791 4.27386C21.0507 5.44544 21.0507 7.34493 19.8791 8.51651L9.64758 18.748C9.39945 18.9961 9.07219 19.1494 8.72272 19.1812L4.68776 19.548C3.75485 19.6328 2.9733 18.8513 3.05811 17.9184L3.42493 13.8834C3.4567 13.5339 3.60998 13.2067 3.85811 12.9585L14.0896 2.72703Z"
        stroke={color}
        stroke-width="1.5"
      />
      <Path
        d="M12.2812 4.69946V4.69946C13.3269 7.31367 15.3983 9.38507 18.0125 10.4307V10.4307"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </Svg>
  );
}

export default PickerEditIcon;
