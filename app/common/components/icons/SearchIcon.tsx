import * as React from 'react';
import Svg, {Path, SvgProps, G} from 'react-native-svg';

function SearchIcon({fill, width, height, ...props}: SvgProps) {
  return (
    <Svg
      width={width ?? 30}
      height={height ?? 30}
      viewBox="0 0 25 25"
      fill="none"
      {...props}>
      <G id="Icon">
        <Path
          id="Union"
          d="M10 18.5C11.846 18.5 13.543 17.865 14.897 16.812L19.293 21.208L20.707 19.794L16.311 15.398C17.365 14.043 18 12.346 18 10.5C18 6.089 14.411 2.5 10 2.5C5.589 2.5 2 6.089 2 10.5C2 14.911 5.589 18.5 10 18.5ZM10 4.5C13.309 4.5 16 7.191 16 10.5C16 13.809 13.309 16.5 10 16.5C6.691 16.5 4 13.809 4 10.5C4 7.191 6.691 4.5 10 4.5Z"
          fill={fill ?? '#0A0D14'}
        />
      </G>
    </Svg>
  );
}

export default SearchIcon;
