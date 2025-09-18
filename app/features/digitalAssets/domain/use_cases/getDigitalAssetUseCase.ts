import {DataState} from '@app/common/resources/DataState';
import {DigitalAssetDetailEntity} from '../entities';

export interface GetDigitalAssetUseCaseParams {
  accountUuid: string;
}

export interface GetDigitalAssetUseCase<
  T extends GetDigitalAssetUseCaseParams,
> {
  execute(params: T): Promise<DataState<DigitalAssetDetailEntity>>;
}
