import {
  Box,
  Group,
  Text,
  rect,
  rrect,
  useFont,
} from '@shopify/react-native-skia';
import React, {useId} from 'react';

interface MarkerProps {
  x: number;
  y: number;
  number: number;
}

const MARKER_FONT_SIZE = 14;
const MARKER_WIDTH = 30;
const MARKER_HEIGHT = 30;

const Marker: React.FC<MarkerProps> = ({x, y, number}) => {
  const id = useId();
  const markerfont = useFont(
    require('../../../../../../assets/fonts/Geist-Regular.ttf'),
    MARKER_FONT_SIZE,
  );

  return (
    <Group key={id}>
      <Box
        box={rrect(rect(x, y, MARKER_WIDTH, MARKER_HEIGHT), 6, 6)}
        color="#DDD6FE"
      />
      <Text
        x={x + 12}
        y={y + 20}
        text={number.toString()}
        font={markerfont}
        color="#6D28D9"
      />
    </Group>
  );
};

export default Marker;
