import {DataState} from '@app/common/resources/DataState';

interface RemoteAccountDataSource {
  updateAccountLogo(
    params: UpdateAccountLogoRequestParams,
  ): Promise<DataState<UpdateAccountLogoResponse>>;

  notifyWebChanges(
    accessToken: string,
    accountUuid: string,
  ): Promise<DataState<{message: string}>>;
}

export type UpdateAccountLogoResponse = {
  message: string;
};

export type UpdateAccountLogoRequestParams = {
  token: string;
  image: string;
  accountId: string;
  fileExtension: string;
};

export default RemoteAccountDataSource;
