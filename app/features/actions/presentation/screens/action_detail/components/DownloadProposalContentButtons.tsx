import {View} from 'react-native';
import React, {useState} from 'react';
import OrbidiText from '@app/common/components/OrbidiText';
import tw from 'styles';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {useTranslation} from 'react-i18next';
import PrimaryButton from '@app/common/components/PrimaryButton';
import DownloadIcon from '@app/common/components/icons/DownloadIcon';
import CopyIcon from '@app/common/components/icons/CopyIcon';
import {copyTextToClipboard} from '@app/common/utils/ClipboardUtils';
import ProposalUtils from '@app/common/utils/ProposalUtils';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {downloadFiles} from '@app/common/utils/DownloadUtils';
import {
  ProposalMode,
  ProposalState,
} from '@app/features/proposals/domain/entities/Proposal';

// A list of strings for proposal type that determines if the Copy texts buttons
// should be displayed or not.
const PROPOSAL_TYPES_WITH_COPY_BUTTON = [
  ProposalMode.SINGLE_MULTIMEDIA_POST,
  ProposalMode.MULTIPLE_MULTIMEDIA_POST,
  ProposalMode.SINGLE_VIDEO_POST,
];

const DOWNLOADABLE_PROPOSAL_STATE = [
  ProposalState.TASK_PENDING_TO_DEPLOY,
  ProposalState.TASK_DEPLOYED,
  ProposalState.TASK_DISCARDED,
];

export default function DownloadProposalContentButtons() {
  const {t} = useTranslation();
  const {currentProposal} = useProposalsStore();
  const {showAlert} = userGlobalAlertStore();
  const [isDownloading, setIsDownloading] = useState(false);

  const isDownloadable = currentProposal?.task_state
    ? DOWNLOADABLE_PROPOSAL_STATE.includes(currentProposal.task_state)
    : false;

  const proposalMode =
    currentProposal?.mode ?? ProposalMode.MULTIPLE_MULTIMEDIA_POST;

  const isExternal = proposalMode === ProposalMode.EXTERNAL;

  const mediaTypes = isExternal
    ? ['external_url', 'pdf']
    : ['img', 'video', 'pdf'];

  const caption = ProposalUtils.getMainText(currentProposal?.attachments ?? []);
  const mediaUris = ProposalUtils.getMediaUris(
    currentProposal?.attachments ?? [],
    mediaTypes,
  );

  const containsPdfFile = mediaUris.some(
    mediaUri => mediaUri.uri.split('.').pop() === 'pdf',
  );

  const shouldHideDownloadButton =
    (isExternal && !containsPdfFile) || !isDownloadable;

  if (shouldHideDownloadButton) {
    return null;
  }

  const shouldDisplayCopyButton = PROPOSAL_TYPES_WITH_COPY_BUTTON.includes(
    currentProposal?.mode ?? ProposalMode.SINGLE_MULTIMEDIA_POST,
  );

  const mainMediaType = mediaUris[0]?.type ?? 'img';

  const fileType = t(`common.mediaType.${mainMediaType}`).toLowerCase();

  const handleCopyText = () => {
    copyTextToClipboard(caption);
    showAlert({
      message: t('common.textCopiedToClipboard'),
      type: 'success',
    });
  };

  const handleDownloadContent = async () => {
    setIsDownloading(true);

    const downloadFilesList = mediaUris.map((mediaUri, index) => {
      const fileExtension = mediaUri.uri.split('.').pop();
      const fileName = `${currentProposal?.uuid}_${index}.${fileExtension}`;
      return {
        url: mediaUri.uri,
        fileName,
      };
    });

    const downloadResult = await downloadFiles(downloadFilesList);

    setIsDownloading(false);

    if (!downloadResult) {
      showAlert({
        message: t('proposals.actionDetails.downloadContentError'),
        type: 'error',
      });
      return;
    }

    showAlert({
      message: t('proposals.actionDetails.downloadContentSuccess'),
      type: 'success',
    });
  };

  return (
    <View
      style={tw`flex-row items-center justify-center w-full px-1 gap-2 mb-4`}>
      <PrimaryButton
        isSecondary
        containerStyle={tw`flex-1`}
        buttonStyle={tw`p-1.5`}
        disabled={isDownloading}
        loading={isDownloading}
        onPress={handleDownloadContent}
        child={
          <View style={tw`flex-row items-center gap-1 justify-center`}>
            <DownloadIcon />
            <OrbidiText
              text={t(
                `proposals.actionDetails.downloadContentByType.${proposalMode}`,
                t(`proposals.actionDetails.downloadContentByType.default`),
                {
                  type: fileType,
                },
              )}
              style={tw`font-geistMedium`}
              numberOfLines={1}
            />
          </View>
        }
      />
      {caption && shouldDisplayCopyButton && (
        <PrimaryButton
          isSecondary
          containerStyle={tw`flex-1`}
          buttonStyle={tw`p-1.5`}
          onPress={handleCopyText}
          child={
            <View style={tw`flex-row items-center gap-1 justify-center`}>
              <CopyIcon />
              <OrbidiText
                text={t('proposals.actionDetails.copyTexts')}
                style={tw`font-geistMedium`}
              />
            </View>
          }
        />
      )}
    </View>
  );
}
