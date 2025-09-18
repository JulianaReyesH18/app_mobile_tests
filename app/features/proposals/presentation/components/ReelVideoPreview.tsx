import PencilEdit from '@app/common/components/icons/PencilEdit';
import OrbidiText from '@app/common/components/OrbidiText';
import {ORBIDI_ISOTYTPE_URL} from '@app/common/constants/appConstants';
import {widthWithPadding} from '@app/common/constants/deviceConstants';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import ProposalUtils from '@app/common/utils/ProposalUtils';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import ProposalCardVideo from '@app/features/proposals/presentation/components/ProposalCard/ProposalCardVideo';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import useMyData from '@app/features/users/presentation/hooks/useMyData';
import React, {RefObject, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  View,
} from 'react-native';
import {FlatList} from 'react-native-gesture-handler';
import {IconButton, TextInput} from 'react-native-paper';
import * as Progress from 'react-native-progress';
import {VideoRef} from 'react-native-video';
import tw from 'styles';
import useProposalMutations from '../hooks/useProposalMutations';
import AlternativeButton from './ProposalCard/AlternativeButton';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
type Mode = 'view' | 'edit';

const ReelVideoPreview = ({
  mode = 'view',
  muted = false,
  videoRef,
  onProgressCallback,
}: {
  mode: Mode;
  muted?: boolean;
  videoRef?: RefObject<VideoRef>;
  onProgressCallback?: (currentTime: number) => void;
}) => {
  videoRef = videoRef ?? useRef<VideoRef>(null);

  const {t} = useTranslation();
  const [currentTime, setCurrentTime] = React.useState(0);
  const [duration, setDuration] = React.useState(0);
  const [pause, setPause] = React.useState(false);
  const {showAlert} = userGlobalAlertStore();
  const [isCaptionExpanded, setIsCaptionExpanded] = React.useState(false);
  const [isEditing, setIsEditing] = React.useState(false);
  const {currentProposal, setCurrentProposal} = useProposalsStore();
  const {selectedAccountUuid} = useSelectedAccount();
  const {user} = useMyData();
  const [caption, setCaption] = useState(
    ProposalUtils.getMainText(currentProposal?.attachments ?? []),
  );
  const proposalMainVideo = ProposalUtils.getMainVideo(
    currentProposal?.attachments!,
  );
  const selectedAccount = user?.accounts.find(
    account => account.uuid === selectedAccountUuid,
  );
  const {proposalsDeliverableUpdateMutation} = useProposalMutations();

  const handleProgress = (
    e: Readonly<{
      currentTime: number;
      playableDuration: number;
      seekableDuration: number;
    }>,
  ) => {
    let {currentTime} = e;
    if (currentTime === 0) return;
    setCurrentTime(currentTime);
    onProgressCallback?.(currentTime);
  };

  const handleOnLoad = (
    data: Readonly<{
      duration: number;
    }>,
  ) => {
    const {duration} = data;
    if (duration === 0) return;
    setDuration(duration);
  };

  const handleOnEditCaption = () => {
    setIsEditing(!isEditing);
    setIsCaptionExpanded(false);

    if (caption && isEditing) {
      handleSendRequest();
    }
  };

  const handleSendRequest = () => {
    proposalsDeliverableUpdateMutation.mutate(
      {
        body: [{type: 'text', content: caption}],
        proposalUuid: currentProposal?.uuid!,
      },
      {
        onSuccess: data => {
          showAlert({
            message: t('proposals.changeProposal.successCaptionUpdate'),
            type: 'success',
          });

          const currentAttachments = currentProposal?.attachments;
          const newAttachments = currentAttachments?.map(attachment => {
            if (attachment.type === 'text') {
              return {
                ...attachment,
                content: ProposalUtils.getMainText(data.data?.attachments!),
              };
            }

            return attachment;
          });

          setCurrentProposal({
            ...currentProposal!,
            attachments: newAttachments!,
          });
        },
        onError: () => {
          showAlert({
            message: t('proposals.errors.updateCaption'),
            type: 'error',
          });
        },
      },
    );
  };

  const handleOnCaptionChanged = (text: string) => {
    setCaption(text);
  };

  const scrollViewRef = useRef<FlatList>(null);

  const [viewHeight, setViewHeight] = useState(0);

  const onLayout = (event: {nativeEvent: {layout: {height: number}}}) => {
    const {height} = event.nativeEvent.layout;
    setViewHeight(height);
  };

  const handlePause = () => {
    setPause(true);
  };

  const handleOut = () => {
    setPause(false);
  };

  return (
    <KeyboardAvoidingView
      style={tw`flex-1 z-99999999999999`}
      keyboardVerticalOffset={mode === 'edit' ? 100 : 0}
      behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}>
      <View
        style={tw`w-${widthWithPadding}px rounded-12px flex-1 overflow-hidden`}>
        <ProposalCardVideo
          uri={proposalMainVideo}
          videoRef={videoRef}
          resizeMode="cover"
          style={tw`w-full h-full`}
          repeat={true}
          onLoad={handleOnLoad}
          onProgress={handleProgress}
          muted={muted}
          paused={pause}
        />
        <DarkOverlay show={isCaptionExpanded || isEditing} />
        {duration > 0 ? (
          <View
            style={tw`flex-row justify-between ml-1 absolute bottom-10 right-4`}>
            <View style={tw`flex-col`}>
              <IconButton
                icon="heart-outline"
                size={24}
                onPress={() => {}}
                style={tw`m-0`}
                iconColor={'#FFFFFF'}
              />
              <IconButton
                icon="comment-outline"
                size={24}
                onPress={() => {}}
                style={tw`m-0`}
                iconColor={'#FFFFFF'}
              />
              <IconButton
                icon="send-outline"
                size={24}
                onPress={() => {}}
                style={tw`m-0`}
                iconColor={'#FFFFFF'}
              />
              <IconButton
                icon="dots-horizontal"
                size={24}
                onPress={() => {}}
                style={tw`m-0`}
                iconColor={'#FFFFFF'}
              />
            </View>
          </View>
        ) : null}
        {duration > 0 ? (
          <Pressable
            onLongPress={handlePause}
            onPressOut={handleOut}
            style={tw`absolute flex-1 h-9/10 left-4 top-4 w-full bottom-0 justify-end`}>
            <FlatList
              ref={scrollViewRef}
              style={tw`h-${viewHeight}px flex-initial`}
              data={[1]}
              inverted={!(isEditing && Platform.OS === 'android')}
              keyExtractor={item => item.toString()}
              renderItem={() => (
                <View style={tw`mr-20`} onLayout={onLayout}>
                  <View style={tw`flex-row items-center`}>
                    <View
                      style={tw`flex-row flex-1 items-center bg-transparent overflow-hidden`}>
                      <Image
                        style={tw`w-9 h-9 rounded-full`}
                        source={{
                          uri: selectedAccount?.logoUrl || ORBIDI_ISOTYTPE_URL,
                        }}
                      />
                      <OrbidiText
                        text={selectedAccount?.businessName || ''}
                        style={tw`text-white font-geistMedium ml-2 text-3.25`}
                        numberOfLines={1}
                      />
                      <OrbidiText
                        text="1h"
                        style={tw`text-textSoft font-geistMedium ml-2 text-3.25`}
                      />
                    </View>
                    {mode === 'edit' ? (
                      <View style={tw`flex-initial bg-transparent pl-2`}>
                        <EditCaptionButton
                          isEditing={isEditing}
                          onPress={handleOnEditCaption}
                        />
                      </View>
                    ) : null}
                  </View>
                  {isEditing ? (
                    <EditCaptionInput
                      text={caption}
                      handleOnCaptionChanged={handleOnCaptionChanged}
                    />
                  ) : (
                    <Pressable
                      onPress={() => setIsCaptionExpanded(!isCaptionExpanded)}>
                      <OrbidiText
                        text={caption}
                        style={tw`text-white text-xs mt-2.5`}
                        numberOfLines={isCaptionExpanded ? undefined : 2}
                      />
                    </Pressable>
                  )}
                </View>
              )}
            />
          </Pressable>
        ) : null}

        <View style={[tw`flex-1 absolute left-3 bottom-4 right-3`]}>
          <ProgressBar videoLength={duration} currentTime={currentTime} />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default ReelVideoPreview;

const DarkOverlay = ({show}: {show: boolean}) => (
  <View
    style={[
      tw`absolute w-full h-full bg-black bg-opacity-50`,
      show ? tw`flex` : tw`hidden`,
    ]}
  />
);

type MarkersBarProps = {
  videoLength: number;
  currentTime: number;
};

const ProgressBar = ({videoLength, currentTime}: MarkersBarProps) => {
  let currentProgress = 0;

  if (videoLength !== 0 && currentTime !== 0) {
    currentProgress = currentTime / videoLength;
  } else {
    return null;
  }

  return (
    <View style={tw``}>
      <Progress.Bar
        progress={currentProgress}
        width={widthWithPadding - 24}
        borderWidth={0}
        style={tw`rounded-60px`}
        color={'white'}
        unfilledColor={'rgba(255, 255, 255, 0.5)'}
      />
    </View>
  );
};

const EditCaptionButton = ({
  isEditing,
  onPress,
}: {
  isEditing: boolean;
  onPress: () => void;
}) => {
  const {trackEvent} = useEventTrack();

  const {t} = useTranslation();
  const text = isEditing
    ? t('proposals.viewProposal.saveTextButton')
    : t('proposals.viewProposal.editTextButton');

  const iconColor = isEditing ? 'white' : tw.color('textSub');
  const theme = isEditing ? 'dark' : 'light';

  const handleOnPress = () => {
    !isEditing && trackEvent('proposals.editTextButtonClicked');
    onPress();
  };

  return (
    <AlternativeButton
      text={text}
      onPress={handleOnPress}
      theme={theme as 'dark' | 'light'}
      icon={<PencilEdit width={16} height={16} color={iconColor} />}
    />
  );
};

const EditCaptionInput = ({
  text,
  handleOnCaptionChanged,
}: {
  text: string;
  handleOnCaptionChanged: (text: string) => void;
}) => {
  return (
    <View style={tw`mt-2 pb-0`}>
      <View
        style={tw`bg-black opacity-50 h-full absolute w-full rounded-1.5`}
      />
      <TextInput
        textColor="white"
        mode="outlined"
        outlineStyle={tw`rounded-1.5`}
        activeOutlineColor={tw.color('primaryBase')}
        onChangeText={handleOnCaptionChanged}
        value={text}
        style={tw`justify-start items-start text-xs bg-transparent`}
        outlineColor="#03071214"
        multiline={true}
        numberOfLines={4}
        contentStyle={tw`p-4`}
        maxLength={2200}
      />
    </View>
  );
};
