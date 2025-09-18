import React, {FC, useId, useMemo, useState} from 'react';
import {
  Group,
  Box,
  Paragraph,
  Skia,
  TextAlign,
  rrect,
  rect,
  useFonts,
  useFont,
} from '@shopify/react-native-skia';

export interface FloatInputProps {
  content: string;
  x: number;
  y: number;
}

export const INPUT_BOX_WIDTH = 120;
export const INPUT_BOX_HEIGHT = 110;
export const MAX_CHARACTERS = 115;
const FLOAT_INPUT_FONT_SIZE = 12;
const yDisplacementSize = 7;

const FloatInput: FC<FloatInputProps> = ({content = '', x, y}) => {
  const key = useId();
  const customFontMgr = useFonts({
    Roboto: [require('@assets/fonts/Geist-Regular.ttf')],
  });
  const font = useFont(require('@assets/fonts/Geist-Regular.ttf'));
  const [yDisplacements, setYDisplacements] = useState<number[]>([]);

  const paragraph = useMemo(() => {
    if (!customFontMgr) {
      return null;
    }
    const paragraphStyle = {
      textAlign: TextAlign.Center,
    };
    const textStyle = {
      color: Skia.Color('white'),
      fontSize: FLOAT_INPUT_FONT_SIZE,
    };
    return Skia.ParagraphBuilder.Make(paragraphStyle, customFontMgr)
      .pushStyle(textStyle)
      .addText(content)
      .pushStyle({...textStyle, fontStyle: {weight: 500}})
      .pop()
      .build();
  }, [customFontMgr, content]);

  const calcTextY = () => {
    const verticalCenter =
      y +
      INPUT_BOX_HEIGHT / 2 -
      (font?.measureText(content).height || FLOAT_INPUT_FONT_SIZE) / 2;
    let yPosition = verticalCenter;
    if (font?.measureText(content).width) {
      const displacementNumber = Math.trunc(
        font?.measureText(content).width / 123,
      );
      if (displacementNumber >= 1) {
        if (!yDisplacements.includes(displacementNumber)) {
          setYDisplacements([...yDisplacements, displacementNumber]);
        }
      }
    }
    return yPosition - yDisplacementSize * yDisplacements.length;
  };

  return (
    <Group key={key}>
      <Box
        box={rrect(rect(x, y, INPUT_BOX_WIDTH, INPUT_BOX_HEIGHT), 24, 24)}
        color="#20232D80"
      />
      <Paragraph
        paragraph={paragraph}
        x={x + 10}
        y={calcTextY()}
        width={INPUT_BOX_WIDTH - 18}
      />
    </Group>
  );
};

export default FloatInput;
