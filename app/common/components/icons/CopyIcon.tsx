import * as React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

function CopyIcon(props: SvgProps) {
  return (
    <Svg width={20} height={20} viewBox="0 0 20 20" fill="none" {...props}>
      <Path
        d="M6.666 7.167h.5V3.333c0-.643.524-1.167 1.167-1.167h8.333c.643 0 1.167.524 1.167 1.167v8.334c0 .643-.524 1.166-1.167 1.166h-3.833v3.833c0 .643-.524 1.167-1.167 1.167H3.333a1.168 1.168 0 01-1.167-1.166V8.332c0-.643.524-1.167 1.167-1.167h3.333zm-3.833 9.5v.5h9.335v-.5l-.002-8.334v-.5H2.833v8.833zm13.833-4.5h.5V2.832H7.833v4.333h3.833c.643 0 1.167.524 1.167 1.167v3.833h3.833z"
        fill="#484848"
        stroke="#0A0D14"
      />
    </Svg>
  );
}

export default CopyIcon;
