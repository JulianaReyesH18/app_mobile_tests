import {TYPES, container} from '@app/common/inversify.config';
import {UseCase} from '@app/common/use_cases/use_case';
import {injectable} from 'inversify';
import {VerificationCodeRepository} from '@app/features/auth/domain/repositories/validationCodeRepository';
import {VerificationCodeType} from '@app/features/auth/domain/data_sources/verificationCodeDataSource';
import {DataState} from '@app/common/resources/DataState';
import {VerificationCodeToken} from '@app/features/auth/domain/entities/verificationCodeToken';

interface ValidatePasswordResetCodeUseCaseParams {
  code: number;
}

@injectable()
class ValidatePasswordResetCodeUseCase
  implements
    UseCase<
      DataState<VerificationCodeToken>,
      ValidatePasswordResetCodeUseCaseParams
    >
{
  private repository: VerificationCodeRepository;

  constructor() {
    this.repository = container.get<VerificationCodeRepository>(
      TYPES.VerificationCodeRepository,
    );
  }

  async execute({
    code,
  }: ValidatePasswordResetCodeUseCaseParams): Promise<
    DataState<VerificationCodeToken>
  > {
    return this.repository.validateCode({
      code,
      code_type: VerificationCodeType.PASSWORD,
    });
  }
}

export default ValidatePasswordResetCodeUseCase;
