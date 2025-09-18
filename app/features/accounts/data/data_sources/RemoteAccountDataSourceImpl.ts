import {DataFailed, DataState} from '@app/common/resources/DataState';
import {injectable} from 'inversify';

import AccountManagementDataSource, {
  UpdateAccountLogoRequestParams,
  UpdateAccountLogoResponse,
} from '../../domain/data_sources/RemoteAccountDataSource';
import {authHttpHandler} from '@app/features/auth/data/data_sources/apiAuthDataSourceImpl';
import {ApiResponseErrors} from '@app/common/constants/apiConstants';

@injectable()
class RemoteAccountDataSourceImpl implements AccountManagementDataSource {
  async updateAccountLogo({
    token,
    image,
    fileExtension,
    accountId,
  }: UpdateAccountLogoRequestParams): Promise<
    DataState<UpdateAccountLogoResponse>
  > {
    const formData = new FormData();
    formData.append('image', {
      uri: `data:image/${fileExtension};base64,${image}`,
      type: `image/${fileExtension}`,
      name: 'image',
    });

    return await authHttpHandler.post<UpdateAccountLogoResponse>(
      formData,
      `/users/account-management/accounts/${accountId}/profile-image`,
      token,
      {
        'Content-Type': 'multipart/form-data',
        Accept: 'application/json',
      },
    );
  }

  async notifyWebChanges(
    accessToken: string,
    accountUuid: string,
  ): Promise<DataState<{message: string}>> {
    try {
      return await authHttpHandler.post<{message: string}>(
        null,
        `/accounts/account-management/web-changes/${accountUuid}/notify`,
        accessToken,
      );
    } catch (error) {
      return new DataFailed(ApiResponseErrors.Unknown);
    }
  }
}

export {RemoteAccountDataSourceImpl};
