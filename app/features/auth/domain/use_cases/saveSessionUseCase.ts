import {TYPES, container} from '@app/common/inversify.config';
import {UseCase} from '@app/common/use_cases/use_case';
import {injectable} from 'inversify';
import {AuthenticatedUserEntity} from '../entities/authenticatedUser';
import {SessionRepository} from '../repositories/sessionRepository';

@injectable()
class SaveSessionUseCase implements UseCase<boolean, AuthenticatedUserEntity> {
  private repository: SessionRepository;

  constructor() {
    this.repository = container.get<SessionRepository>(TYPES.SessionRepository);
  }

  async execute(params: AuthenticatedUserEntity): Promise<boolean> {
    return this.repository.saveSession(params);
  }
}

export default SaveSessionUseCase;
