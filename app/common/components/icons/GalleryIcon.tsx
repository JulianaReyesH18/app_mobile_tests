import * as React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

function GalleryIcon({width = 21, height = 20, ...props}: SvgProps) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 21 20"
      fill="none"
      {...props}>
      <Path
        d="M8.00008 18.3333H13.0001C17.1667 18.3333 18.8334 16.6667 18.8334 12.5V7.49999C18.8334 3.33332 17.1667 1.66666 13.0001 1.66666H8.00008C3.83341 1.66666 2.16675 3.33332 2.16675 7.49999V12.5C2.16675 16.6667 3.83341 18.3333 8.00008 18.3333Z"
        stroke="#292D32"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M7.99992 8.33333C8.92039 8.33333 9.66659 7.58714 9.66659 6.66667C9.66659 5.74619 8.92039 5 7.99992 5C7.07944 5 6.33325 5.74619 6.33325 6.66667C6.33325 7.58714 7.07944 8.33333 7.99992 8.33333Z"
        stroke="#292D32"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M2.7251 15.7917L6.83343 13.0333C7.49176 12.5917 8.44176 12.6417 9.03343 13.15L9.30843 13.3917C9.95843 13.95 11.0084 13.95 11.6584 13.3917L15.1251 10.4167C15.7751 9.85834 16.8251 9.85834 17.4751 10.4167L18.8334 11.5833"
        stroke="#292D32"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default GalleryIcon;
