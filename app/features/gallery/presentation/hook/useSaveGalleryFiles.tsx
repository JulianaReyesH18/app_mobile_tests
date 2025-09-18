import {ImagePickerResponse} from 'react-native-image-picker';
import {ActivityIndicator} from 'react-native-paper';
import {useTranslation} from 'react-i18next';
import {useMutation} from '@tanstack/react-query';
import DocumentPicker, {
  DocumentPickerResponse,
} from 'react-native-document-picker';
import tw from 'styles';
import {TYPES, container} from '@app/common/inversify.config';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {DataFailed} from '@app/common/resources/DataState';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {ApiGallerySaveFilesResponse} from '@app/features/gallery/data/models/apiGallery';
import useGalleryFiles from '@app/features/gallery/presentation/hook/useGalleryFiles';
import SaveGalleryFilesUseCase from '@app/features/gallery/use_cases/saveGalleryFilesUseCase';
import {GallerySelectedMedia} from '@app/features/gallery/domain/entities/GalleryEntities';
import {useGalleryStore} from '@app/features/gallery/presentation/stores/galleryStore';
import {
  mapDocumentResponse,
  mapPickerResponse,
} from '@app/common/utils/mediaUtils';
import FileUtils, {
  Allowed_GalleryFile_Extensions,
} from '@app/common/utils/FileUtils';
import CheckCircleOutlineIcon from '@app/common/components/icons/CheckCircleOutlineIcon';

interface SaveGalleryFilesMutationParams {
  attachments?: GallerySelectedMedia[];
  categoryUuid?: string;
}

const saveGalleryFilesUseCase = container.get<SaveGalleryFilesUseCase>(
  TYPES.SaveGalleryFilesUseCase,
);

const MAX_FILE_ATTACHMENTS = 10;

const MAX_FILE_SIZES = {
  image: 15 * 1024 * 1024,
  video: 30 * 1024 * 1024,
  document: 5 * 1024 * 1024,
};

export default function useSaveGalleryFiles() {
  const {selectedAccount} = useAccountStore();
  const {refetchGalleryFiles} = useGalleryFiles();
  const {t} = useTranslation();
  const {showAlert} = userGlobalAlertStore();
  const {
    filesToUpload,
    filesToUploadCategory,
    setFilesToUpload,
    setFilesToUploadCategory,
    setFilter,
  } = useGalleryStore();

  const validateFiles = (files: DocumentPickerResponse[]): boolean => {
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
  };

  const validateMedia = (files: ImagePickerResponse): boolean => {
    if (!files.assets || files.assets.length === 0) {
      return false;
    }

    const fileCount = files.assets.length;

    if (fileCount > MAX_FILE_ATTACHMENTS) {
      showMaxFileCountAlert();
      return false;
    }

    const oversized = files.assets.some(file => {
      if (file.type?.includes('video')) {
        return file.fileSize && file.fileSize > MAX_FILE_SIZES.video;
      }

      return file.fileSize && file.fileSize > MAX_FILE_SIZES.image;
    });

    if (oversized) {
      showFileSizeExceededAlert();
      return false;
    }

    return true;
  };

  const saveFile = async ({
    attachments,
    categoryUuid,
  }: SaveGalleryFilesMutationParams): Promise<ApiGallerySaveFilesResponse | null> => {
    if (!selectedAccount?.uuid) return null;

    const response = await saveGalleryFilesUseCase.execute({
      accountUuid: selectedAccount.uuid,
      categoryUuid: categoryUuid || '',
      attachments,
    });

    if (response instanceof DataFailed) {
      throw response;
    }

    return response.data;
  };

  const mutation = useMutation<
    ApiGallerySaveFilesResponse | null,
    Error,
    SaveGalleryFilesMutationParams
  >({
    mutationFn: saveFile,
    onMutate: () => {
      showAlert({
        message: t('gallery.addNew.loading'),
        type: 'info',
        autoHide: false,
        showIcon: true,
        iconSource: (
          <ActivityIndicator size={20} color={tw.color('textSoft')} />
        ),
      });
    },
    onSuccess: () => {
      refetchGalleryFiles();
      setFilesToUpload(null);
      setFilesToUploadCategory(null);
      setFilter('');
      showAlert({
        message: t('gallery.addNew.success'),
        type: 'success',
        autoHide: true,
        showIcon: true,
        iconSource: (
          <CheckCircleOutlineIcon
            width={20}
            height={20}
            color={tw.color('successPrimary')}
          />
        ),
      });
    },
    onError: () => {
      showAlert({
        message: t('gallery.validations.sendMessageFailed'),
        type: 'error',
        autoHide: true,
        showIcon: true,
      });
    },
  });

  const chooseGalleryMedia = async () => {
    try {
      const pickerResponse = await FileUtils.openMediaPicker({
        mediaType: 'mixed',
        includeBase64: false,
        selectionLimit: MAX_FILE_ATTACHMENTS,
      });

      const isValid = pickerResponse && validateMedia(pickerResponse);

      if (!isValid) return;

      const mappedMedia = await mapPickerResponse(pickerResponse.assets || []);

      return mappedMedia;
    } catch (e) {
      console.log('Media picker error:', e);
    }
  };

  const chooseGalleryFile = async () => {
    try {
      const result = await DocumentPicker.pick({
        presentationStyle: 'formSheet',
        type: Allowed_GalleryFile_Extensions,
        allowMultiSelection: true,
      });

      if (!validateFiles(result)) return;

      const mappedFiles = mapDocumentResponse(result);

      return mappedFiles;
    } catch (e) {
      if (!DocumentPicker.isCancel(e)) {
        console.log('DocumentPicker error:', e);
      }
    }
  };

  const uploadFiles = () => {
    if (filesToUpload && filesToUploadCategory) {
      mutation.mutate({
        attachments: filesToUpload,
        categoryUuid: filesToUploadCategory.uuid,
      });
    }
  };

  const showMaxFileCountAlert = () => {
    showAlert({
      title: t('gallery.validations.fileLimitExceeded.title'),
      message: t('gallery.validations.fileLimitExceeded.description', {
        limit: MAX_FILE_ATTACHMENTS,
      }),
      type: 'error',
      showIcon: true,
    });
  };

  const showFileSizeExceededAlert = () => {
    showAlert({
      title: t('gallery.validations.fileSizeExceeded.title'),
      message: t('gallery.validations.fileSizeExceeded.description'),
      type: 'error',
    });
  };

  return {
    chooseGalleryFile,
    chooseGalleryMedia,
    uploadFiles,
    galleryFileStatus: mutation.status,
    isPending: mutation.isPending,
  };
}
