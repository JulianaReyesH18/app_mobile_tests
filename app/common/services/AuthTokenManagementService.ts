import {AuthenticatedUserEntity} from '@app/features/auth/domain/entities/authenticatedUser';
import DeleteSessionUseCase from '@app/features/auth/domain/use_cases/deleteSessionUseCase';
import GetSessionUseCase from '@app/features/auth/domain/use_cases/getSessionUseCase';
import RefreshTokenUseCase from '@app/features/auth/domain/use_cases/refreshTokenUseCase';
import SaveSessionUseCase from '@app/features/auth/domain/use_cases/saveSessionUseCase';
import {injectable} from 'inversify';
import {ApiResponseErrors} from '../constants/apiConstants';
import {container, TYPES} from '../inversify.config';
import {DataSuccess} from '../resources/DataState';
import AuthenticationUtils from '../utils/AuthenticationUtils';

@injectable()
class AuthTokenManagementService {
  private refreshTokenUseCase: RefreshTokenUseCase;
  private getSessionUseCase: GetSessionUseCase;
  private saveSessionUseCase: SaveSessionUseCase;
  private deleteSessionUseCase: DeleteSessionUseCase;

  constructor() {
    this.refreshTokenUseCase = container.get<RefreshTokenUseCase>(
      TYPES.RefreshTokenUseCase,
    );
    this.getSessionUseCase = container.get<GetSessionUseCase>(
      TYPES.GetSessionUseCase,
    );
    this.saveSessionUseCase = container.get<SaveSessionUseCase>(
      TYPES.SaveSessionUseCase,
    );
    this.deleteSessionUseCase = container.get<DeleteSessionUseCase>(
      TYPES.DeleteSessionUseCase,
    );
  }

  async validateAndRefreshToken(): Promise<string | null> {
    const currentSession = await this.getSessionUseCase.execute();

    if (currentSession === null) {
      return null;
    }

    if (AuthenticationUtils.isTokenExpired(currentSession.access)) {
      const refreshTokenResult = await this.refreshTokenUseCase.execute(
        currentSession.refresh,
      );

      if (refreshTokenResult instanceof DataSuccess) {
        const newAuthenticatedUserEntity: AuthenticatedUserEntity = {
          access: refreshTokenResult.data!.access,
          refresh: currentSession.refresh,
        };
        await this.saveSessionUseCase.execute(newAuthenticatedUserEntity);

        return refreshTokenResult.data!.access;
      } else {
        if (refreshTokenResult.error === ApiResponseErrors.Unauthorized) {
          await this.deleteSessionUseCase.execute();
        }
        return null;
      }
    } else {
      return currentSession.access;
    }
  }
}

export {AuthTokenManagementService};
