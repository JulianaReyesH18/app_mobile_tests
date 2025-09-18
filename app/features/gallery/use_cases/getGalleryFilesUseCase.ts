import {injectable} from 'inversify';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {TYPES, container} from '@app/common/inversify.config';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {GalleryRepository} from '../domain/repositories/galleryRepository';
import {ApiGalleryFilesResponse} from '@app/features/gallery/data/models/apiGallery';

interface Props {
  page: number;
  size: number;
  filter: string;
  accountUuid: string;
}
@injectable()
class GetGalleryFilesUseCase
  implements UseCase<DataState<ApiGalleryFilesResponse>, Props>
{
  private readonly repository: GalleryRepository;
  private readonly authTokenManagementService: AuthTokenManagementService;

  constructor() {
    this.repository = container.get<GalleryRepository>(TYPES.GalleryRepository);
    this.authTokenManagementService = container.get<AuthTokenManagementService>(
      TYPES.AuthTokenManagementService,
    );
  }

  async execute({
    page,
    size,
    filter,
    accountUuid,
  }: Props): Promise<DataState<ApiGalleryFilesResponse>> {
    try {
      const accessToken =
        await this.authTokenManagementService.validateAndRefreshToken();
      if (accessToken === null) {
        return new DataFailed('Token is not valid');
      }

      return await this.repository.getGalleryFiles({
        accessToken,
        accountUuid,
        filter,
        page,
        size,
      });
    } catch (error) {
      console.log('error', error);
      return new DataFailed('Error');
    }
  }
}

export default GetGalleryFilesUseCase;
