import {TYPES, container} from '@app/common/inversify.config';
import {DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {injectable} from 'inversify';
import {AuthenticatedUserEntity} from '../entities/authenticatedUser';
import {AuthRepository} from '../repositories/authRepository';

@injectable()
class RefreshTokenUseCase
  implements UseCase<DataState<AuthenticatedUserEntity>, string>
{
  private repository: AuthRepository;

  constructor() {
    this.repository = container.get<AuthRepository>(TYPES.AuthRepository);
  }

  async execute(params: string): Promise<DataState<AuthenticatedUserEntity>> {
    return this.repository.refreshToken(params);
  }
}

export default RefreshTokenUseCase;
