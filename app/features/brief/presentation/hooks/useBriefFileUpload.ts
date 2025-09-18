import {useCallback} from 'react';
import {useTranslation} from 'react-i18next';
import DocumentPicker, {
  DocumentPickerResponse,
} from 'react-native-document-picker';
import {Allowed_BriefFileUpload_Extensions} from '@app/common/utils/FileUtils';
import {mapBriefDocumentResponse} from '@app/common/utils/mediaUtils';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {BriefBrandFilesValues} from '../../domain/entities/brief';

const MAX_FILE_ATTACHMENTS = 5;

const MAX_FILE_SIZES = {
  image: 15 * 1024 * 1024,
  document: 10 * 1024 * 1024,
};

interface UseBriefFileUploadProps {
  briefBrandFiles: BriefBrandFilesValues[];
  onChange: (value: BriefBrandFilesValues[]) => void;
}

export const useBriefFileUpload = ({
  briefBrandFiles,
  onChange,
}: UseBriefFileUploadProps) => {
  const {showAlert} = userGlobalAlertStore();
  const {t} = useTranslation();
  const brandFilesCount = briefBrandFiles?.length ?? 0;

  const clearBrandFiles = () => {
    onChange([]);
  };

  const deleteBrandFile = (indexToDelete: number) => {
    const filteredFiles = briefBrandFiles.filter((_, i) => i !== indexToDelete);

    onChange(filteredFiles);
  };

  const showFileSizeExceededAlert = () => {
    showAlert({
      title: t('brief.fileUpload.validations.fileSizeExceeded.title'),
      message: t('brief.fileUpload.validations.fileSizeExceeded.description'),
      type: 'error',
    });
  };

  const showMaxFileCountAlert = () => {
    showAlert({
      title: t('brief.fileUpload.validations.fileLimitExceeded.title'),
      message: t('brief.fileUpload.validations.fileLimitExceeded.description', {
        limit: MAX_FILE_ATTACHMENTS,
      }),
      type: 'error',
      showIcon: true,
    });
  };

  const validate = useCallback(
    (files: DocumentPickerResponse[]): boolean => {
      if (files.length === 0) {
        return false;
      }

      const fileCount = files.length;

      if (fileCount > MAX_FILE_ATTACHMENTS) {
        showMaxFileCountAlert();
        return false;
      }

      const oversized = files.some(
        file => file.size && file.size > MAX_FILE_SIZES.document,
      );

      if (oversized) {
        showFileSizeExceededAlert();
        return false;
      }

      return true;
    },
    [brandFilesCount],
  );

  const chooseFile = async () => {
    try {
      const result = await DocumentPicker.pick({
        presentationStyle: 'formSheet',
        type: Allowed_BriefFileUpload_Extensions,
        allowMultiSelection: true,
        mode: 'open',
        copyTo: 'documentDirectory',
      });

      if (!validate(result)) return;

      const mappedFiles = mapBriefDocumentResponse(result);

      onChange([...briefBrandFiles, ...mappedFiles]);
    } catch (e) {
      if (!DocumentPicker.isCancel(e)) {
        console.log('DocumentPicker error:', e);
      }
    }
  };
  return {
    chooseFile,
    clearBrandFiles,
    deleteBrandFile,
    enabledChooseFile: brandFilesCount < MAX_FILE_ATTACHMENTS,
    isNotEmpty: brandFilesCount > 0,
  };
};
