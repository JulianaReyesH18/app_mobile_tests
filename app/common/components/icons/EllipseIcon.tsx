import React from 'react';
import Svg, {Circle, Defs, LinearGradient, Stop} from 'react-native-svg';

interface EllipseIconProps {
  width?: number;
  height?: number;
}

const EllipseIcon: React.FC<EllipseIconProps> = ({
  width = 216,
  height = 216,
}) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 216 216" fill="none">
      <Circle cx="108" cy="108" r="108" fill="url(#paint0_linear_63_1459)" />
      <Defs>
        <LinearGradient
          id="paint0_linear_63_1459"
          x1="108"
          y1="216"
          x2="108"
          y2="0"
          gradientUnits="userSpaceOnUse">
          <Stop stopColor="#EBF1FF" />
          <Stop offset="1" stopColor="#C1D4FF" />
        </LinearGradient>
      </Defs>
    </Svg>
  );
};

export default EllipseIcon;
