import * as React from 'react';
import Svg, {Path, SvgProps, G, Defs, Rect, ClipPath} from 'react-native-svg';
import tw from 'styles';

function UploadIcon({width, height, color, ...props}: SvgProps) {
  const defaultColor = tw.color('textPrimary');
  return (
    <Svg
      width={width ?? 20}
      height={height ?? 20}
      viewBox="0 0 20 20"
      fill="none"
      {...props}>
      <G id="Cloud upload" clip-path="url(#clip0_6081_25381)">
        <Path
          id="Vector"
          d="M16.125 8.36634C15.5583 5.49134 13.0333 3.33301 10 3.33301C7.59167 3.33301 5.5 4.69967 4.45833 6.69967C1.95 6.96634 0 9.09134 0 11.6663C0 14.4247 2.24167 16.6663 5 16.6663H15.8333C18.1333 16.6663 20 14.7997 20 12.4997C20 10.2997 18.2917 8.51634 16.125 8.36634ZM15.8333 14.9997H5C3.15833 14.9997 1.66667 13.508 1.66667 11.6663C1.66667 9.95801 2.94167 8.53301 4.63333 8.35801L5.525 8.26634L5.94167 7.47467C6.73333 5.94967 8.28333 4.99967 10 4.99967C12.1833 4.99967 14.0667 6.54967 14.4917 8.69134L14.7417 9.94134L16.0167 10.033C17.3167 10.1163 18.3333 11.208 18.3333 12.4997C18.3333 13.8747 17.2083 14.9997 15.8333 14.9997ZM6.66667 10.833H8.79167V13.333H11.2083V10.833H13.3333L10 7.49967L6.66667 10.833Z"
          fill={color ?? defaultColor}
        />
      </G>
      <Defs>
        <ClipPath id="clip0_6081_25381">
          <Rect width="20" height="20" fill="white" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default UploadIcon;
