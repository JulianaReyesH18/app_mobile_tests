import * as React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

const PencilIcon = (props: SvgProps) => {
  return (
    <Svg width="20" height="20" viewBox="0 0 20 20" fill="none" {...props}>
      <Path
        d="M12.0054 2.79516L3.71195 11.0898C3.39621 11.4056 3.08047 12.0267 3.01732 12.4793L2.56476 15.6477C2.39636 16.7951 3.20677 17.595 4.35396 17.4372L7.52191 16.9845C7.96395 16.9214 8.58491 16.6056 8.91118 16.2898L17.2047 7.99512C18.636 6.56355 19.3096 4.90041 17.2047 2.79516C15.0997 0.68991 13.4368 1.36359 12.0054 2.79516Z"
        stroke="white"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M10.5426 4.45703C11.2207 6.87606 13.1135 8.76877 15.5426 9.45703"
        stroke="white"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default PencilIcon;
