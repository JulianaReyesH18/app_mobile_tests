import {TYPES, container} from '@app/common/inversify.config';
import SendProposalMessageUseCase from '@app/features/proposals/domain/use_cases/sendProposalMessageUseCase';
import {useMutation} from '@tanstack/react-query';
import {
  FeedbackMedia,
  FileMedia,
  SelectedMedia,
} from '../screens/conversation/components/PreviewList/types';
import {useState} from 'react';

const sendProposalMessageUseCase = container.get<SendProposalMessageUseCase>(
  TYPES.SendProposalMessageUseCase,
);

interface SendMessageMutationParams {
  message: string;
  proposalId: string;
  attachments?: SelectedMedia[];
}

export default function useSendFeedbackMessage() {
  const [feedbackMedia, setFeedbackMedia] = useState<FeedbackMedia>({
    gallery: null,
    file: null,
    audio: null,
  });

  const selectedMedia = feedbackMedia.audio
    ? [feedbackMedia.audio]
    : [...(feedbackMedia?.gallery || []), ...(feedbackMedia?.file || [])];

  const sendMessageMutation = useMutation({
    mutationKey: ['sendProposalMessage'],
    mutationFn: async (values: SendMessageMutationParams) =>
      sendProposalMessageUseCase.execute(values),
  });

  const setFileAttachments = (attachments: FileMedia[]) => {
    setFeedbackMedia(prev => ({
      ...prev,
      gallery: prev.gallery,
      file: [...(prev?.file || []), ...attachments],
      audio: null,
    }));
  };

  const setMediaAttachments = (attachments: SelectedMedia[]) => {
    setFeedbackMedia(prev => ({
      ...prev,
      gallery: [...(prev?.gallery || []), ...attachments],
      file: prev.file,
      audio: null,
    }));
  };

  const setAudioAttachment = (attachment: SelectedMedia) => {
    setFeedbackMedia(prev => ({
      ...prev,
      audio: attachment,
      gallery: null,
      file: null,
    }));
  };

  const handleRemoveMediaItem = (
    fileName: string,
    mediaType: 'gallery' | 'file',
  ) => {
    setFeedbackMedia(prev => ({
      ...prev,
      [mediaType]:
        prev[mediaType]?.filter(item => item.name !== fileName) || [],
    }));
  };

  const clearAttachments = () => {
    setFeedbackMedia(prev => ({
      ...prev,
      gallery: null,
      file: null,
      audio: null,
    }));
  };

  return {
    sendMessageMutation,
    selectedMedia,
    feedbackMedia,
    setFeedbackMedia,
    setFileAttachments,
    setAudioAttachment,
    setMediaAttachments,
    handleRemoveMediaItem,
    clearAttachments,
  };
}
