import {injectable} from 'inversify';
import * as Keychain from 'react-native-keychain';
import {SessionDataSource} from '../../domain/data_sources/sessionDataSource';
import {AuthenticatedUserEntity} from '../../domain/entities/authenticatedUser';

const SESSION_SERVICE = '26eadafd-4c40-4b39-92c5-af3502d2d7f1';

@injectable()
class KeychainAuthDataSourceImpl implements SessionDataSource {
  async saveSession(
    authenticatedUser: AuthenticatedUserEntity,
  ): Promise<boolean> {
    try {
      // Store the credentials
      await Keychain.setGenericPassword(
        authenticatedUser.access,
        authenticatedUser.refresh,
        {
          service: SESSION_SERVICE,
        },
      );
    } catch (error) {
      return false;
    }

    return true;
  }

  async getSession(): Promise<AuthenticatedUserEntity | null> {
    try {
      // Retrieve the credentials
      const credentials = await Keychain.getGenericPassword({
        service: SESSION_SERVICE,
      });
      if (credentials) {
        const authenticatedUser: AuthenticatedUserEntity = {
          access: credentials.username,
          refresh: credentials.password,
        };

        return authenticatedUser;
      } else {
        return null;
      }
    } catch (error) {
      console.log('KeychainAuthDataSourceImpl getSession error: ', error);
      throw new Error('Error getting session');
    }
  }

  async deleteSession(): Promise<void> {
    await Keychain.resetGenericPassword({
      service: SESSION_SERVICE,
    });
  }
}

export {KeychainAuthDataSourceImpl};
