import * as React from 'react';
import Svg, {Path, G, SvgProps} from 'react-native-svg';

function TrashIcon({width, height, fill = '#0A0D14', ...props}: SvgProps) {
  return (
    <Svg
      width={width ?? 20}
      height={height ?? 20}
      viewBox={`0 0 ${width ?? 20} ${height ?? 20}`}
      fill="#fff"
      {...props}>
      <G id="icons / bx-trash">
        <Path
          id="Vector"
          d="M4.16911 16.6667C4.16911 17.5859 4.91661 18.3334 5.83577 18.3334H14.1691C15.0883 18.3334 15.8358 17.5859 15.8358 16.6667V6.66669H17.5024V5.00002H15.0024H14.1691V3.33335C14.1691 2.41419 13.4216 1.66669 12.5024 1.66669H7.50244C6.58327 1.66669 5.83577 2.41419 5.83577 3.33335V5.00002H5.00244H2.50244V6.66669H4.16911V16.6667ZM7.50244 3.33335H12.5024V5.00002H7.50244V3.33335ZM6.66911 6.66669H13.3358H14.1691L14.1699 16.6667H5.83577V6.66669H6.66911Z"
          fill={fill}
        />
        <Path
          id="Vector_2"
          d="M7.50244 8.33331H9.16911V15H7.50244V8.33331ZM10.8358 8.33331H12.5024V15H10.8358V8.33331Z"
          fill={fill}
        />
      </G>
    </Svg>
  );
}

export default TrashIcon;
