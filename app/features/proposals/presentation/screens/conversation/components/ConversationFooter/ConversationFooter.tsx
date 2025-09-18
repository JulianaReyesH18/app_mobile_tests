import React, {useState} from 'react';
import {useProposalsStore} from '../../../../stores/proposalStore';
import useSendFeedbackMessage from '../../../../hooks/useSendFeedbackMessage';
import {useQueryClient} from '@tanstack/react-query';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import InputBar from '../InputBar';
import FileUtils, {
  Allowed_Image_Extensions,
  Allowed_Video_Extensions,
  docExtensionsToUtiMap,
  Maximum_Documents_Size,
  Maximum_Image_Size,
  Maximum_Video_Size,
} from '@app/common/utils/FileUtils';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {Media} from '../PreviewList/types';
import DocumentPicker from 'react-native-document-picker';
import useProposalConversation from '../../../../hooks/useProposalConversation';
import LoadingIndicator from '@app/common/components/LoadingIndicator';
import PreviewList from '../PreviewList/PreviewList';
import ContextualMenu from './ContextualMenu';
import {
  mapDocumentResponse,
  mapPickerResponse,
} from '@app/common/utils/mediaUtils';
import {Asset} from 'react-native-image-picker';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {DataFailed} from '@app/common/resources/DataState';

interface ConversationFooterProps {
  proposalId: string;
}

const Max_Media_Attachments = 10;
const Max_File_Attachments = 5;

const ConversationFooter = ({proposalId}: ConversationFooterProps) => {
  const {t} = useTranslation();
  const {currentProposal} = useProposalsStore();
  const [message, setMessage] = useState('');
  const {
    sendMessageMutation,
    selectedMedia,
    feedbackMedia,
    setFileAttachments,
    setMediaAttachments,
    setAudioAttachment,
    handleRemoveMediaItem,
    clearAttachments,
  } = useSendFeedbackMessage();
  const {feedbackConversation, isLoading} = useProposalConversation({
    proposalId: proposalId,
  });
  const isLoadingChat = isLoading || !feedbackConversation;
  const queryClient = useQueryClient();
  const {trackEvent} = useEventTrack();
  const {showAlert} = userGlobalAlertStore();
  const [menuVisibility, setMenuVisibility] = useState(false);

  const showMediaPreview =
    (feedbackMedia.gallery && feedbackMedia.gallery.length > 0) ||
    (feedbackMedia.file && feedbackMedia.file.length > 0);
  const disableSendMessage =
    sendMessageMutation.isPending || (!message && !showMediaPreview);
  const disableInput = !feedbackConversation?.is_bidirectional;
  const selectionLimit =
    Max_Media_Attachments - (feedbackMedia?.gallery?.length || 0);

  const handleCloseMenu = () => {
    setMenuVisibility(false);
  };

  const handleOpenMenu = () => {
    setMenuVisibility(true);
  };

  const isInvalidFile = async (
    asset: Asset,
    isVideo: boolean,
    isImage: boolean,
  ) => {
    if (isVideo) {
      return !(await FileUtils.validateFile({
        asset,
        maximumSize: Maximum_Video_Size,
        allowedExtensions: Allowed_Video_Extensions,
      }));
    }

    if (isImage) {
      return !(await FileUtils.validateFile({
        asset,
        maximumSize: Maximum_Image_Size,
        allowedExtensions: Allowed_Image_Extensions,
      }));
    }

    return true;
  };

  const handleSendMessage = async (onSuccess?: () => void) => {
    trackEvent('feedbackConversation.sendFeedbackButtonClicked');
    if (!currentProposal?.uuid) return;

    sendMessageMutation.mutate(
      {message, proposalId: currentProposal.uuid, attachments: selectedMedia},
      {
        onSuccess: data => {
          const isFailed = data instanceof DataFailed;

          if (isFailed) {
            showAlert({
              message: t('proposals.conversation.sendMessageFailed'),
              type: 'error',
            });

            return;
          }

          setMessage('');
          clearAttachments();
          onSuccess?.();
          queryClient.invalidateQueries({
            queryKey: ['proposal', currentProposal.uuid, 'conversation'],
          });
        },
      },
    );
  };

  const handleAddImageVideo = async () => {
    if (selectionLimit <= 0) {
      showAlert({
        showIcon: true,
        message: t(
          'proposals.conversation.validations.fileLimitExceeded.description',
          {limit: Max_Media_Attachments},
        ),
        type: 'warning',
      });
      return;
    }
    try {
      const pickerResponse = await FileUtils.openMediaPicker({
        mediaType: 'mixed',
        includeBase64: false,
        selectionLimit,
      });
      handleCloseMenu();
      if (
        !pickerResponse ||
        !pickerResponse.assets ||
        pickerResponse.assets.length === 0
      ) {
        return;
      }

      for (const asset of pickerResponse.assets) {
        const isVideo = asset.type?.includes('video') ?? false;
        const isImage = asset.type?.includes('image') ?? false;

        const invalid = await isInvalidFile(asset, isVideo, isImage);
        if (invalid) {
          showAlert({
            title: t(
              'proposals.conversation.validations.fileExtensionInvalid.title',
            ),
            message: t(
              'proposals.conversation.validations.fileExtensionInvalid.description',
            ),
            type: 'error',
          });
          return;
        }
      }

      const mappedMedia = await mapPickerResponse(pickerResponse.assets || []);
      setMediaAttachments(mappedMedia);
    } catch (e) {
      handleCloseMenu();
    }
  };

  const handleAddFile = async () => {
    try {
      const response = await DocumentPicker.pick({
        presentationStyle: 'formSheet',
        type: docExtensionsToUtiMap,
        allowMultiSelection: true,
      });
      const fileSelectionExceeded =
        feedbackMedia.file?.length ||
        0 + response.length > Max_File_Attachments;
      if (fileSelectionExceeded) {
        showAlert({
          title: t(
            'proposals.conversation.validations.fileLimitExceeded.title',
          ),
          message: t(
            'proposals.conversation.validations.fileLimitExceeded.description',
            {limit: Max_File_Attachments},
          ),
          type: 'error',
        });
        return;
      }

      handleCloseMenu();
      const oversizeFileFound = response.some(
        file => file.size && file.size > Maximum_Documents_Size,
      );
      if (oversizeFileFound) {
        showAlert({
          title: t('proposals.conversation.validations.fileSizeExceeded.title'),
          message: t(
            'proposals.conversation.validations.fileSizeExceeded.description',
          ),
          type: 'error',
        });
        return;
      }

      const mappedFiles = mapDocumentResponse(response);
      setFileAttachments(mappedFiles);
    } catch (e) {
      handleCloseMenu();
      if (!DocumentPicker.isCancel(e)) console.log('Error', e);
    }
  };

  const handleInputChange = (value: string) => {
    setMessage(value);
  };

  if (isLoadingChat) {
    return (
      <LoadingIndicator
        text={t('proposals.conversation.loadingConversation')}
      />
    );
  }
  return (
    <View>
      <ContextualMenu
        visible={menuVisibility}
        closeMenu={handleCloseMenu}
        onAddImageVideo={handleAddImageVideo}
        onAddFile={handleAddFile}
      />

      {showMediaPreview && (
        <PreviewList
          selectedMedia={selectedMedia as Media[]}
          removeMediaItem={handleRemoveMediaItem}
        />
      )}
      <InputBar
        onSendPress={handleSendMessage}
        onChangeText={handleInputChange}
        inputValue={message}
        disableSendMessage={disableSendMessage}
        disableInput={disableInput}
        onPressAddMedia={handleOpenMenu}
        isLoading={sendMessageMutation.isPending}
        onFinishRecording={setAudioAttachment}
      />
    </View>
  );
};

export default ConversationFooter;
