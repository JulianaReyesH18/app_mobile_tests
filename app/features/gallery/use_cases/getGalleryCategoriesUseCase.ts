import {injectable} from 'inversify';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {TYPES, container} from '@app/common/inversify.config';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {ApiGalleryCategoriesResponse} from '@app/features/gallery/data/models/apiGallery';
import {GalleryRepository} from '../domain/repositories/galleryRepository';

@injectable()
class GetGalleryCategoriesUseCase
  implements UseCase<DataState<ApiGalleryCategoriesResponse[]>, null>
{
  private readonly repository: GalleryRepository;
  private readonly authTokenManagementService: AuthTokenManagementService;

  constructor() {
    this.repository = container.get<GalleryRepository>(TYPES.GalleryRepository);
    this.authTokenManagementService = container.get<AuthTokenManagementService>(
      TYPES.AuthTokenManagementService,
    );
  }

  async execute(): Promise<DataState<ApiGalleryCategoriesResponse[]>> {
    try {
      const accessToken =
        await this.authTokenManagementService.validateAndRefreshToken();
      if (accessToken === null) {
        return new DataFailed('Token is not valid');
      }

      return await this.repository.getGalleryCategories({
        accessToken,
      });
    } catch (error) {
      console.log('error', error);
      return new DataFailed('Error');
    }
  }
}

export default GetGalleryCategoriesUseCase;
