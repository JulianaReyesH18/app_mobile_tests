import {useState} from 'react';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import ProposalUtils from '@app/common/utils/ProposalUtils';

const MEDIA_DEFAULT_DURATION = 5000;
const useProposalStoryMedia = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMediaPaused, setIsMediaPaused] = useState(false);
  const [mediaDuration, setMediaDuration] = useState(MEDIA_DEFAULT_DURATION);

  const {currentProposal} = useProposalsStore();

  const mediaUris = ProposalUtils.getMediaUris(
    currentProposal?.attachments ?? [],
  );

  const mediaLength = mediaUris.length;
  const mediaUri = mediaLength > 0 ? mediaUris[currentIndex].uri : undefined;
  const mediaType = mediaLength > 0 ? mediaUris[currentIndex].type : undefined;
  const isPremium = !!currentProposal?.is_premium;

  return {
    currentIndex,
    setCurrentIndex,
    setIsMediaPaused,
    setMediaDuration,
    mediaDuration,
    mediaDefaultDuration: MEDIA_DEFAULT_DURATION,
    isMediaPaused,
    mediaUri,
    mediaType,
    mediaLength,
    isPremium,
  };
};

export default useProposalStoryMedia;
