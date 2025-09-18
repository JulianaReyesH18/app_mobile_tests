import * as React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';
import tw from 'styles';

function ClockIcon({
  width = 24,
  height = 24,
  fill = tw.color('lastActionIcon'),
  ...props
}: SvgProps) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      {...props}>
      <Path
        d="M12.5 2C6.986 2 2.5 6.486 2.5 12C2.5 17.514 6.986 22 12.5 22C18.014 22 22.5 17.514 22.5 12C22.5 6.486 18.014 2 12.5 2ZM12.5 20C8.089 20 4.5 16.411 4.5 12C4.5 7.589 8.089 4 12.5 4C16.911 4 20.5 7.589 20.5 12C20.5 16.411 16.911 20 12.5 20Z"
        fill={fill}
      />
      <Path
        d="M13.5 7H11.5V12.414L14.793 15.707L16.207 14.293L13.5 11.586V7Z"
        fill={fill}
      />
    </Svg>
  );
}

export default ClockIcon;
