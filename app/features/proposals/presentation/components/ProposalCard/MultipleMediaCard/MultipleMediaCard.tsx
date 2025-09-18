import React from 'react';
import {StyleProp, ViewStyle} from 'react-native';

import CarruselIcon from '@app/common/components/icons/CarruselIcon';
import ProposalUtils from '@app/common/utils/ProposalUtils';

import {ProposalCardProps} from '@app/features/proposals/presentation/components/ProposalCard/ProposalCard';
import ProposalCardOverlayHeader from '@app/features/proposals/presentation/components/ProposalCard/ProposalCardOverlayHeader';
import MultipleMediaCardContent from './MultipleMediaCardContent';
import OverlayCounter from './OverlayCounter';
import {usePlacementProposalContentContext} from '@app/features/proposals/presentation/hooks/usePlacementProposalContext';

export interface MultipleMediaCardProps extends ProposalCardProps {
  overlayHeaderContainerStyle?: StyleProp<ViewStyle>;
  compact?: boolean;
}

const MAX_VISIBLE_MEDIA = 4;

function MultipleMediaCard({
  proposal,
  overlayHeaderContainerStyle,
  compact,
}: MultipleMediaCardProps) {
  const proposalIconSrc = ProposalUtils.getPlatformIcon(proposal);
  const proposalProductMode = ProposalUtils.getProposalModeLabel(proposal);
  const multimedia = ProposalUtils.getMultimediaAttachments(
    proposal.attachments,
  );

  const {xCarouselCount, yCarouselCount} = usePlacementProposalContentContext();

  const shouldShowOverlayCounter = multimedia.length > MAX_VISIBLE_MEDIA;
  const remainingCount = multimedia.length - MAX_VISIBLE_MEDIA;

  return (
    <>
      {shouldShowOverlayCounter && (
        <OverlayCounter
          count={remainingCount}
          compact={compact}
          xCarouselCount={xCarouselCount}
          yCarouselCount={yCarouselCount}
        />
      )}
      <MultipleMediaCardContent proposal={proposal} />
      <ProposalCardOverlayHeader
        iconSrc={proposalIconSrc}
        productMode={proposalProductMode}
        productModeIcon={<CarruselIcon />}
        isPremium={proposal.is_premium}
        proposalExpirationDate={new Date(proposal.release_date)}
        containerStyle={overlayHeaderContainerStyle}
        compact={compact}
      />
    </>
  );
}

export default MultipleMediaCard;
