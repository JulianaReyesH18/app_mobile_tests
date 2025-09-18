import {useMutation} from '@tanstack/react-query';
import {TYPES, container} from '@app/common/inversify.config';
import {DataFailed} from '@app/common/resources/DataState';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import DeleteGalleryFilesUseCase from '@app/features/gallery/use_cases/deleteGalleryFilesUseCase';
import {ApiGalleryDeleteFilesResponse} from '@app/features/gallery/data/models/apiGallery';
import useGalleryFiles from '@app/features/gallery/presentation/hook/useGalleryFiles';

const deleteGalleryFilesUseCase = container.get<DeleteGalleryFilesUseCase>(
  TYPES.DeleteGalleryFilesUseCase,
);

export default function useDeleteGalleryFiles() {
  const {selectedAccount} = useAccountStore();
  const {refetchGalleryFiles} = useGalleryFiles();

  async function deleteGalleryFile(attachmentUuid: string) {
    if (!selectedAccount?.uuid) {
      return null;
    }

    const response = await deleteGalleryFilesUseCase.execute({
      accountUuid: selectedAccount.uuid,
      attachmentUuid,
    });

    if (response instanceof DataFailed) {
      throw response;
    }

    return response.data;
  }

  const mutation = useMutation<
    ApiGalleryDeleteFilesResponse | null,
    Error,
    string
  >({
    mutationFn: deleteGalleryFile,
    onSuccess: () => {
      refetchGalleryFiles();
    },
  });

  return {
    deleteGalleryFileById: mutation.mutate,
    isPending: mutation.isPending,
  };
}
