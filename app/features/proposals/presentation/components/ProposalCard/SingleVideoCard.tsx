import React from 'react';
import {ActivityIndicator, View} from 'react-native';
import tw from 'styles';

import ProposalUtils from '@app/common/utils/ProposalUtils';
import InstagramReelIcon from '@app/common/components/icons/InstagramReelIcon';
import {ProposalCardProps} from '@app/features/proposals/presentation/components/ProposalCard/ProposalCard';

import ProposalCardOverlayHeader from '@app/features/proposals/presentation/components/ProposalCard/ProposalCardOverlayHeader';
import ProposalCardVideo, {VideoPlayerProps} from './ProposalCardVideo';

export interface SingleVideoCardProps extends ProposalCardProps {
  videoProps: VideoPlayerProps;
  showCaption?: boolean;
  compact?: boolean;
}

function SingleVideoCard({
  proposal,
  videoProps,
  compact,
}: SingleVideoCardProps) {
  const proposalIconSrc = ProposalUtils.getPlatformIcon(proposal);
  const proposalProductMode = ProposalUtils.getProposalModeLabel(proposal);

  return (
    <>
      <View style={tw`flex-1 rounded-t-5`}>
        <ProposalCardVideo
          uri={videoProps.uri}
          videoRef={videoProps.videoRef}
          controls={undefined}
          repeat={true}
          muted
          resizeMode={'contain'}
          style={tw`w-full h-full -z-10`}
          renderLoader={() => (
            <View style={tw`flex-1 bg-black justify-center items-center`}>
              <ActivityIndicator size={'large'} />
            </View>
          )}
        />
      </View>
      <ProposalCardOverlayHeader
        iconSrc={proposalIconSrc}
        productMode={proposalProductMode}
        productModeIcon={<InstagramReelIcon />}
        isPremium={proposal.is_premium}
        proposalExpirationDate={new Date(proposal.release_date)}
        compact={compact}
      />
    </>
  );
}

export default SingleVideoCard;
