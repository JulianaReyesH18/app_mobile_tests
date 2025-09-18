import React from 'react';
import Svg, {Path} from 'react-native-svg';
import {ViewStyle} from 'react-native';

interface SendIconProps {
  size?: number;
  color?: string;
  style?: ViewStyle;
}

export const SendIcon: React.FC<SendIconProps> = ({
  size = 25,
  color = '#375DFB',
  style,
}) => {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 25 25"
      fill="none"
      style={style}>
      <Path
        d="M16.8217 2.44112L6.30237 5.77815C-0.768759 8.0362 -0.768759 11.7181 6.30237 13.965L9.42439 14.955L10.4612 17.9361C12.8143 24.688 16.6819 24.688 19.0351 17.9361L22.5415 7.90272C24.1025 3.39773 21.5397 0.939455 16.8217 2.44112ZM17.1945 8.42552L12.7677 12.6747C12.593 12.8415 12.3717 12.9194 12.1503 12.9194C11.929 12.9194 11.7077 12.8415 11.5329 12.6747C11.1951 12.3521 11.1951 11.8182 11.5329 11.4956L15.9597 7.24644C16.2975 6.92386 16.8566 6.92386 17.1945 7.24644C17.5323 7.56902 17.5323 8.10294 17.1945 8.42552Z"
        fill={color}
      />
    </Svg>
  );
};
