import {TYPES, container} from '@app/common/inversify.config';
import {UseCase} from '@app/common/use_cases/use_case';
import {injectable} from 'inversify';
import AccountRepository from '../repositories/AccountRepository';

@injectable()
class SaveSelectedAccountUseCase implements UseCase<boolean, string> {
  private repository: AccountRepository;

  constructor() {
    this.repository = container.get<AccountRepository>(TYPES.AccountRepository);
  }

  async execute(accountUuid: string): Promise<boolean> {
    return this.repository.saveSelectedAccount(accountUuid);
  }
}

export default SaveSelectedAccountUseCase;
