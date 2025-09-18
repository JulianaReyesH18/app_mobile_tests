import {Image} from 'react-native';
import React from 'react';
import {Attachment} from '@app/features/proposals/domain/entities/Proposal';
import ProposalUtils from '@app/common/utils/ProposalUtils';
import VideoCard from '../icons/VideoCard';
import tw from 'styles';

interface ActionItemMainMediaProps {
  attachments: Attachment[];
  styles?: string;
}

const ImageCard = (uri: string, styles = '') => {
  return (
    <Image style={tw`h-80px w-55px rounded-lg ${styles}`} source={{uri: uri}} />
  );
};

const VideoPlaceholder = (styles?: string) => {
  return <VideoCard styles={styles} />;
};
const ActionItemMainMedia = ({
  attachments,
  styles,
}: ActionItemMainMediaProps) => {
  const image = ProposalUtils.getMainImage(attachments, true);
  const video = ProposalUtils.getMainVideo(attachments);

  let Card = null;
  if (image) {
    Card = ImageCard(image, styles);
  } else if (video) {
    Card = VideoPlaceholder(styles);
  }
  return Card;
};

export default ActionItemMainMedia;
