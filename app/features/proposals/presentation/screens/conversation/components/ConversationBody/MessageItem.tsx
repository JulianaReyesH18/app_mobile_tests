import React from 'react';
import {t} from 'i18next';
import {Image, View} from 'react-native';
import {Shadow} from 'react-native-shadow-2';
import OrbidiText from '@app/common/components/OrbidiText';
import {ORBIDI_ISOTYTPE_URL} from '@app/common/constants/appConstants';
import {
  screenWidth,
  widthWithPadding,
} from '@app/common/constants/deviceConstants.ts';
import DateTimeUtils from '@app/common/utils/DateTimeUtils';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {ProposalMode} from '@app/features/proposals/domain/entities/Proposal';
import {
  ProposalFeedbackMessageEntity,
  SenderTypes,
} from '@app/features/proposals/domain/entities/ProposalFeedbackMessage';
import VideoMarkersMessage from '@app/features/proposals/presentation/screens/conversation/components/VideoMarkersMessage';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {markerContent} from '@app/features/proposals/presentation/stores/reelProposalStore';
import {useUserStore} from '@app/features/users/presentation/stores/userStore';
import AttachedImagesVideos from './AttachedImagesVideos';
import AttachedFiles from './AttachedFiles';
import tw from 'styles';
import AttachedAudio from '../AttachedAudio';

type MessageCardProps = {
  message: ProposalFeedbackMessageEntity;
  index: number;
  setEnableScroll?: (enable: boolean) => void;
};

const MessageItem = ({message, index, setEnableScroll}: MessageCardProps) => {
  return (
    <View style={tw`my-2`}>
      {message.sender.type === SenderTypes.backoffice ? (
        <ReceivedMessage message={message} index={index} />
      ) : (
        <SentMessage
          message={message}
          index={index}
          setEnableScroll={setEnableScroll}
        />
      )}
    </View>
  );
};

export default MessageItem;

const ReceivedMessage = ({message, index}: MessageCardProps) => {
  const time = DateTimeUtils.formatDateTime(message?.created_at, {
    hour: 'numeric',
    minute: 'numeric',
  });
  const isAutoMessage = message.type === 'AUTO';
  const bgColor = isAutoMessage ? 'bg-primaryDarken' : 'bg-titlePrimary';

  return (
    <View style={tw`w-${widthWithPadding}px flex-row`}>
      <View
        key={index}
        style={tw`flex-row w-${widthWithPadding * 0.8}px justify-start`}>
        <AvatarImage imageUri={ORBIDI_ISOTYTPE_URL} />
        <View style={tw`w-10px`} />
        <View>
          <Shadow distance={1} startColor={'#03071214'} offset={[1, 1]}>
            <View style={tw`w-full ${bgColor} rounded-8px`}>
              <MessageText text={message.message} received={true} />
            </View>
          </Shadow>
          <TimeText time={time} />
        </View>
      </View>
    </View>
  );
};

const SentMessage = ({message, index, setEnableScroll}: MessageCardProps) => {
  const {currentProposal} = useProposalsStore();
  const {selectedAccountUuid} = useAccountStore();
  const {user} = useUserStore();

  const time = DateTimeUtils.formatDateTime(message?.created_at, {
    hour: 'numeric',
    minute: 'numeric',
  });

  const defaultMessage = t('proposals.actionDetails.lastFeedback.default');
  const jsonFeedback = message.feedback_attached?.attachments?.find(
    attachment => attachment.type === 'json',
  );
  const isVideoFeedback =
    !!jsonFeedback && currentProposal?.mode === ProposalMode.SINGLE_VIDEO_POST;

  const audioFeedback = message.message_attachments?.find(
    attachment => attachment.type === 'audio',
  );

  const isAudioFeedback = audioFeedback !== undefined;
  const showDefaultMessage = message.message === '' && !isAudioFeedback;
  const showMessageTextBox =
    (showDefaultMessage && isVideoFeedback) || message.message !== '';

  const selectedAccount = user?.accounts.find(
    account => account.uuid === selectedAccountUuid,
  );

  const mediaAttachments = message.message_attachments.filter(
    attachment => attachment.type === 'img' || attachment.type === 'video',
  );
  const files = message.message_attachments.filter(
    attachment => attachment.type === 'pdf' || attachment.type === 'office',
  );

  return (
    <View style={tw`w-${widthWithPadding}px flex-row justify-end`}>
      <View
        key={index}
        style={tw`flex-row w-${screenWidth * 0.8}px justify-end`}>
        <View style={tw`items-end flex-1`}>
          {mediaAttachments.length > 0 && (
            <AttachedImagesVideos media={mediaAttachments} />
          )}
          {files.length > 0 && <AttachedFiles files={files} />}
          {isAudioFeedback && (
            <AttachedAudio
              fileName={audioFeedback.uuid}
              url={audioFeedback.content}
              setEnableScroll={setEnableScroll}
            />
          )}
          {showMessageTextBox && (
            <Shadow distance={1} startColor={'#03071214'} offset={[1, 1]}>
              <View style={tw`w-full bg-white rounded-8px`}>
                <MessageText
                  text={showDefaultMessage ? defaultMessage : message.message}
                  received={false}
                />
                {isVideoFeedback && (
                  <VideoMarkersMessage
                    markers={jsonFeedback.content as markerContent[]}
                  />
                )}
              </View>
            </Shadow>
          )}
          <TimeText time={time} />
        </View>
        <View style={tw`w-10px`} />
        <AvatarImage imageUri={selectedAccount?.logoUrl} />
      </View>
    </View>
  );
};

const AvatarImage = ({imageUri}: {imageUri?: string}) => {
  return (
    <Image
      source={{uri: imageUri}}
      style={tw`w-36px h-36px rounded-full`}
      resizeMode="cover"
    />
  );
};

const MessageText = ({text, received}: {text: string; received: boolean}) => {
  const textColor = received ? 'text-white' : 'text-titlePrimary';

  return (
    <OrbidiText
      text={text}
      style={tw`font-geistMedium text-titlePrimary text-sm p-3 border-lightGrayBorderColor ${textColor} text-left`}
    />
  );
};

const TimeText = ({time}: {time: string}) => {
  return (
    <OrbidiText
      text={time}
      style={tw`text-12px font-geistMedium text-textSoft mt-2 text-right text-left`}
    />
  );
};
