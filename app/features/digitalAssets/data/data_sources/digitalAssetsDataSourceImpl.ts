import {TRACKING_SERVICE_URL} from '@app/common/constants/apiConstants';
import {DataState} from '@app/common/resources/DataState';
import {HttpRequestHandler} from '@app/common/services/HttpRequestHandler';
import {
  DigitalAssetsDataSource,
  GetDigitalAssetRequestParams,
} from '@app/features/digitalAssets/domain/data_sources/digitalAssetsDataSource';
import {DigitalAssetDetailEntity} from '@app/features/digitalAssets/domain/entities';
import {AssetTypeMapper} from '@app/features/digitalAssets/domain/utils/assetTypeMapper';
import {injectable} from 'inversify';

const digitalAssetsHttpHandler = new HttpRequestHandler(TRACKING_SERVICE_URL);

@injectable()
class DigitalAssetsDataSourceImpl implements DigitalAssetsDataSource {
  async getDigitalAsset(
    params: GetDigitalAssetRequestParams,
  ): Promise<DataState<DigitalAssetDetailEntity>> {
    const apiPath = AssetTypeMapper.toApiPath(
      params.assetType,
      params.socialMediaAccount,
    );

    const fromDate = params.from_date?.toISOString();
    const toDate = params.to_date?.toISOString();

    const queryParams = new URLSearchParams();

    if (fromDate) {
      queryParams.append('from_date', fromDate);
    }
    if (toDate) {
      queryParams.append('to_date', toDate);
    }

    const endpoint = `/digital-assets/${
      params.accountUuid
    }/${apiPath}?${queryParams.toString()}`;

    const response =
      await digitalAssetsHttpHandler.get<DigitalAssetDetailEntity>(
        endpoint,
        params.token,
      );

    return response;
  }
}

export {DigitalAssetsDataSourceImpl};
