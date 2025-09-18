import {container, TYPES} from '@app/common/inversify.config';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {UseCase} from '@app/common/use_cases/use_case';
import {injectable} from 'inversify';
import {ApiGallerySaveFilesResponse} from '@app/features/gallery/data/models/apiGallery';
import {GalleryRepository} from '@app/features/gallery/domain/repositories/galleryRepository';
import {GallerySelectedMedia} from '@app/features/gallery/domain/entities/GalleryEntities';

interface SaveGalleryFilesUseCaseParams {
  accountUuid: string;
  categoryUuid: string;
  attachments?: GallerySelectedMedia[];
}

@injectable()
class SaveGalleryFilesUseCase
  implements
    UseCase<
      DataState<ApiGallerySaveFilesResponse>,
      SaveGalleryFilesUseCaseParams
    >
{
  private readonly repository: GalleryRepository;
  private readonly authTokenManagementService: AuthTokenManagementService;

  constructor() {
    this.repository = container.get<GalleryRepository>(TYPES.GalleryRepository);
    this.authTokenManagementService = container.get<AuthTokenManagementService>(
      TYPES.AuthTokenManagementService,
    );
  }

  async execute(
    params: SaveGalleryFilesUseCaseParams,
  ): Promise<DataState<ApiGallerySaveFilesResponse>> {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }

    return this.repository.saveGalleryFiles({
      accessToken,
      accountUuid: params.accountUuid,
      categoryUuid: params.categoryUuid,
      attachments: params.attachments,
    });
  }
}

export default SaveGalleryFilesUseCase;
