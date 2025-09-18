import React from 'react';
import {View} from 'react-native';
import {MessageAttachment} from '@app/features/proposals/domain/entities/ProposalFeedbackMessage';
import AttachedImagesView from './AttachedImagesView';
import AttachedVideosView from './AttachedVideosView';
import tw from 'styles';

type AttachmentsScreenParams = {
  params: {
    media: MessageAttachment[];
  };
};

const AttachmentsScreen = ({
  route: {params},
}: {
  route: AttachmentsScreenParams;
}) => {
  const {media} = params;
  const images = media.filter(attachment => attachment.type === 'img');
  const videos = media.filter(attachment => attachment.type === 'video');

  return (
    <View style={tw`flex-1 bg-white`}>
      {images.length > 0 && <AttachedImagesView images={images} />}
      {videos.length > 0 && <AttachedVideosView videos={videos} />}
    </View>
  );
};

export default AttachmentsScreen;
