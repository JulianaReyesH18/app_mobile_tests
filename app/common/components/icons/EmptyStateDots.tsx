import * as React from 'react';
import Svg, {Circle} from 'react-native-svg';

interface EmptyStateDotsProps {
  width?: number;
  height?: number;
}

const EmptyStateDots = ({width, height}: Readonly<EmptyStateDotsProps>) => (
  <Svg
    width={width ?? 164}
    height={height ?? 108}
    viewBox="0 0 164 108"
    fill="none">
    <Circle opacity="0.6" cx="41" cy="65" r="3" fill="#6E3FF3" />
    <Circle opacity="0.6" cx="61" cy="45" r="3" fill="#375DFB" />
    <Circle cx="81" cy="25" r="3" fill="#375DFB" />
    <Circle cx="101" cy="45" r="3" fill="#6E3FF3" />
    <Circle opacity="0.6" cx="121" cy="55" r="3" fill="#375DFB" />
    <Circle opacity="0.6" cx="111" cy="65" r="3" fill="#6E3FF3" />
    <Circle opacity="0.6" cx="141" cy="75" r="3" fill="#375DFB" />
    <Circle opacity="0.4" cx="127" cy="81" r="3" fill="#375DFB" />
    <Circle opacity="0.4" cx="151" cy="105" r="3" fill="#38C793" />
    <Circle cx="161" cy="65" r="3" fill="#375DFB" />
    <Circle cx="151" cy="45" r="3" fill="#6E3FF3" />
    <Circle cx="131" cy="19" r="3" fill="#38C793" />
    <Circle cx="122" cy="29" r="3" fill="#375DFB" />
    <Circle cx="42" cy="29" r="3" fill="#375DFB" />
    <Circle cx="22" cy="49" r="3" fill="#375DFB" />
    <Circle cx="25" cy="60" r="3" fill="#F27B2C" />
    <Circle opacity="0.4" cx="35" cy="80" r="3" fill="#38C793" />
    <Circle opacity="0.4" cx="55" cy="80" r="3" fill="#38C793" />
    <Circle opacity="0.4" cx="77" cy="69" r="3" fill="#F27B2C" />
    <Circle opacity="0.6" cx="87" cy="59" r="3" fill="#F27B2C" />
    <Circle cx="57" cy="13" r="3" fill="#F27B2C" />
    <Circle cx="107" cy="3" r="3" fill="#F27B2C" />
    <Circle opacity="0.4" cx="13" cy="94" r="3" fill="#38C793" />
    <Circle cx="3" cy="74" r="3" fill="#375DFB" />
  </Svg>
);
export default EmptyStateDots;
