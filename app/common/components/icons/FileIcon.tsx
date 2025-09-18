import React from 'react';
import Svg, {G, Path, SvgProps} from 'react-native-svg';

const FileIcon = ({width = 22, height = 23, ...props}: SvgProps) => {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 22 23"
      fill="none"
      {...props}>
      <G id="Group 277">
        <G id="Group 262">
          <Path
            id="Vector"
            d="M18.3335 9.80648V18.9731C18.3335 19.4594 18.1404 19.9257 17.7966 20.2695C17.4528 20.6133 16.9864 20.8065 16.5002 20.8065H5.50016C5.01393 20.8065 4.54775 20.6133 4.20393 20.2695C3.86012 19.9257 3.66682 19.4594 3.66682 18.9731V4.30648C3.66682 3.82025 3.86012 3.35393 4.20393 3.01011C4.54775 2.6663 5.01393 2.47314 5.50016 2.47314H11.0002"
            stroke="black"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <Path
            id="Vector_2"
            d="M18.3332 9.80648H12.8332C12.3469 9.80648 11.8808 9.61332 11.5369 9.26951C11.1931 8.92569 10.9998 8.45937 10.9998 7.97314V2.47314L18.3332 9.80648Z"
            stroke="black"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </G>
      </G>
    </Svg>
  );
};

export default FileIcon;
