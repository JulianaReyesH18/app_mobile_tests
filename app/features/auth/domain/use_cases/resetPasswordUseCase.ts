import {TYPES, container} from '@app/common/inversify.config';
import {UseCase} from '@app/common/use_cases/use_case';
import {injectable} from 'inversify';
import {DataState} from '@app/common/resources/DataState';
import {AuthRepository} from '@app/features/auth/domain/repositories/authRepository';
import {ResetPasswordResponse} from '@app/features/auth/domain/data_sources/authDataSource';

interface ResetPasswordUseCaseParams {
  password: string;
  token: string;
}

@injectable()
class ResetPasswordUseCase
  implements
    UseCase<DataState<ResetPasswordResponse>, ResetPasswordUseCaseParams>
{
  private repository: AuthRepository;

  constructor() {
    this.repository = container.get<AuthRepository>(TYPES.AuthRepository);
  }

  async execute(
    params: ResetPasswordUseCaseParams,
  ): Promise<DataState<ResetPasswordResponse>> {
    return this.repository.resetPassword(params);
  }
}

export default ResetPasswordUseCase;
