import {TYPES, container} from '@app/common/inversify.config';
import {UseCase} from '@app/common/use_cases/use_case';
import {injectable} from 'inversify';
import {SessionRepository} from '../repositories/sessionRepository';
import AccountRepository from '@app/features/accounts/domain/repositories/AccountRepository';

@injectable()
class DeleteSessionUseCase implements UseCase<void, void> {
  private repository: SessionRepository;
  private accountRepository: AccountRepository;

  constructor() {
    this.repository = container.get<SessionRepository>(TYPES.SessionRepository);
    this.accountRepository = container.get<AccountRepository>(
      TYPES.AccountRepository,
    );
  }

  async execute(_: void): Promise<void> {
    await this.accountRepository.removeSelectedAccount();
    return this.repository.deleteSession();
  }
}

export default DeleteSessionUseCase;
