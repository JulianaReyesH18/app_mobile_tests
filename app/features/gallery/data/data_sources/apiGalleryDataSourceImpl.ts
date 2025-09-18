import {injectable} from 'inversify';
import {
  ApiResponseErrors,
  PRODLINE_SERVICE_URL,
} from '@app/common/constants/apiConstants';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {HttpRequestHandler} from '@app/common/services/HttpRequestHandler';
import FetchUtils from '@app/common/utils/FetchUtils';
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
import FormDataUtil from '@app/common/utils/FormDataUtil';
import {GalleryDataSource} from '../../domain/data_sources/galleryDataSource';

const galleryHttpHandler = new HttpRequestHandler(PRODLINE_SERVICE_URL);

@injectable()
class ApiGalleryDataSourceImpl implements GalleryDataSource {
  async getGalleryCategories(
    params: GetGalleryCategoriesRequestParams,
  ): Promise<DataState<ApiGalleryCategoriesResponse[]>> {
    const {accessToken} = params;

    return await galleryHttpHandler.get<ApiGalleryCategoriesResponse[]>(
      `/space-management/gallery/categories`,
      accessToken,
    );
  }
  async getGalleryFiles(
    params: GetGalleryFilesRequestParams,
  ): Promise<DataState<ApiGalleryFilesResponse>> {
    const {accountUuid, accessToken, page, size, filter} = params;

    const queryParams = FetchUtils.buildQueryParams({
      page,
      size,
      filter,
    });

    return await galleryHttpHandler.get<ApiGalleryFilesResponse>(
      `/space-management/accounts/${accountUuid}/gallery?${queryParams}`,
      accessToken,
    );
  }
  async deleteGalleryFiles(
    params: DeleteGalleryFilesRequestParams,
  ): Promise<DataState<ApiGalleryDeleteFilesResponse>> {
    const {accountUuid, accessToken, attachmentUuid} = params;

    return await galleryHttpHandler.delete<ApiGalleryDeleteFilesResponse>({
      endpoint: `/space-management/accounts/${accountUuid}/gallery/${attachmentUuid}`,
      accessToken: accessToken,
    });
  }

  async saveGalleryFiles(
    params: SaveGalleryFilesRequestParams,
  ): Promise<DataState<ApiGallerySaveFilesResponse>> {
    try {
      const {accessToken, attachments, accountUuid, categoryUuid} = params;
      const formData = FormDataUtil.buildFormData({
        attachments,
        categoryUuid,
      });

      return await galleryHttpHandler.post<ApiGallerySaveFilesResponse>(
        formData,
        `/space-management/accounts/${accountUuid}/gallery`,
        accessToken,
        {
          'Content-Type': 'multipart/form-data',
        },
      );
    } catch (error) {
      console.error(error);
      return new DataFailed(ApiResponseErrors.Unknown);
    }
  }
}

export default ApiGalleryDataSourceImpl;
