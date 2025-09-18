import {container, TYPES} from '@app/common/inversify.config';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {injectable} from 'inversify';
import {GalleryDataSource} from '../../domain/data_sources/galleryDataSource';
import {GalleryRepository} from '@app/features/gallery/domain/repositories/galleryRepository';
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

@injectable()
class GalleryRepositoryImpl implements GalleryRepository {
  private readonly dataSource: GalleryDataSource;

  constructor() {
    this.dataSource = container.get<GalleryDataSource>(TYPES.GalleryDataSource);
  }

  async getGalleryCategories(
    params: GetGalleryCategoriesRequestParams,
  ): Promise<DataState<ApiGalleryCategoriesResponse[]>> {
    try {
      return await this.dataSource.getGalleryCategories(params);
    } catch (error) {
      return new DataFailed(`Failed to fetch gallery categories ${error}`);
    }
  }

  async getGalleryFiles(
    params: GetGalleryFilesRequestParams,
  ): Promise<DataState<ApiGalleryFilesResponse>> {
    try {
      return await this.dataSource.getGalleryFiles(params);
    } catch (error) {
      return new DataFailed(`Failed to fetch gallery files ${error}`);
    }
  }

  async deleteGalleryFiles(
    params: DeleteGalleryFilesRequestParams,
  ): Promise<DataState<ApiGalleryDeleteFilesResponse>> {
    try {
      return await this.dataSource.deleteGalleryFiles(params);
    } catch (error) {
      return new DataFailed(`Failed to delete gallery file ${error}`);
    }
  }

  async saveGalleryFiles(
    params: SaveGalleryFilesRequestParams,
  ): Promise<DataState<ApiGallerySaveFilesResponse>> {
    try {
      return await this.dataSource.saveGalleryFiles(params);
    } catch (error) {
      return new DataFailed(`Failed to save gallery file ${error}`);
    }
  }
}

export default GalleryRepositoryImpl;
