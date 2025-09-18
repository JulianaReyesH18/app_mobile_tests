import * as React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

const SwipeUpIcon = (props: SvgProps) => {
  return (
    <Svg width="20" height="21" viewBox="0 0 20 21" fill="none" {...props}>
      <Path
        d="M13.0089 15.2745C12.7623 18.1572 10.8349 19.3555 7.34294 19.3555L7.22377 19.3555C3.12627 19.3555 1.48544 17.7146 1.48544 13.6171L1.48544 7.64047C1.48544 3.54297 3.12627 1.90213 7.22377 1.90213L7.34294 1.90213C11.0279 1.90213 12.7238 3.2313 13.0263 6.4763L13.0281 8.0982"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M18.4859 2.04584L15.6833 2.04584L15.6833 4.90212"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M7.48572 8.90234C8.39607 10.6832 10.2487 11.9023 12.386 11.9023C15.4236 11.9023 17.886 9.43991 17.886 6.40234C17.886 4.82632 17.2231 3.40511 16.1609 2.40234"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </Svg>
  );
};

export default SwipeUpIcon;
