import {useRef} from 'react';
import {ActivityIndicator, View} from 'react-native';
import {VideoRef} from 'react-native-video';
import tw from 'styles';
import {useIsFocused} from '@react-navigation/native';

import {ORBIDI_ISOTYTPE_URL} from '@app/common/constants/appConstants';
import {
  Attachment,
  ProposalEntity,
} from '@app/features/proposals/domain/entities/Proposal';
import ProposalUtils from '@app/common/utils/ProposalUtils';

import ProposalCardImage from '@app/features/proposals/presentation/components/ProposalCard/ProposalCardImage';
import ProposalCardVideo from '@app/features/proposals/presentation/components/ProposalCard/ProposalCardVideo';

import {usePlacementProposalContentContext} from '@app/features/proposals/presentation/hooks/usePlacementProposalContext';

interface MultipleMediaCardContentProps {
  proposal: ProposalEntity;
}

const MultipleMediaCardContent = ({
  proposal,
}: MultipleMediaCardContentProps) => {
  const isFocused = useIsFocused();
  const videoRef = useRef<VideoRef>(null);
  const multimedia = ProposalUtils.getMultimediaAttachments(
    proposal.attachments,
  );
  const {onLayoutCarouselCount} = usePlacementProposalContentContext();

  if (!isFocused) {
    return null;
  }

  const getProposalCard = (media: Attachment) => {
    if (media.type === 'video') {
      if (!media.content) {
        return <ProposalCardImage imageSrc={ORBIDI_ISOTYTPE_URL} />;
      }
      return (
        <ProposalCardVideo
          uri={media.content}
          videoRef={videoRef}
          style={tw`w-full h-full -z-10 rounded-5 overflow-hidden`}
          paused
          controls={undefined}
          repeat={true}
          muted
          resizeMode={'cover'}
          renderLoader={() => (
            <View style={tw`flex-1 bg-black justify-center items-center`}>
              <ActivityIndicator size={'large'} />
            </View>
          )}
        />
      );
    }

    return (
      <ProposalCardImage
        imageSrc={media.content || ORBIDI_ISOTYTPE_URL}
        style={tw`rounded-5 flex-1`}
      />
    );
  };

  if (multimedia.length === 1) {
    return (
      <View style={tw`flex flex-1 rounded-5 bg-black`}>
        {getProposalCard(multimedia[0])}
      </View>
    );
  }

  if (multimedia.length === 2) {
    return (
      <View style={tw`flex flex-1 rounded-5 bg-black`}>
        <View style={tw`flex-1`}>{getProposalCard(multimedia[0])}</View>
        <View style={tw`h-1`} />
        <View style={tw`flex-1`}>{getProposalCard(multimedia[1])}</View>
      </View>
    );
  }

  if (multimedia.length === 3) {
    return (
      <View style={tw`flex flex-1 rounded-5 bg-black`}>
        <View style={tw`flex-1 flex-row`}>
          <View style={tw`flex-1`}>{getProposalCard(multimedia[0])}</View>
          <View style={tw`w-1`} />
          <View style={tw`flex-1`}>{getProposalCard(multimedia[1])}</View>
        </View>
        <View style={tw`h-1`} />
        <View style={tw`flex-1 rounded-5`}>
          {getProposalCard(multimedia[2])}
        </View>
      </View>
    );
  }

  return (
    <View style={tw`flex flex-1 rounded-5 bg-black`}>
      <View style={tw`flex-1 flex-row`}>
        <View style={tw`flex-1`}>{getProposalCard(multimedia[0])}</View>
        <View style={tw`w-1`} />
        <View style={tw`flex-1`}>{getProposalCard(multimedia[1])}</View>
      </View>
      <View style={tw`h-1`} />
      <View style={tw`flex-1 flex-row`}>
        <View style={tw`flex-1`}>{getProposalCard(multimedia[2])}</View>
        <View style={tw`w-1`} />
        <View style={tw`flex-1 relative`} onLayout={onLayoutCarouselCount}>
          {getProposalCard(multimedia[3])}
        </View>
      </View>
    </View>
  );
};

export default MultipleMediaCardContent;
