import {TYPES, container} from '@app/common/inversify.config';
import {DataState} from '@app/common/resources/DataState';
import {
  GetDigitalAssetRequestParams,
  DigitalAssetsDataSource,
} from '@app/features/digitalAssets/domain/data_sources/digitalAssetsDataSource';
import {DigitalAssetDetailEntity} from '@app/features/digitalAssets/domain/entities';
import {DigitalAssetsRepository} from '@app/features/digitalAssets/domain/repositories/digitalAssetsRepository';
import {injectable} from 'inversify';

@injectable()
class DigitalAssetsRepositoryImpl implements DigitalAssetsRepository {
  private digitalAssetsDataSource: DigitalAssetsDataSource;

  constructor() {
    this.digitalAssetsDataSource = container.get<DigitalAssetsDataSource>(
      TYPES.DigitalAssetsDataSource,
    );
  }

  async getDigitalAsset(
    params: GetDigitalAssetRequestParams,
  ): Promise<DataState<DigitalAssetDetailEntity>> {
    return await this.digitalAssetsDataSource.getDigitalAsset(params);
  }
}

export {DigitalAssetsRepositoryImpl};
