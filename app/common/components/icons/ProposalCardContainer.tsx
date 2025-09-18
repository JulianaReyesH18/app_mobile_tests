import * as React from 'react';
import {View} from 'react-native';
import Svg, {Path, G} from 'react-native-svg';
import tw from 'styles';

interface ProposalCardContainerProps {
  width?: number;
  height?: number;
  children?: React.ReactNode;
  fill?: string;
  stroke?: string;
}

function ProposalCardContainer({
  width = 380,
  height = 571,
  fill = tw.color('white'),
  stroke = tw.color('black/0.6'),
  ...props
}: ProposalCardContainerProps) {
  const bumpHeightReduction = 71 / 2; // Reduce the bump height by half

  return (
    <View style={{width, height}}>
      <Svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        fill="none"
        style={tw`absolute`}>
        <G id="icons / bx-check">
          <Path
            id="Vector"
            d={`M 14 1 
            H ${width - 14} 
            A 12 12 0 0 1 ${width - 2} 13 
            V ${height - 12} 
            A 12 12 0 0 1 ${width - 14} ${height - 1} 
            H ${width * 0.71} 
            C ${width * 0.63} ${height - 1}, ${width * 0.58} ${
              height - bumpHeightReduction
            }, ${width * 0.5} ${height - bumpHeightReduction}
            C ${width * 0.42} ${height - bumpHeightReduction}, ${
              width * 0.37
            } ${height - 1}, ${width * 0.29} ${height - 1}
            H 14 
            A 12 12 0 0 1 2 ${height - 12} 
            V 13 
            A 12 12 0 0 1 14 1 
            Z`}
            fill={fill}
            stroke={stroke}
            strokeWidth="5"
          />
        </G>
      </Svg>
      {props.children}
    </View>
  );
}

export default ProposalCardContainer;
