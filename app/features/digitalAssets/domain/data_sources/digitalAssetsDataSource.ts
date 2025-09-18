import {DataState} from '@app/common/resources/DataState';
import {
  DigitalAssetDetailEntity,
  AssetType,
  SocialMediaAccount,
} from '../entities';

interface DigitalAssetsDataSource {
  getDigitalAsset(
    params: GetDigitalAssetRequestParams,
  ): Promise<DataState<DigitalAssetDetailEntity>>;
}

interface BaseDigitalAssetRequestParams {
  accountUuid: string;
  token: string;
}

export interface GetDigitalAssetRequestParams
  extends BaseDigitalAssetRequestParams {
  assetType: AssetType;
  socialMediaAccount?: SocialMediaAccount;
  from_date?: Date;
  to_date?: Date;
}

export type {DigitalAssetsDataSource};
