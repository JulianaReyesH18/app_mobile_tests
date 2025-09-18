import * as React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

function DownloadIcon(props: SvgProps) {
  return (
    <Svg width={21} height={20} viewBox="0 0 21 20" fill="none" {...props}>
      <Path
        d="M10.833 9.167v.5h1.96l-2.294 2.866-2.293-2.866h1.96V3.834h.667v5.333z"
        fill="#484848"
        stroke="#0A0D14"
      />
      <Path
        d="M17.166 15H3.833V9.166H2.166V15c0 .919.748 1.666 1.667 1.666h13.333c.92 0 1.667-.747 1.667-1.666V9.166h-1.667V15z"
        fill="#484848"
      />
    </Svg>
  );
}

export default DownloadIcon;
