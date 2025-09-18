import * as React from 'react';
import Svg, {Path, G, SvgProps} from 'react-native-svg';
import tw from 'styles';

function CarruselIcon({
  width,
  height,
  color = tw.color('textPrimary'),
  ...props
}: SvgProps) {
  return (
    <Svg
      width={width ?? 14}
      height={height ?? 14}
      viewBox={`0 0 ${width ?? 14} ${height ?? 14}`}
      fill="none"
      {...props}>
      <G id="carrusel-icon">
        <G id="Group">
          <Path
            id="Vector"
            d="M4.82008 5.60324H5.19406V5.22926V3.06926C5.19406 2.68018 5.511 2.36324 5.90008 2.36324H11.3001C11.6892 2.36324 12.0061 2.68018 12.0061 3.06926V8.46926C12.0061 8.85833 11.6892 9.17527 11.3001 9.17527H9.14008H8.76609V9.54926V11.7093C8.76609 12.0983 8.44915 12.4153 8.06008 12.4153H2.66008C2.271 12.4153 1.95406 12.0983 1.95406 11.7093V6.30926C1.95406 5.92018 2.271 5.60324 2.66008 5.60324H4.82008ZM2.28609 11.7093V12.0832H2.66008H8.06116H8.43522L8.43514 11.7092L8.43406 6.30918L8.43399 5.93527H8.06008H2.66008H2.28609V6.30926V11.7093ZM11.3001 8.84324H11.6741V8.46926V3.06926V2.69527H11.3001H5.90008H5.52609V3.06926V5.22926V5.60324H5.90008H8.06008C8.44915 5.60324 8.76609 5.92018 8.76609 6.30926V8.46926V8.84324H9.14008H11.3001Z"
            fill={color}
            stroke={color}
            stroke-width="0.747967"
          />
        </G>
      </G>
    </Svg>
  );
}

export default CarruselIcon;
