import tw from 'styles';
import {Style} from 'twrnc';

export const getProposalModeStyles = (isPremium: boolean = false): Style => {
  const commonStyles =
    'flex-shrink flex-row items-center gap-1 items-center rounded-3 px-1.5 py-1.25 border';

  return isPremium
    ? tw`${commonStyles} bg-premiumGradientStart border-premiumGradientStart`
    : tw`${commonStyles} bg-tagNeutralBg border-tagNeutralBorder`;
};
