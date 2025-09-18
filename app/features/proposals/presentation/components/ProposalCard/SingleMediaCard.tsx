import React from 'react';
import {ImageStyle, StyleProp, ViewStyle} from 'react-native';
import tw from 'styles';

import {ProposalEntity} from '@app/features/proposals/domain/entities/Proposal';

import ProposalThumbnail from '@app/common/components/Proposals/ProposalThumbnail';
import ProposalUtils from '@app/common/utils/ProposalUtils';

import ProposalCardImage from '@app/features/proposals/presentation/components/ProposalCard/ProposalCardImage';
import ProposalCardOverlayHeader from '@app/features/proposals/presentation/components/ProposalCard/ProposalCardOverlayHeader';
import SinglePostIcon from '@app/common/components/icons/SinglePostIcon';

export interface SingleMediaCardProps {
  onPress: () => void;
  proposal: ProposalEntity;
  imageStyle?: ImageStyle;
  overlayHeaderContainerStyle?: StyleProp<ViewStyle>;
  compact?: boolean;
}

function SingleMediaCard({
  proposal,
  imageStyle,
  overlayHeaderContainerStyle,
  compact,
}: SingleMediaCardProps) {
  const proposalProductMode = ProposalUtils.getProposalModeLabel(proposal);
  const image = ProposalUtils.getMainImage(proposal.attachments);

  return (
    <>
      <ProposalCardImage
        imageSrc={image}
        resizeMode={'cover'}
        style={[tw`flex-1 rounded-t-5`, imageStyle]}
      />
      <ProposalCardOverlayHeader
        iconSrc={
          <ProposalThumbnail
            platform={proposal.platform}
            type={proposal.type}
            attachments={proposal.attachments}
            product_category={proposal.product_category}
          />
        }
        productMode={proposalProductMode}
        platform={proposal.platform}
        productCategory={proposal.product_category}
        isPremium={proposal.is_premium}
        productModeIcon={<SinglePostIcon />}
        proposalExpirationDate={new Date(proposal.release_date)}
        containerStyle={overlayHeaderContainerStyle}
        compact={compact}
      />
    </>
  );
}

export default SingleMediaCard;
