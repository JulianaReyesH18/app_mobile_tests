import {screenWidth} from '@app/common/constants/deviceConstants';
import {ProposalTutorialGestures} from '@app/common/stores/inAppGuideStore';
import tw from 'styles';

export const getSwipeCardStyles = (
  stepKey: ProposalTutorialGestures,
  screenHeight: number,
) => {
  const isSwipeLeft = stepKey === 'left';
  const isSwipeRight = stepKey === 'right';

  if (!isSwipeLeft && !isSwipeRight) return null;

  const xOffset = screenWidth / 2;
  const yOffset = screenHeight / 7;

  const transform = isSwipeLeft ? 'rotate(-17.238deg)' : 'rotate(17.238deg)';
  const xPosition = isSwipeLeft
    ? `right-[${xOffset}px]`
    : `left-[${xOffset}px]`;

  const styles = [
    {transform},
    tw`absolute w-full ${xPosition} top-[${yOffset}px] items-center pb-4`,
  ];

  return styles;
};
