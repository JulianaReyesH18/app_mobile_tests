import {TYPES, container} from '@app/common/inversify.config';
import {UseCase} from '@app/common/use_cases/use_case';
import {injectable} from 'inversify';
import {VerificationCodeRepository} from '@app/features/auth/domain/repositories/validationCodeRepository';
import {
  RequestCodeResponse,
  VerificationCodeType,
} from '@app/features/auth/domain/data_sources/verificationCodeDataSource';
import {DataState} from '@app/common/resources/DataState';

interface RequestPasswordResetCodeUseCaseParams {
  email: string;
}

@injectable()
class RequestPasswordResetCodeUseCase
  implements
    UseCase<
      DataState<RequestCodeResponse>,
      RequestPasswordResetCodeUseCaseParams
    >
{
  private repository: VerificationCodeRepository;

  constructor() {
    this.repository = container.get<VerificationCodeRepository>(
      TYPES.VerificationCodeRepository,
    );
  }

  async execute({
    email,
  }: RequestPasswordResetCodeUseCaseParams): Promise<
    DataState<RequestCodeResponse>
  > {
    return this.repository.requestCode({
      email,
      type: VerificationCodeType.PASSWORD,
    });
  }
}

export default RequestPasswordResetCodeUseCase;
