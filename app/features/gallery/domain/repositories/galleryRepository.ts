import {DataState} from '@app/common/resources/DataState';
import {
  ApiGalleryCategoriesResponse,
  ApiGalleryDeleteFilesResponse,
  ApiGalleryFilesResponse,
  ApiGallerySaveFilesResponse,
  DeleteGalleryFilesRequestParams,
  GetGalleryCategoriesRequestParams,
  GetGalleryFilesRequestParams,
  SaveGalleryFilesRequestParams,
} from '@app/features/gallery/data/models/apiGallery';

interface GalleryRepository {
  getGalleryCategories(
    params: GetGalleryCategoriesRequestParams,
  ): Promise<DataState<ApiGalleryCategoriesResponse[]>>;
  getGalleryFiles(
    params: GetGalleryFilesRequestParams,
  ): Promise<DataState<ApiGalleryFilesResponse>>;
  deleteGalleryFiles(
    params: DeleteGalleryFilesRequestParams,
  ): Promise<DataState<ApiGalleryDeleteFilesResponse>>;
  saveGalleryFiles(
    params: SaveGalleryFilesRequestParams,
  ): Promise<DataState<ApiGallerySaveFilesResponse>>;
}

export type {GalleryRepository};
