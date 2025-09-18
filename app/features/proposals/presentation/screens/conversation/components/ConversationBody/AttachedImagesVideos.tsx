import OrbidiText from '@app/common/components/OrbidiText';
import ProposalScreenRouteConstants, {
  ProposalStackNavigation,
} from '@app/common/navigation/proposal_stack_navigator/types';
import {StackNavigation} from '@app/common/navigation/types';
import {MessageAttachment} from '@app/features/proposals/domain/entities/ProposalFeedbackMessage';
import {useNavigation} from '@react-navigation/native';
import React from 'react';
import {View, Image, Pressable} from 'react-native';
import {Shadow} from 'react-native-shadow-2';
import tw from 'styles';
import PlayIcon from '@app/common/components/icons/PlayIcon';

type AttachedImagesProps = {
  media: MessageAttachment[];
};

const AttachedImagesVideos = ({media}: AttachedImagesProps) => {
  const navigation = useNavigation<ProposalStackNavigation & StackNavigation>();

  const images = media.filter(attachment => attachment.type === 'img');
  const videos = media.filter(attachment => attachment.type === 'video');

  const handlePressMedia = (attachment: MessageAttachment) => {
    navigation.navigate(ProposalScreenRouteConstants.AttachmentsScreen, {
      media: [attachment],
    });
  };

  const handlePressGroupedMedia = (mediaAttachments: MessageAttachment[]) => {
    navigation.navigate(ProposalScreenRouteConstants.AttachmentsScreen, {
      media: mediaAttachments,
    });
  };

  const renderMediaItem = (
    item: MessageAttachment,
    index: number,
    isGrouped = false,
  ) => (
    <View
      key={index}
      style={tw`${isGrouped ? 'w-48% h-[159px] rounded-8px' : 'w-full'}`}>
      <Image
        source={{uri: item.content}}
        style={tw`${
          isGrouped
            ? 'w-full h-full rounded-md'
            : 'w-[258px] h-[328px] rounded-md'
        }`}
        resizeMode="cover"
      />
      {item.type === 'video' && (
        <View
          style={tw`absolute w-full h-full justify-center items-center bg-graySecondary rounded-md`}>
          <View
            style={tw`rounded-lg w-[50%] h-[30%] bg-textSoft justify-center items-center`}>
            <PlayIcon />
          </View>
        </View>
      )}
      {isGrouped && index === 3 && (
        <View
          style={tw`absolute w-full h-full rounded-8px bg-black bg-opacity-50 justify-center items-center`}>
          <OrbidiText
            text={`+${media.length - 3}`}
            style={tw`text-white text-2xl`}
          />
        </View>
      )}
    </View>
  );

  const renderMediaGrid = (
    mediaAttachments: MessageAttachment[],
    handlePress: () => void,
  ) => {
    if (mediaAttachments.length === 1) {
      return renderSingleMedia(mediaAttachments);
    }

    return (
      <Shadow
        distance={1}
        startColor={'#03071214'}
        offset={[1, 1]}
        style={tw`rounded-lg bg-white`}
        containerStyle={tw`mb-2`}>
        <Pressable onPress={handlePress}>
          <View
            style={tw`flex-row flex-wrap justify-between rounded-lg bg-white mb-2 gap-2 p-2`}>
            {mediaAttachments
              .slice(0, 4)
              .map((item, idx) => renderMediaItem(item, idx, true))}
          </View>
        </Pressable>
      </Shadow>
    );
  };

  const renderSingleMedia = (mediaAttachments: MessageAttachment[]) => (
    <>
      {mediaAttachments.map((item, idx) => (
        <Pressable key={idx} onPress={() => handlePressMedia(item)}>
          <Shadow
            distance={1}
            startColor={'#03071214'}
            offset={[1, 1]}
            style={tw`rounded-lg bg-white`}
            containerStyle={tw`mb-2`}>
            <View
              style={tw`mb-2 border-[9.5px] border-white rounded-lg bg-white`}>
              {renderMediaItem(item, idx)}
            </View>
          </Shadow>
        </Pressable>
      ))}
    </>
  );

  return (
    <>
      {images.length > 0 &&
        renderMediaGrid(images, () => handlePressGroupedMedia(images))}
      {videos.length > 0 &&
        renderMediaGrid(videos, () => handlePressGroupedMedia(videos))}
    </>
  );
};

export default AttachedImagesVideos;
