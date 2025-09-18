import React from 'react';
import {View} from 'react-native';
import Svg, {Circle} from 'react-native-svg';
import OrbidiText from '@app/common/components/OrbidiText';
import tw from 'styles';

interface CircularProgressProps {
  size?: number;
  strokeWidth?: number;
  progress: number;
  color?: string;
  backgroundColor?: string;
}

const CircularProgress: React.FC<CircularProgressProps> = ({
  size = 100,
  strokeWidth = 10,
  progress,
  color = tw.color('stateSuccess'),
  backgroundColor = tw.color('parlem-background'),
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <View
      style={[
        tw`relative items-center justify-center`,
        {width: size, height: size},
      ]}>
      <Svg width={size} height={size}>
        <Circle fill="#00000099" cx={size / 2} cy={size / 2} r={radius} />
        <Circle
          stroke={backgroundColor}
          fill="none"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
        />
        <Circle
          stroke={color}
          fill="none"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          rotation="-90"
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>
      <View style={tw`absolute inset-0 flex items-center justify-center`}>
        <OrbidiText
          text={`${progress}%`}
          style={tw`text-3xl font-geistBold text-white pt-2`}
        />
      </View>
    </View>
  );
};

export default CircularProgress;
