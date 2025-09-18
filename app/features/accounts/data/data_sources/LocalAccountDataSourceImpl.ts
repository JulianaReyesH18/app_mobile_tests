import {SELECTED_ACCOUNT_UUID} from '@app/common/constants/mmkvConstants';
import {injectable} from 'inversify';
import {MMKVLoader} from 'react-native-mmkv-storage';
import AccountDataSource from '../../domain/data_sources/AccountDataSource';

@injectable()
class LocalAccountDataSourceImpl implements AccountDataSource {
  private storage = new MMKVLoader().initialize();

  saveSelectedAccount(accountUuid: string): boolean {
    return this.storage.setString(SELECTED_ACCOUNT_UUID, accountUuid);
  }

  getSelectedAccount(): string {
    return this.storage.getString(SELECTED_ACCOUNT_UUID);
  }

  removeSelectedAccount(): boolean {
    return this.storage.removeItem(SELECTED_ACCOUNT_UUID);
  }
}

export default LocalAccountDataSourceImpl;
