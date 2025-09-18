import {TYPES, container} from '@app/common/inversify.config';
import {UseCase} from '@app/common/use_cases/use_case';
import {injectable} from 'inversify';
import {AuthenticatedUserEntity} from '../entities/authenticatedUser';
import {SessionRepository} from '../repositories/sessionRepository';

@injectable()
class GetSessionUseCase
  implements UseCase<AuthenticatedUserEntity | null, void>
{
  private repository: SessionRepository;

  constructor() {
    this.repository = container.get<SessionRepository>(TYPES.SessionRepository);
  }

  async execute(_: void): Promise<AuthenticatedUserEntity | null> {
    return this.repository.getSession();
  }
}

export default GetSessionUseCase;
