import {container, TYPES} from '@app/common/inversify.config';
import {DataState, DataFailed} from '@app/common/resources/DataState';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {UseCase} from '@app/common/use_cases/use_case';
import {
  DigitalAssetDetailEntity,
  AssetType,
} from '@app/features/digitalAssets/domain/entities';
import {DigitalAssetsRepository} from '@app/features/digitalAssets/domain/repositories/digitalAssetsRepository';
import {
  GetDigitalAssetUseCase,
  GetDigitalAssetUseCaseParams,
} from './getDigitalAssetUseCase';
import {injectable} from 'inversify';

export interface GetWebDigitalAssetUseCaseParams
  extends GetDigitalAssetUseCaseParams {
  assetType: AssetType.WEB;
}

@injectable()
class GetWebDigitalAssetUseCaseImpl
  implements
    UseCase<
      DataState<DigitalAssetDetailEntity | null>,
      GetWebDigitalAssetUseCaseParams
    >,
    GetDigitalAssetUseCase<GetWebDigitalAssetUseCaseParams>
{
  private repository: DigitalAssetsRepository;
  private authTokenManagementService: AuthTokenManagementService;

  constructor() {
    this.repository = container.get<DigitalAssetsRepository>(
      TYPES.DigitalAssetsRepository,
    );
    this.authTokenManagementService = container.get<AuthTokenManagementService>(
      TYPES.AuthTokenManagementService,
    );
  }

  async execute({
    accountUuid,
    assetType,
  }: GetWebDigitalAssetUseCaseParams): Promise<
    DataState<DigitalAssetDetailEntity>
  > {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (!accessToken) {
      return new DataFailed('Token is not valid');
    }

    const result = await this.repository.getDigitalAsset({
      token: accessToken,
      accountUuid,
      assetType,
    });

    return result;
  }
}

export default GetWebDigitalAssetUseCaseImpl;
