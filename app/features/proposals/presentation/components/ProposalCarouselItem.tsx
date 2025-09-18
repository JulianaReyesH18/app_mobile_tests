import {Attachment} from '@app/features/proposals/domain/entities/Proposal';
import ProposalCardVideo from '@app/features/proposals/presentation/components/ProposalCard/ProposalCardVideo';
import {useRef, useState} from 'react';
import {ActivityIndicator, View} from 'react-native';
import {VideoRef} from 'react-native-video';
import tw from 'styles';
import ProposalCardImage from '@app/features/proposals/presentation/components/ProposalCard/ProposalCardImage';
import {ORBIDI_ISOTYTPE_URL} from '@app/common/constants/appConstants';

interface ProposalCarouselItemProps {
  isVisibile: boolean;
  media: Attachment;
  width: number;
}

export default function ProposalCarouselItem({
  isVisibile,
  media,
  width,
}: Readonly<ProposalCarouselItemProps>) {
  const [isBufferingVideo, setIsBufferingVideo] = useState(false);
  const videoRef = useRef<VideoRef>(null);

  return (
    <View
      key={media.content?.toString()}
      style={tw`flex w-[${width}px] relative`}>
      {media.type === 'video' ? (
        isVisibile && (
          <>
            {media.content ? (
              <>
                <ProposalCardVideo
                  uri={media.content}
                  videoRef={videoRef}
                  paused={false}
                  repeat
                  style={tw`w-full h-full -z-10 bg-black`}
                  resizeMode="contain"
                  onBuffer={({isBuffering}) => setIsBufferingVideo(isBuffering)}
                />
                <ActivityIndicator
                  style={tw`absolute`}
                  size="large"
                  color="white"
                  animating={isBufferingVideo}
                />
              </>
            ) : (
              <ProposalCardImage
                key={media.content?.toString()}
                imageSrc={ORBIDI_ISOTYTPE_URL}
              />
            )}
          </>
        )
      ) : (
        <ProposalCardImage
          key={media.content?.toString()}
          imageSrc={media.content || ORBIDI_ISOTYTPE_URL}
        />
      )}
    </View>
  );
}
