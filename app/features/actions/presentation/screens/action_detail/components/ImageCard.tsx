import OrbidiText from '@app/common/components/OrbidiText';
import ProposalUtils from '@app/common/utils/ProposalUtils';
import {
  ProposalMode,
  ProposalType,
} from '@app/features/proposals/domain/entities/Proposal';
import ProposalCardOverlayHeader from '@app/features/proposals/presentation/components/ProposalCard/ProposalCardOverlayHeader';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {Image, TouchableOpacity, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Video from 'react-native-video';
import tw from 'styles';

const ImageCard = () => {
  const {t} = useTranslation();
  const {currentProposal} = useProposalsStore();
  const caption = ProposalUtils.getMainText(currentProposal?.attachments ?? []);
  const platformIcon = ProposalUtils.getPlatformIcon(currentProposal);
  const mode = currentProposal
    ? ProposalUtils.getProposalModeLabel(currentProposal)
    : '';
  let icon = currentProposal?.platform?.toLowerCase();
  const showCaption = currentProposal?.mode !== ProposalMode.STORIES;

  if (!icon) {
    icon = 'information-outline';
  }

  const image = ProposalUtils.getMainImage(currentProposal?.attachments, true);
  const video = ProposalUtils.getMainVideo(currentProposal?.attachments);

  const card = image
    ? ImageCardFile(image)
    : video
    ? VideoCardFile(video)
    : null;

  return (
    <TouchableOpacity onPress={() => {}}>
      <View
        style={tw`h-120 items-center bg-white p-1.5 m-6 rounded-lg shadow-md`}>
        <View style={tw`rounded-lg h-100% w-100% `}>
          {card}
          {currentProposal && (
            <ProposalCardOverlayHeader
              iconSrc={platformIcon}
              productMode={mode}
              isPremium={currentProposal.is_premium}
              proposalExpirationDate={new Date(currentProposal.release_date)}
            />
          )}
          <LinearGradient
            colors={['transparent', 'rgba(29, 35, 61, 0.45)']}
            style={tw`absolute inset-0 flex-1 rounded`}
            start={{x: 0, y: -0.8}}
            end={{x: 0, y: 1}}
          />
          <View style={tw`absolute bottom-0 left-0 w-full p-3`}>
            {showCaption && (
              <OrbidiText
                text={t(
                  `proposals.captionTitle.${
                    currentProposal?.type === ProposalType.CHOICE
                      ? ProposalMode.SINGLE_MULTIMEDIA_POST
                      : 'default'
                  }`,
                )}
                style={tw`text-gray font-medium text-unselectedDot`}
              />
            )}
            {showCaption && (
              <OrbidiText text={caption} style={tw`text-white font-bold`} />
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ImageCard;

const VideoCardFile = (uri: string) => {
  return (
    <View style={tw`h-100% w-100% rounded-lg`}>
      <Video
        source={{
          uri: uri,
        }}
        style={tw`h-100% w-100% rounded-lg`}
        resizeMode="cover"
        paused={false}
      />
    </View>
  );
};

const ImageCardFile = (uri: string) => {
  return <Image style={tw`h-100% w-100% rounded-lg`} source={{uri: uri}} />;
};
