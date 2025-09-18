import {TYPES, container} from '@app/common/inversify.config';
import {UseCase} from '@app/common/use_cases/use_case';
import {injectable} from 'inversify';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {VerifyAccountResponse} from '@app/features/auth/domain/data_sources/authDataSource';
import {AuthRepository} from '@app/features/auth/domain/repositories/authRepository';

interface VerifyAccountUseCaseParams {
  phoneNumber: string;
}

@injectable()
class VerifyAccountUseCase
  implements
    UseCase<DataState<VerifyAccountResponse>, VerifyAccountUseCaseParams>
{
  private repository: AuthRepository;

  constructor() {
    this.repository = container.get<AuthRepository>(TYPES.AuthRepository);
  }

  async execute({
    phoneNumber,
  }: VerifyAccountUseCaseParams): Promise<DataState<VerifyAccountResponse>> {
    const response = await this.repository.verifyAccount({
      phoneNumber,
    });

    if (response instanceof DataFailed) {
      throw response;
    }

    return response;
  }
}

export default VerifyAccountUseCase;
