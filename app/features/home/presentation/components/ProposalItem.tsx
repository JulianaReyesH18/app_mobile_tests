import {useNavigation} from '@react-navigation/native';
import React, {useRef} from 'react';
import {Dimensions, Image, TouchableOpacity, View} from 'react-native';

import OrbidiText from '@app/common/components/OrbidiText';
import ProposalThumbnail from '@app/common/components/Proposals/ProposalThumbnail';
import {ORBIDI_ISOTYTPE_URL} from '@app/common/constants/appConstants';
import {StackNavigation} from '@app/common/navigation/types';
import ProposalUtils from '@app/common/utils/ProposalUtils';
import {
  ProposalEntity,
  ProposalMode,
} from '@app/features/proposals/domain/entities/Proposal';
import {SupportedProposalModes} from '@app/features/proposals/presentation/components/ProposalCard/ProposalCard';
import ProposalCardVideo from '@app/features/proposals/presentation/components/ProposalCard/ProposalCardVideo';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {VideoRef} from 'react-native-video';
import tw from 'styles';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import BoosterChip from '@app/common/components/BoosterChip';
import useEnableFeatures from '@app/common/hooks/useEnableFeatures';
import ExpirationTag from '@app/features/proposals/presentation/components/ProposalFooter/Expiration/ExpirationTag';
import {AppTabRouteConstants} from '@app/common/navigation/app_tab_navigator/types';

interface ProposalItemProps {
  proposal: ProposalEntity;
}

const ProposalItem = ({proposal}: ProposalItemProps) => {
  const {setTappedCardUuid} = useProposalsStore();
  const screenWidth = Dimensions.get('window').width;
  const itemWidth = screenWidth / 1.8;
  const itemHeight = itemWidth * 1.25;
  const {navigate} = useNavigation<StackNavigation>();
  const {trackEvent} = useEventTrack();

  const {enablePremiumProposals} = useEnableFeatures();
  const showPremiumTag = enablePremiumProposals && !!proposal?.is_premium;
  const proposalExpirationDate = new Date(proposal?.release_date);
  const {isNextToExpire} = ProposalUtils.getProposalRemainingTime(
    proposalExpirationDate,
  );

  const handleNavigateToAllProposals = () => {
    trackEvent('home.proposalCliked');
    setTappedCardUuid(proposal.uuid);
    navigate(AppTabRouteConstants.Proposals);
  };

  const image = ProposalUtils.getMainImage(proposal.attachments, true);
  const video = ProposalUtils.getMainVideo(proposal.attachments);
  const mode = ProposalUtils.getProposalModeLabel(proposal);
  const showMode = mode !== '';

  const getProposalMedia = () => {
    switch (proposal.mode as SupportedProposalModes) {
      case ProposalMode.SINGLE_VIDEO_POST:
        const proposalMainVideo = ProposalUtils.getMainVideo(
          proposal?.attachments!,
        );
        return <VideoCard uri={proposalMainVideo} />;
      case ProposalMode.SINGLE_MULTIMEDIA_POST:
      case ProposalMode.MULTIPLE_MULTIMEDIA_POST:
      case ProposalMode.STORIES:
      case ProposalMode.EXTERNAL:
        if (image) {
          return <ImageCard uri={image} />;
        } else if (video) {
          return <VideoCard uri={video} />;
        }
        return <ImageCard uri={ORBIDI_ISOTYTPE_URL} />;
      default:
        return <ImageCard uri={ORBIDI_ISOTYTPE_URL} />;
    }
  };

  return (
    <TouchableOpacity
      onPress={handleNavigateToAllProposals}
      style={tw`py-1 mr-4`}>
      <View
        style={tw`h-${itemHeight}px w-${itemWidth}px items-center bg-white p-1.5 mb-1 rounded-lg shadow-md`}>
        <View style={tw`rounded-lg h-100% w-100%`}>
          {getProposalMedia()}
          <View
            style={tw`absolute top-0 left-0 w-full flex-row items-center p-3 flex-wrap gap-1`}>
            <View style={tw`flex-row items-center h-5.5 gap-1 `}>
              <ProposalThumbnail
                platform={proposal.platform}
                type={proposal.type}
                attachments={proposal.attachments}
                product_category={proposal.product_category}
                containerStyle={tw`bg-tagNeutralBg rounded-full aspect-square h-5.5 items-center justify-center`}
              />
              {showMode && (
                <View
                  style={tw`bg-tagNeutralBg rounded-1.5 border border-tagNeutralBorder z-1 px-1 pb-0.5 h-5.5 flex flex-row gap-1 items-center`}>
                  {ProposalUtils.getProposalModeIcon(proposal.mode)}
                  <OrbidiText
                    text={mode}
                    style={tw`text-titlePrimary font-geistMedium text-3 max-w-20 leading-4`}
                    numberOfLines={1}
                  />
                </View>
              )}
              <BoosterChip
                isActive={showPremiumTag}
                boosterType={'premium'}
                color={'dark'}
                containerStyle="h-5.5 rounded-1.5"
              />
            </View>
            {isNextToExpire && (
              <ExpirationTag
                expirationDate={proposalExpirationDate}
                textStyle={`text-3 android:leading-3 ios:h-6.75`}
                containerStyle={`px-2 py-1 rounded-1.5 h-5.5 `}
              />
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ProposalItem;

type MediaCardProps = {
  uri: string;
};

const VideoCard = ({uri}: MediaCardProps) => {
  const videoRef = useRef<VideoRef>(null);

  return (
    <View style={tw`rounded-6px overflow-hidden`}>
      <ProposalCardVideo
        uri={uri}
        videoRef={videoRef}
        resizeMode="cover"
        style={tw`w-full h-full`}
        repeat={true}
        muted={true}
        videoSize="medium"
      />
    </View>
  );
};

const ImageCard = ({uri}: MediaCardProps) => {
  return <Image style={tw`h-100% w-100% rounded-lg`} source={{uri: uri}} />;
};
