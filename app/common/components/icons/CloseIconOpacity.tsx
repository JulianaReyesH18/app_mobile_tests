import React from 'react';
import Svg, {Rect, Path, SvgProps} from 'react-native-svg';

const CloseIconOpacity = ({width = 32, height = 33, ...props}: SvgProps) => {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 32 33"
      fill="none"
      {...props}>
      <Rect y="0.820007" width="32" height="32" rx="16" fill="#EBEBEB" />
      <Path
        d="M20.192 11.164L15.949 15.406L11.707 11.164L10.293 12.578L14.535 16.82L10.293 21.062L11.707 22.476L15.949 18.234L20.192 22.476L21.606 21.062L17.364 16.82L21.606 12.578L20.192 11.164Z"
        fill="#20232D"
      />
    </Svg>
  );
};

export default CloseIconOpacity;
