import * as React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

function DeleteIcon({
  width = 24,
  height = 24,
  stroke = '#F75050',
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
        d="M19.5 6.98332C16.725 6.70832 13.9333 6.56665 11.15 6.56665C9.5 6.56665 7.85 6.64998 6.2 6.81665L4.5 6.98332"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M9.08337 6.14166L9.26671 5.05C9.40004 4.25833 9.50004 3.66666 10.9084 3.66666H13.0917C14.5 3.66666 14.6084 4.29166 14.7334 5.05833L14.9167 6.14166"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M17.7084 9.61668L17.1667 18.0083C17.0751 19.3167 17.0001 20.3333 14.6751 20.3333H9.32508C7.00008 20.3333 6.92508 19.3167 6.83341 18.0083L6.29175 9.61668"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M10.6083 15.75H13.3833"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M9.91663 12.4167H14.0833"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default DeleteIcon;
