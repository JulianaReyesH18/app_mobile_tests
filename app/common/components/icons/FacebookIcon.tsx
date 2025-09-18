import * as React from 'react';
import Svg, {Path, SvgProps, G} from 'react-native-svg';

function FacebookIcon({fill, width, height, ...props}: SvgProps) {
  return (
    <Svg
      width={width ?? 21}
      height={height ?? 21}
      viewBox="0 0 21 21"
      fill="none"
      {...props}>
      <G id="Icon">
        <Path
          id="Union"
          d="M20.6216 10.8577C20.6216 5.30168 16.1168 0.796875 10.5608 0.796875C5.0048 0.796875 0.5 5.30168 0.5 10.8577C0.5 15.8789 4.17858 20.0413 8.98896 20.7969V13.7666H6.43376V10.8577H8.98896V8.64063C8.98896 6.1194 10.4915 4.7258 12.7891 4.7258C13.8899 4.7258 15.0416 4.92245 15.0416 4.92245V7.39843H13.7724C12.5232 7.39843 12.1327 8.17375 12.1327 8.97027V10.8576H14.9226L14.477 13.7665H12.1326V20.7968C16.943 20.0426 20.6216 15.8803 20.6216 10.8577Z"
          fill={fill ?? '#1977F3'}
        />
      </G>
    </Svg>
  );
}

export default FacebookIcon;
