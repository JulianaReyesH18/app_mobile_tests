import React from 'react';
import Svg, {Path} from 'react-native-svg';

interface KeyboardOpenIconProps {
  width?: number;
  height?: number;
  color?: string;
}

const KeyboardOpenIcon: React.FC<KeyboardOpenIconProps> = ({
  width = 20,
  height = 20,
  color = 'black',
}) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 20 20" fill="none">
      <Path
        d="M6.04998 1.66669H13.9417C14.4833 1.66669 14.9667 1.68338 15.4 1.74171C17.7083 2.00004 18.3333 3.08336 18.3333 6.05003V11.3167C18.3333 14.2834 17.7083 15.3667 15.4 15.625C14.9667 15.6834 14.4917 15.7 13.9417 15.7H6.04998C5.50832 15.7 5.02498 15.6834 4.59165 15.625C2.28332 15.3667 1.65833 14.2834 1.65833 11.3167V6.05003C1.65833 3.08336 2.28332 2.00004 4.59165 1.74171C5.02498 1.68338 5.50832 1.66669 6.04998 1.66669Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M6.99988 9C8.37202 9 9.49988 10.3034 9.49988 11.5717V12H4.49988V11.5717C4.49988 10.3034 5.62774 9 6.99988 9Z"
        fill="#0A0D14"
      />
      <Path
        d="M11.9999 7H15.0665"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="square"
        strokeLinejoin="round"
      />
      <Path
        d="M11.9999 11H14.8916"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="square"
        strokeLinejoin="round"
      />
      <Path
        d="M5.83331 18.3333H14.1666"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default KeyboardOpenIcon;
