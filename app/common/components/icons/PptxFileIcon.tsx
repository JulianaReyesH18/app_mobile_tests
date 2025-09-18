import React from 'react';
import Svg, {
  G,
  Path,
  Defs,
  Filter,
  FeFlood,
  FeColorMatrix,
  FeOffset,
  FeGaussianBlur,
  FeComposite,
  FeBlend,
  ClipPath,
  Rect,
  SvgProps,
} from 'react-native-svg';

const PptxFileIcon = ({width, height, ...props}: SvgProps) => (
  <Svg
    width={width ?? 32}
    height={height ?? 33}
    viewBox="0 0 32 33"
    fill="none"
    {...props}>
    <Defs>
      <Filter
        id="filter0_d_78_3451"
        x="18.6682"
        y="-0.251123"
        width="10.1299"
        height="9.56504"
        filterUnits="userSpaceOnUse">
        <FeFlood floodOpacity="0" result="BackgroundImageFix" />
        <FeColorMatrix
          in="SourceAlpha"
          type="matrix"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
          result="hardAlpha"
        />
        <FeOffset dx="-0.799951" dy="0.799951" />
        <FeGaussianBlur stdDeviation="0.799951" />
        <FeComposite in2="hardAlpha" operator="out" />
        <FeColorMatrix
          type="matrix"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0"
        />
        <FeBlend
          mode="normal"
          in2="BackgroundImageFix"
          result="effect1_dropShadow_78_3451"
        />
        <FeBlend
          mode="normal"
          in="SourceGraphic"
          in2="effect1_dropShadow_78_3451"
          result="shape"
        />
      </Filter>
      <ClipPath id="clip0_78_3451">
        <Rect
          width="31.998"
          height="31.998"
          fill="white"
          transform="translate(0 0.548828)"
        />
      </ClipPath>
    </Defs>
    <G clipPath="url(#clip0_78_3451)">
      <Path
        d="M27.9979 6.91419V29.3471C27.9979 31.1143 26.5653 32.5469 24.7981 32.5469H7.19931C5.43211 32.5469 3.99951 31.1143 3.99951 29.3471V3.74863C3.99951 1.98143 5.43211 0.548828 7.19932 0.548828H21.0678L27.9979 6.91419Z"
        fill="#334667"
      />
      <G filter="url(#filter0_d_78_3451)">
        <Path
          d="M27.9981 6.91419H21.868C21.4262 6.91419 21.0681 6.55604 21.0681 6.11424V0.548828L27.9981 6.91419Z"
          fill="#E4E7EC"
        />
      </G>
      <Path
        d="M11.1044 21.3201C11.1044 21.6129 11.0372 21.8816 10.9028 22.1264C10.7684 22.3664 10.562 22.5608 10.2836 22.7096C10.0052 22.8584 9.65965 22.9328 9.24688 22.9328H8.48372V24.7471H7.2526V19.693H9.24688C9.65005 19.693 9.99083 19.7626 10.2692 19.9018C10.5476 20.041 10.7564 20.2329 10.8956 20.4777C11.0348 20.7225 11.1044 21.0033 11.1044 21.3201ZM9.15328 21.9536C9.38847 21.9536 9.56366 21.8984 9.67885 21.7881C9.79404 21.6777 9.85164 21.5217 9.85164 21.3201C9.85164 21.1185 9.79404 20.9625 9.67885 20.8521C9.56366 20.7417 9.38847 20.6865 9.15328 20.6865H8.48372V21.9536H9.15328ZM15.5971 21.3201C15.5971 21.6129 15.5299 21.8816 15.3955 22.1264C15.2611 22.3664 15.0547 22.5608 14.7763 22.7096C14.4979 22.8584 14.1523 22.9328 13.7396 22.9328H12.9764V24.7471H11.7453V19.693H13.7396C14.1427 19.693 14.4835 19.7626 14.7619 19.9018C15.0403 20.041 15.2491 20.2329 15.3883 20.4777C15.5275 20.7225 15.5971 21.0033 15.5971 21.3201ZM13.646 21.9536C13.8812 21.9536 14.0564 21.8984 14.1715 21.7881C14.2867 21.6777 14.3443 21.5217 14.3443 21.3201C14.3443 21.1185 14.2867 20.9625 14.1715 20.8521C14.0564 20.7417 13.8812 20.6865 13.646 20.6865H12.9764V21.9536H13.646ZM19.8738 19.693V20.6793H18.5346V24.7471H17.3035V20.6793H15.9644V19.693H19.8738ZM23.5874 24.7471L22.5579 23.1992L21.6508 24.7471H20.254L21.8739 22.1768L20.218 19.693H21.6508L22.6659 21.2193L23.5586 19.693H24.9554L23.3499 22.2416L25.0202 24.7471H23.5874Z"
        fill="white"
      />
    </G>
  </Svg>
);

export default PptxFileIcon;
