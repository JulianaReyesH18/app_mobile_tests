import React from 'react';
import Svg, {Path} from 'react-native-svg';

const WarningIcon = () => {
  return (
    <Svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <Path
        d="M7.99955 14.6673C11.6662 14.6673 14.6662 11.6673 14.6662 8.00065C14.6662 4.33398 11.6662 1.33398 7.99955 1.33398C4.33289 1.33398 1.33289 4.33398 1.33289 8.00065C1.33289 11.6673 4.33289 14.6673 7.99955 14.6673Z"
        stroke="#E18B00"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M8 5.33398V8.66732"
        stroke="#E18B00"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M7.99634 10.666H8.00233"
        stroke="#E18B00"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default WarningIcon;
