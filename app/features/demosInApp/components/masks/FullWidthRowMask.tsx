import {Animated} from 'react-native';

interface ValueXY {
  x: number;
  y: number;
}

interface DemoMaskProps {
  size: Animated.ValueXY;
  position: Animated.ValueXY;
  canvasSize: ValueXY;
  verticalPadding?: number;
  yOffset?: number;
}
const FullWidthRowMask = ({
  position,
  size,
  canvasSize,
  verticalPadding = 0,
  yOffset = 0,
}: DemoMaskProps) => {
  const y = position.y;
  const h = size.y;

  return [
    `M0,0H${canvasSize.x}V${canvasSize.y}H0V0Z`,
    `M0,${y._value - verticalPadding + yOffset}`,
    `h${canvasSize.x}`,
    `v${h._value + verticalPadding * 2}`,
    `h-${canvasSize.x}`,
    'Z',
  ].join(' ');
};

export default FullWidthRowMask;
