import {DataState} from '@app/common/resources/DataState';
import {
  UpdateAccountLogoRequestParams,
  UpdateAccountLogoResponse,
} from '../data_sources/RemoteAccountDataSource';

interface AccountRepository {
  saveSelectedAccount(accountUuid: string): boolean;
  getSelectedAccount(): string;
  removeSelectedAccount(): void;
  updateAccountLogo(
    params: UpdateAccountLogoRequestParams,
  ): Promise<DataState<UpdateAccountLogoResponse>>;
}

export default AccountRepository;
