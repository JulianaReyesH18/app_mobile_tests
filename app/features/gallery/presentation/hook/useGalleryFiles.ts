import {useEffect} from 'react';
import {
  keepPreviousData,
  useInfiniteQuery,
  useQueryClient,
} from '@tanstack/react-query';
import {TYPES, container} from '@app/common/inversify.config';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import GetGalleryFilesUseCase from '@app/features/gallery/use_cases/getGalleryFilesUseCase';
import {useGalleryStore} from '@app/features/gallery/presentation/stores/galleryStore';

const getGalleryFilesUseCase = container.get<GetGalleryFilesUseCase>(
  TYPES.GetGalleryFilesUseCase,
);

const DEFAULT_PAGE_SIZE = 10;
const DEFAULT_PAGE = 1;

const DefaultResponse = {
  results: [],
  total: 0,
  current_page: 1,
  has_next: false,
  has_previous: false,
  total_pages: 1,
};

export default function useGalleryFiles() {
  const {selectedAccountUuid: accountUuid} = useAccountStore();
  const {filter} = useGalleryStore();
  const {galleryFiles, setGalleryFiles} = useGalleryStore();
  const queryClient = useQueryClient();

  async function getGalleryFiles(pageParam: {page: number; page_size: number}) {
    if (accountUuid === null) {
      return null;
    }

    const response = await getGalleryFilesUseCase.execute({
      accountUuid,
      filter,
      page: pageParam.page,
      size: pageParam.page_size,
    });

    return response.data ?? DefaultResponse;
  }
  const removeQuery = () => {
    queryClient.removeQueries({
      queryKey: getQueryKey({
        accountUuid,
        filter,
      }),
    });
  };

  const galleryFilesQuery = useInfiniteQuery({
    queryKey: getQueryKey({accountUuid, filter}),
    queryFn: ({
      pageParam = {page: DEFAULT_PAGE, page_size: DEFAULT_PAGE_SIZE},
    }) => getGalleryFiles(pageParam),
    initialPageParam: {page: DEFAULT_PAGE, page_size: DEFAULT_PAGE_SIZE},
    placeholderData: keepPreviousData,
    enabled: !!accountUuid,
    getNextPageParam: currentPage => {
      if (currentPage?.has_next) {
        return {
          page: currentPage.current_page + 1,
          page_size: DEFAULT_PAGE_SIZE,
        };
      }
      return undefined;
    },
  });

  useEffect(() => {
    return () => {
      removeQuery();
    };
  }, []);

  const galleryFilesData = galleryFilesQuery.data;

  useEffect(() => {
    if (galleryFilesData) {
      const files = galleryFilesData?.pages.flatMap(
        page => page?.results ?? [],
      );

      setGalleryFiles(files);
    }
  }, [galleryFilesData]);

  const refetchGalleryFiles = () => {
    queryClient.refetchQueries({
      queryKey: ['galleryFiles'],
    });
  };

  return {
    galleryFiles: galleryFiles ?? [],
    hasGalleryFiles: !!galleryFiles?.length,
    refetchGalleryFiles,
    ...galleryFilesQuery,
  };
}

const getQueryKey = ({
  accountUuid,
  filter,
}: {
  accountUuid: string | null;
  filter: string;
}) => ['galleryFiles', filter, accountUuid];

useGalleryFiles.getQueryKey = getQueryKey;
