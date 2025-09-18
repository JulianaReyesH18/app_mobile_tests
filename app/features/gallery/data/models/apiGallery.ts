import {
  GalleryCategory,
  GalleryFile,
  GallerySelectedMedia,
} from '@app/features/gallery/domain/entities/GalleryEntities';

export interface GetGalleryCategoriesRequestParams {
  accessToken: string;
}

export interface GetGalleryFilesRequestParams {
  accessToken: string;
  accountUuid: string;
  filter: string;
  page: number;
  size: number;
}

export interface DeleteGalleryFilesRequestParams {
  accessToken: string;
  accountUuid: string;
  attachmentUuid: string;
}

export interface SaveGalleryFilesRequestParams {
  accessToken: string;
  accountUuid: string;
  categoryUuid: string;
  attachments?: GallerySelectedMedia[];
}

export interface ApiGalleryCategoriesResponse extends GalleryCategory {}

export interface ApiGalleryFilesResponse {
  results: GalleryFile[];
  total: number;
  current_page: number;
  has_next: boolean;
  has_previous: boolean;
  total_pages: number;
}

export interface ApiGalleryDeleteFilesResponse {
  message: string;
}
export interface ApiGallerySaveFilesResponse {
  message: string;
}
