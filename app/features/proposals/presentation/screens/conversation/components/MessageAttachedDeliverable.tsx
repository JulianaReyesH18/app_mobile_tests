import React from 'react';
import {Image, TouchableOpacity, View} from 'react-native';
import OrbidiText from '@app/common/components/OrbidiText';
import {widthWithPadding} from '@app/common/constants/deviceConstants';
import ProposalUtils from '@app/common/utils/ProposalUtils';
import {ProposalMode} from '@app/features/proposals/domain/entities/Proposal';
import {t} from 'i18next';
import Video from 'react-native-video';
import tw from 'styles';
import useProposalFeedbackInfo from '../../../hooks/useProposalFeedbackInfo';
import {useProposalsStore} from '../../../stores/proposalStore';

const VideoCard = (uri: string) => {
  return (
    <View style={tw`h-80px w-55px rounded-lg overflow-hidden`}>
      <Video
        source={{
          uri: uri,
        }}
        style={tw`h-80px w-55px rounded-lg`}
        resizeMode="cover"
        paused
      />
    </View>
  );
};

const ImageCard = (uri: string) => {
  return <Image style={tw`h-80px w-55px rounded-lg`} source={{uri: uri}} />;
};

const CARD_VARIANTS = {
  [ProposalMode.SINGLE_MULTIMEDIA_POST]: ImageCard,
  [ProposalMode.SINGLE_VIDEO_POST]: VideoCard,
  [ProposalMode.STORIES]: ImageCard,
  [ProposalMode.MULTIPLE_MULTIMEDIA_POST]: ImageCard,
  [ProposalMode.EXTERNAL]: ImageCard,
  [ProposalMode.ARTICLE]: ImageCard,
};

export const MessageAttachedDeliverable = () => {
  const {currentProposal} = useProposalsStore();
  const feedbackInfo = useProposalFeedbackInfo({
    proposalId: currentProposal?.uuid,
  });

  const limit = feedbackInfo.limit;
  const done = feedbackInfo.done;

  if (!currentProposal) {
    return null;
  }

  const mediaUrl =
    currentProposal.mode === ProposalMode.SINGLE_VIDEO_POST
      ? ProposalUtils.getMainVideo(currentProposal.attachments)
      : ProposalUtils.getMainImage(currentProposal.attachments, true);

  const card = CARD_VARIANTS[currentProposal.mode](mediaUrl);

  let icon = currentProposal?.platform?.toLowerCase();

  if (!icon) {
    icon = 'information-outline';
  }

  const mode = ProposalUtils.getProposalModeLabel({
    attachments: currentProposal.attachments,
    mode: currentProposal.mode,
    type: currentProposal.type,
  });

  const getChangeText = () => {
    const firstChange = done === 0;
    const lastChange = limit === done;

    let text = '';
    if (firstChange) {
      text = `${t('common.numbers.1')} ${t(
        'common.change',
      ).toLowerCase()} (${done} ${t('common.of')} ${limit})`;
    } else if (lastChange) {
      text = `${t('common.last')} ${t(
        'common.change',
      ).toLowerCase()} (${done} ${t('common.of')} ${limit})`;
    } else {
      text = `${t('common.change')} (${done} / ${limit})`;
    }

    return text;
  };

  return (
    <TouchableOpacity onPress={() => {}}>
      <View
        style={tw`flex-row items-center bg-textInputBackground w-${
          widthWithPadding * 0.8 - 30
        }px border-textInputBorder rounded-8px p-2 mx-3 mb-3 overflow-hidden`}>
        {card}
        <View style={tw`ml-4`}>
          <View style={tw`flex-row`}>
            <View
              style={tw`bg-tagNeutralBg p-1 px-2 rounded-2 border border-tagNeutralBorder justify-center`}>
              <Image
                source={ProposalUtils.getPlatformIcon(currentProposal)}
                style={{width: 16, height: 16, objectFit: 'contain'}}
              />
            </View>
            <View
              style={tw`ml-2 bg-tagNeutralBg p-1 px-3 rounded-2 border border-tagNeutralBorder`}>
              <OrbidiText text={mode} style={tw`text-black font-geistMedium`} />
            </View>
          </View>
          <View style={tw`h-1`} />
          <OrbidiText
            style={tw`text-textSoft `}
            text={getChangeText()}
            numberOfLines={1}
          />
          <View style={tw`h-1`} />
          <View style={tw`flex-row items-center gap-1`}>
            <OrbidiText
              text={t('proposals.conversation.reviewChanges')}
              style={tw`text-primaryBase font-geistMedium`}
            />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};
