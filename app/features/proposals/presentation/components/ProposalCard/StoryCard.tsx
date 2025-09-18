import React, {useRef} from 'react';
import {ActivityIndicator, StyleProp, View, ViewStyle} from 'react-native';
import tw from 'styles';
import {VideoRef} from 'react-native-video';

import ProposalUtils from '@app/common/utils/ProposalUtils';

import {ProposalCardProps} from '@app/features/proposals/presentation/components/ProposalCard/ProposalCard';
import ProposalCardOverlay from '@app/features/proposals/presentation/components/ProposalCard/ProposalCardOverlay';
import ProposalCardOverlayHeader from '@app/features/proposals/presentation/components/ProposalCard/ProposalCardOverlayHeader';
import ProposalCardImage from './ProposalCardImage';
import ProposalCardVideo from './ProposalCardVideo';

interface StoryCardProps extends ProposalCardProps {
  overlayHeaderContainerStyle?: StyleProp<ViewStyle>;
  compact?: boolean;
}

function StoryCard({
  onPress,
  proposal,
  overlayHeaderContainerStyle,
  compact,
}: StoryCardProps) {
  const proposalIconSrc = ProposalUtils.getPlatformIcon(proposal);
  const proposalProductMode = ProposalUtils.getProposalModeLabel(proposal);
  const proposalModeIcon = ProposalUtils.getProposalModeIcon(proposal.mode);

  const image = ProposalUtils.getMainImage(proposal.attachments, true);
  const video = ProposalUtils.getMainVideo(proposal.attachments);

  const videoRef = useRef<VideoRef>(null);

  return (
    <>
      <ProposalCardOverlay onPress={onPress}>
        {image ? (
          <ProposalCardImage
            imageSrc={image}
            style={tw`flex-1 rounded-t-5`}
            resizeMode={'cover'}
          />
        ) : (
          <View style={tw`flex flex-1 rounded-t-5 overflow-hidden bg-black`}>
            <ProposalCardVideo
              uri={video}
              videoRef={videoRef}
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
        )}
        <ProposalCardOverlayHeader
          iconSrc={proposalIconSrc}
          productMode={proposalProductMode}
          productModeIcon={proposalModeIcon}
          isPremium={proposal.is_premium}
          proposalExpirationDate={new Date(proposal.release_date)}
          containerStyle={overlayHeaderContainerStyle}
          compact={compact}
        />
      </ProposalCardOverlay>
    </>
  );
}

export default StoryCard;
