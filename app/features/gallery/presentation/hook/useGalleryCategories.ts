import {useEffect} from 'react';
import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {TYPES, container} from '@app/common/inversify.config';
import GetGalleryCategoriesUseCase from '../../use_cases/getGalleryCategoriesUseCase';
import {useGalleryStore} from '@app/features/gallery/presentation/stores/galleryStore';

const getGalleryCategoriesUseCase = container.get<GetGalleryCategoriesUseCase>(
  TYPES.GetGalleryCategoriesUseCase,
);

export default function useGalleryCategories() {
  const {categories, setCategories} = useGalleryStore();

  const {data, ...query} = useQuery({
    queryKey: getQueryKey(),
    queryFn: async () => getGalleryCategoriesUseCase.execute(),
    placeholderData: keepPreviousData,
  });

  const dataCategories = data?.data;

  useEffect(() => {
    if (dataCategories) {
      setCategories(dataCategories ?? []);
    }
  }, [dataCategories]);

  const hasCategories = !!(categories && categories.length > 0);

  return {
    galleryCategories: categories ?? [],
    hasCategories,
    ...query,
  };
}

const getQueryKey = () => ['galleryCategories'];

useGalleryCategories.getQueryKey = getQueryKey;
