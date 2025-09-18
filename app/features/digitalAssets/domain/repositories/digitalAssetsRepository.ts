import {DataState} from '@app/common/resources/DataState';
import {DigitalAssetDetailEntity} from '../entities';
import {GetDigitalAssetRequestParams} from '../data_sources/digitalAssetsDataSource';

interface DigitalAssetsRepository {
  getDigitalAsset(
    params: GetDigitalAssetRequestParams,
  ): Promise<DataState<DigitalAssetDetailEntity>>;
}

export type {DigitalAssetsRepository};
