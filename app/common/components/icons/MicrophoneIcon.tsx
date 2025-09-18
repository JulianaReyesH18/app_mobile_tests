import * as React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

function MicrophoneIcon({width = 20, height = 20, ...props}: SvgProps) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 20 20"
      fill="none"
      {...props}>
      <Path
        d="M9.86625 2.16969L9.9115 2.16756L9.95563 2.15732C9.98075 2.1515 10.0019 2.14941 10.0168 2.14941C11.5641 2.14941 12.8327 3.42391 12.8327 5.00025V10.0002C12.8327 11.5624 11.5615 12.8336 9.99935 12.8336C8.43716 12.8336 7.16602 11.5624 7.16602 10.0002V5.00025C7.16602 3.48314 8.36535 2.24052 9.86625 2.16969Z"
        fill="white"
        stroke="white"
      />
      <Path
        d="M9.16732 16.6092V18.3333H10.834V16.6092C14.1165 16.1967 16.6673 13.3942 16.6673 10H15.0007C15.0007 12.7575 12.7582 15 10.0007 15C7.24315 15 5.00065 12.7575 5.00065 10H3.33398C3.33398 13.3933 5.88482 16.1967 9.16732 16.6092Z"
        fill="white"
      />
    </Svg>
  );
}

export default MicrophoneIcon;
