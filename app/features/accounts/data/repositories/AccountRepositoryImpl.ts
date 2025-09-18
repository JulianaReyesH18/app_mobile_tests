import {TYPES, container} from '@app/common/inversify.config';

import {injectable} from 'inversify';
import AccountDataSource from '../../domain/data_sources/AccountDataSource';
import AccountRepository from '../../domain/repositories/AccountRepository';
import {DataState} from '@app/common/resources/DataState';
import RemoteAccountDataSource, {
  UpdateAccountLogoRequestParams,
  UpdateAccountLogoResponse,
} from '../../domain/data_sources/RemoteAccountDataSource';

@injectable()
class AccountRepositoryImpl implements AccountRepository {
  private dataSource: AccountDataSource;
  private remoteDataSource: RemoteAccountDataSource;

  constructor() {
    this.dataSource = container.get<AccountDataSource>(TYPES.AccountDataSource);
    this.remoteDataSource = container.get<RemoteAccountDataSource>(
      TYPES.RemoteAccountDataSource,
    );
  }

  saveSelectedAccount(accountUuid: string): boolean {
    return this.dataSource.saveSelectedAccount(accountUuid);
  }

  getSelectedAccount(): string {
    return this.dataSource.getSelectedAccount();
  }

  removeSelectedAccount() {
    return this.dataSource.removeSelectedAccount();
  }

  updateAccountLogo(
    params: UpdateAccountLogoRequestParams,
  ): Promise<DataState<UpdateAccountLogoResponse>> {
    return this.remoteDataSource.updateAccountLogo({
      token: params.token,
      image: params.image,
      accountId: params.accountId,
      fileExtension: params.fileExtension,
    });
  }
}

export default AccountRepositoryImpl;
