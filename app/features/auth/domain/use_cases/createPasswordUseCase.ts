import {TYPES, container} from '@app/common/inversify.config';
import {DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {AuthRepository} from '@app/features/auth/domain/repositories/authRepository';
import {injectable} from 'inversify';
import {AuthenticatedUserEntity} from '../entities/authenticatedUser';

interface CreatePasswordUseCaseParams {
  password: string;
  token: string;
}

@injectable()
class CreatePasswordUseCase
  implements
    UseCase<DataState<AuthenticatedUserEntity>, CreatePasswordUseCaseParams>
{
  private repository: AuthRepository;

  constructor() {
    this.repository = container.get<AuthRepository>(TYPES.AuthRepository);
  }

  async execute(
    params: CreatePasswordUseCaseParams,
  ): Promise<DataState<AuthenticatedUserEntity>> {
    return this.repository.createPassword(params);
  }
}

export default CreatePasswordUseCase;
