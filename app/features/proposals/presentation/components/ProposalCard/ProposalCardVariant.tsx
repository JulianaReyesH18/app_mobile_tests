import {ImageStyle, StyleProp, ViewStyle} from 'react-native';
import React, {ReactElement, useRef} from 'react';
import {SupportedProposalModes} from './ProposalCard';
import {VideoRef} from 'react-native-video';
import ProposalUtils from '@app/common/utils/ProposalUtils';
import {
  ProposalEntity,
  ProposalMode,
} from '@app/features/proposals/domain/entities/Proposal';
import SingleVideoCard, {SingleVideoCardProps} from './SingleVideoCard';
import MultipleMediaCard, {
  MultipleMediaCardProps,
} from './MultipleMediaCard/MultipleMediaCard';
import SingleMediaCard, {SingleMediaCardProps} from './SingleMediaCard';
import StoryCard from './StoryCard';

type CardProps<T> = T extends ProposalMode.SINGLE_VIDEO_POST
  ? SingleVideoCardProps
  : T extends ProposalMode.MULTIPLE_MULTIMEDIA_POST
  ? MultipleMediaCardProps
  : SingleMediaCardProps;

const CARD_VARIANTS: {
  [X in SupportedProposalModes]: (props: CardProps<X>) => ReactElement;
} = {
  [ProposalMode.SINGLE_MULTIMEDIA_POST]: SingleMediaCard,
  [ProposalMode.SINGLE_VIDEO_POST]: SingleVideoCard,
  [ProposalMode.STORIES]: StoryCard,
  [ProposalMode.MULTIPLE_MULTIMEDIA_POST]: MultipleMediaCard,
  [ProposalMode.EXTERNAL]: SingleMediaCard,
};

const temporalLoadingImage =
  'https://w0.peakpx.com/wallpaper/280/48/HD-wallpaper-loading-black-lock-logo-premium-saying-sayings-screen-sorry-ultra.jpg';

export interface ProposalCardVariantProps {
  proposal: ProposalEntity;
  onPress: () => void;
  imageStyle?: ImageStyle;
  overlayHeaderContainerStyle?: StyleProp<ViewStyle>;
  compact?: boolean;
}

export default function ProposalCardVariant({
  proposal,
  onPress,
  imageStyle,
  overlayHeaderContainerStyle,
  compact,
}: ProposalCardVariantProps) {
  const CardVariant =
    CARD_VARIANTS[proposal.mode as SupportedProposalModes] || SingleMediaCard;
  const videoRef = useRef<VideoRef>(null);
  const videoPlayerProps = {
    videoRef: videoRef,
    uri: ProposalUtils.getMainVideo(proposal.attachments),
    controls: false,
    poster: temporalLoadingImage,
  };

  return (
    <CardVariant
      onPress={onPress}
      proposal={proposal}
      videoProps={videoPlayerProps}
      imageStyle={imageStyle}
      overlayHeaderContainerStyle={overlayHeaderContainerStyle}
      compact={compact}
    />
  );
}
