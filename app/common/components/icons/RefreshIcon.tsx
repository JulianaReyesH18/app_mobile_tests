import * as React from 'react';
import Svg, {Path, G, SvgProps} from 'react-native-svg';

function RefreshIcon({
  width = 24,
  height = 24,
  color = '#fff',
  ...props
}: SvgProps) {
  const scale = (width as number) / 24; // Assuming the original SVG is 24x24

  return (
    <Svg
      width={width ?? 24}
      height={height ?? 24}
      viewBox={`0 0 ${width ?? 24} ${height ?? 24}`}
      fill="none"
      {...props}>
      <G id="Icon">
        <Path
          id="Union"
          d={`M${10.45 * scale} ${13.55 * scale}
             L${7.5 * scale} ${12.225 * scale}
             C${7.4 * scale} ${12.175 * scale} ${7.35 * scale} ${12 * scale} ${
            7.35 * scale
          } ${12 * scale}
             C${7.4 * scale} ${11.9 * scale} ${7.5 * scale} ${11.775 * scale} ${
            10.45 * scale
          } ${10.425 * scale}
             L${11.775 * scale} ${7.5 * scale}
             C${11.825 * scale} ${7.4 * scale} ${11.9 * scale} ${
            7.35 * scale
          } ${12 * scale} ${7.35 * scale}
             C${12.1 * scale} ${7.35 * scale} ${12.175 * scale} ${
            7.4 * scale
          } ${12.225 * scale} ${7.5 * scale}
             L${13.575 * scale} ${10.425 * scale}
             L${16.5 * scale} ${11.775 * scale}
             C${16.6 * scale} ${11.825 * scale} ${16.65 * scale} ${
            11.9 * scale
          } ${16.65 * scale} ${12 * scale}
             C${16.65 * scale} ${12.1 * scale} ${16.6 * scale} ${
            12.175 * scale
          } ${16.5 * scale} ${12.225 * scale}
             L${13.575 * scale} ${13.55 * scale}
             L${12.225 * scale} ${16.5 * scale}
             C${12.175 * scale} ${16.6 * scale} ${12.1 * scale} ${
            16.65 * scale
          } ${12 * scale} ${16.65 * scale}
             C${11.9 * scale} ${16.65 * scale} ${11.825 * scale} ${
            16.6 * scale
          } ${11.775 * scale} ${16.5 * scale}
             L${10.45 * scale} ${13.55 * scale}
             Z
             M${12 * scale} ${23 * scale}
             C${10.1333 * scale} ${23 * scale} ${8.41667 * scale} ${
            22.575 * scale
          } ${6.85 * scale} ${21.725 * scale}
             C${5.28333 * scale} ${20.875 * scale} ${4 * scale} ${
            19.7417 * scale
          } ${3 * scale} ${18.325 * scale}
             V${20 * scale}
             C${3 * scale} ${20.2833 * scale} ${2.90417 * scale} ${
            20.5208 * scale
          } ${2.7125 * scale} ${20.7125 * scale}
             C${2.52083 * scale} ${20.9042 * scale} ${2.28333 * scale} ${
            21 * scale
          } ${2 * scale} ${21 * scale}
             C${1.71667 * scale} ${21 * scale} ${1.47917 * scale} ${
            20.9042 * scale
          } ${1.2875 * scale} ${20.7125 * scale}
             C${1.09583 * scale} ${20.5208 * scale} ${1 * scale} ${
            20.2833 * scale
          } ${1 * scale} ${20 * scale}
             V${16 * scale}
             C${1 * scale} ${15.7167 * scale} ${1.09583 * scale} ${
            15.4792 * scale
          } ${1.2875 * scale} ${15.2875 * scale}
             C${1.47917 * scale} ${15.0958 * scale} ${1.71667 * scale} ${
            15 * scale
          } ${2 * scale} ${15 * scale}
             H${6 * scale}
             C${6.28333 * scale} ${15 * scale} ${6.52083 * scale} ${
            15.0958 * scale
          } ${6.7125 * scale} ${15.2875 * scale}
             C${6.90417 * scale} ${15.4792 * scale} ${7 * scale} ${
            15.7167 * scale
          } ${7 * scale} ${16 * scale}
             C${7 * scale} ${16.2833 * scale} ${6.90417 * scale} ${
            16.5208 * scale
          } ${6.7125 * scale} ${16.7125 * scale}
             C${6.52083 * scale} ${16.9042 * scale} ${6.28333 * scale} ${
            17 * scale
          } ${6 * scale} ${17 * scale}
             H${4.525 * scale}
             C${5.325 * scale} ${18.2 * scale} ${6.37917 * scale} ${
            19.1667 * scale
          } ${7.6875 * scale} ${19.9 * scale}
             C${8.99583 * scale} ${20.6333 * scale} ${10.4333 * scale} ${
            21 * scale
          } ${12 * scale} ${21 * scale}
             C${14.35 * scale} ${21 * scale} ${16.3708 * scale} ${
            20.2167 * scale
          } ${18.0625 * scale} ${18.65 * scale}
             C${19.7542 * scale} ${17.0833 * scale} ${20.7167 * scale} ${
            15.1583 * scale
          } ${20.95 * scale} ${12.875 * scale}
             C${20.9833 * scale} ${12.6083 * scale} ${21.1 * scale} ${
            12.3958 * scale
          } ${21.3 * scale} ${12.2375 * scale}
             C${21.5 * scale} ${12.0792 * scale} ${21.7333 * scale} ${
            12 * scale
          } ${22 * scale} ${12 * scale}
             C${22.2833 * scale} ${12 * scale} ${22.525 * scale} ${
            12.0875 * scale
          } ${22.725 * scale} ${12.2625 * scale}
             C${22.925 * scale} ${12.4375 * scale} ${23.0083 * scale} ${
            12.65 * scale
          } ${22.975 * scale} ${12.9 * scale}
             C${22.8583 * scale} ${14.3167 * scale} ${22.4917 * scale} ${
            15.6375 * scale
          } ${21.875 * scale} ${16.8625 * scale}
             C${21.2583 * scale} ${18.0875 * scale} ${20.4583 * scale} ${
            19.1542 * scale
          } ${19.475 * scale} ${20.0625 * scale}
             C${18.4917 * scale} ${20.9708 * scale} ${17.3625 * scale} ${
            21.6875 * scale
          } ${16.0875 * scale} ${22.2125 * scale}
             C${14.8125 * scale} ${22.7375 * scale} ${13.45 * scale} ${
            23 * scale
          } ${12 * scale} ${23 * scale}
             Z
             M${12 * scale} ${3 * scale}
             C${9.65 * scale} ${3 * scale} ${7.62917 * scale} ${
            3.78333 * scale
          } ${5.9375 * scale} ${5.35 * scale}
             C${4.24583 * scale} ${6.91667 * scale} ${3.28333 * scale} ${
            8.84167 * scale
          } ${3.05 * scale} ${11.125 * scale}
             C${3.01667 * scale} ${11.3917 * scale} ${2.9 * scale} ${
            11.6042 * scale
          } ${2.7 * scale} ${11.7625 * scale}
             C${2.5 * scale} ${11.9208 * scale} ${2.26667 * scale} ${
            12 * scale
          } ${2 * scale} ${12 * scale}
             C${1.71667 * scale} ${12 * scale} ${1.475 * scale} ${
            11.9125 * scale
          } ${1.275 * scale} ${11.7375 * scale}
             C${1.075 * scale} ${11.5625 * scale} ${0.991667 * scale} ${
            11.35 * scale
          } ${1.025 * scale} ${11.1 * scale}
             C${1.14167 * scale} ${9.68333 * scale} ${1.50833 * scale} ${
            8.3625 * scale
          } ${2.125 * scale} ${7.1375 * scale}
             C${2.74167 * scale} ${5.9125 * scale} ${3.54167 * scale} ${
            4.84583 * scale
          } ${4.525 * scale} ${3.9375 * scale}
             C${5.50833 * scale} ${3.02917 * scale} ${6.6375 * scale} ${
            2.3125 * scale
          } ${7.9125 * scale} ${1.7875 * scale}
             C${9.1875 * scale} ${1.2625 * scale} ${10.55 * scale} ${
            1 * scale
          } ${12 * scale} ${1 * scale}
             C${13.8667 * scale} ${1 * scale} ${15.5833 * scale} ${
            1.425 * scale
          } ${17.15 * scale} ${2.275 * scale}
             C${18.7167 * scale} ${3.125 * scale} ${20 * scale} ${
            4.25833 * scale
          } ${21 * scale} ${5.675 * scale}
             V${4 * scale}
             C${21 * scale} ${3.71667 * scale} ${21.0958 * scale} ${
            3.47917 * scale
          } ${21.2875 * scale} ${3.2875 * scale}
             C${21.4792 * scale} ${3.09583 * scale} ${21.7167 * scale} ${
            3 * scale
          } ${22 * scale} ${3 * scale}
             C${22.2833 * scale} ${3 * scale} ${22.5208 * scale} ${
            3.09583 * scale
          } ${22.7125 * scale} ${3.2875 * scale}
             C${22.9042 * scale} ${3.47917 * scale} ${23 * scale} ${
            3.71667 * scale
          } ${23 * scale} ${4 * scale}
             V${8 * scale}
             C${23 * scale} ${8.28333 * scale} ${22.9042 * scale} ${
            8.52083 * scale
          } ${22.7125 * scale} ${8.7125 * scale}
             C${22.5208 * scale} ${8.90417 * scale} ${22.2833 * scale} ${
            9 * scale
          } ${22 * scale} ${9 * scale}
             H${18 * scale}
             C${17.7167 * scale} ${9 * scale} ${17.4792 * scale} ${
            8.90417 * scale
          } ${17.2875 * scale} ${8.7125 * scale}
             C${17.0958 * scale} ${8.52083 * scale} ${17 * scale} ${
            8.28333 * scale
          } ${17 * scale} ${8 * scale}
             C${17 * scale} ${7.71667 * scale} ${17.0958 * scale} ${
            7.47917 * scale
          } ${17.2875 * scale} ${7.2875 * scale}
             C${17.4792 * scale} ${7.09583 * scale} ${17.7167 * scale} ${
            7 * scale
          } ${18 * scale} ${7 * scale}
             H${19.475 * scale}
             C${18.675 * scale} ${5.8 * scale} ${17.6208 * scale} ${
            4.83333 * scale
          } ${16.3125 * scale} ${4.1 * scale}
             C${15.0042 * scale} ${3.36667 * scale} ${13.5667 * scale} ${
            3 * scale
          } ${12 * scale} ${3 * scale}
             Z`}
          fill={color}
        />
      </G>
    </Svg>
  );
}

export default RefreshIcon;
