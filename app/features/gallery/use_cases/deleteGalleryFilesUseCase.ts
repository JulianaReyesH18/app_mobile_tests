import {injectable} from 'inversify';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {TYPES, container} from '@app/common/inversify.config';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {ApiGalleryDeleteFilesResponse} from '@app/features/gallery/data/models/apiGallery';
import {GalleryRepository} from '../domain/repositories/galleryRepository';

interface Props {
  attachmentUuid: string;
  accountUuid: string;
}

@injectable()
class DeleteGalleryFilesUseCase
  implements UseCase<DataState<ApiGalleryDeleteFilesResponse>, Props>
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
    attachmentUuid,
    accountUuid,
  }: Props): Promise<DataState<ApiGalleryDeleteFilesResponse>> {
    try {
      const accessToken =
        await this.authTokenManagementService.validateAndRefreshToken();

      if (!accessToken) {
        return new DataFailed('Token is not valid');
      }

      return await this.repository.deleteGalleryFiles({
        accessToken,
        accountUuid,
        attachmentUuid,
      });
    } catch (error) {
      console.error('DeleteGalleryFilesUseCase error:', error);
      return new DataFailed('An unexpected error occurred');
    }
  }
}

export default DeleteGalleryFilesUseCase;
