import {Animated} from 'react-native';

import {GALLERY_TOUR_STEPS} from './GalleryInAppDemo/constants';
import FullWidthRowMask from './masks/FullWidthRowMask';
import {HOME_DEMO_STEPS} from './HomeInAppDemo/constants';
import {PROPOSALS_TOUR_STEPS} from '@app/common/constants/demoProposalContants';

interface ValueXY {
  x: number;
  y: number;
}

interface DemoMaskProps {
  size: Animated.ValueXY;
  position: Animated.ValueXY;
  canvasSize: ValueXY;
  step: {name: string};
}

const DemoMask = ({position, size, canvasSize, step}: DemoMaskProps) => {
  let cornerRadius = 6;
  if (step.name === HOME_DEMO_STEPS.SCHEDULE_WIDGET) {
    cornerRadius = 16;
  }
  const x = position.x;
  const y = position.y;
  const w = size.x;
  const h = size.y;

  const safeR = Math.max(0, Math.min(cornerRadius, w._value / 2, h._value / 2));
  if (step?.name === HOME_DEMO_STEPS.FIRST_STEPS) {
    return `M0,0H${canvasSize.x}V${canvasSize.y}H0V0Z`;
  }

  if (
    step.name === GALLERY_TOUR_STEPS.CATEGORIES ||
    step.name === HOME_DEMO_STEPS.PROPOSALS
  ) {
    return FullWidthRowMask({position, size, canvasSize});
  }

  if (step.name === HOME_DEMO_STEPS.PROPOSALS) {
    return FullWidthRowMask({
      position,
      size,
      canvasSize,
    });
  }

  if (step?.name === PROPOSALS_TOUR_STEPS.EDIT) {
    return [
      `M0,0H${canvasSize.x}V${canvasSize.y}H0V0Z`,
      `M${x._value + safeR},${y._value}`,
      `h${w._value - 2 * safeR}`,
      `a${safeR},${safeR} 0 0 1 ${safeR},${safeR}`,
      `v${h._value - 2 * safeR}`,
      `a${safeR},${safeR} 0 0 1 -${safeR},${safeR}`,
      `h-${w._value - 2 * safeR}`,
      `a${safeR},${safeR} 0 0 1 -${safeR},-${safeR}`,
      `v-${h._value - 2 * safeR}`,
      `a${safeR},${safeR} 0 0 1 ${safeR},-${safeR}`,
      'Z',
    ].join(' ');
  }

  return [
    `M0,0H${canvasSize.x}V${canvasSize.y}H0V0Z`,
    `M${x._value + safeR + 4},${y._value + 4}`,
    `h${w._value - 2 * safeR - 8}`,
    `a${safeR},${safeR} 0 0 1 ${safeR},${safeR}`,
    `v${h._value - 2 * safeR - 8}`,
    `a${safeR},${safeR} 0 0 1 -${safeR},${safeR}`,
    `h-${Math.abs(w._value - 2 * safeR - 8)}`,
    `a${safeR},${safeR} 0 0 1 -${safeR},-${safeR}`,
    `v-${Math.abs(h._value - 2 * safeR - 8)}`,
    `a${safeR},${safeR} 0 0 1 ${safeR},-${safeR}`,
    'Z',
  ].join(' ');
};

export default DemoMask;
