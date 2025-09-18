import {TYPES, container} from '@app/common/inversify.config';
import {UseCase} from '@app/common/use_cases/use_case';
import {injectable} from 'inversify';
import {VerificationCodeRepository} from '@app/features/auth/domain/repositories/validationCodeRepository';
import {VerificationCodeType} from '@app/features/auth/domain/data_sources/verificationCodeDataSource';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {VerificationCodeToken} from '@app/features/auth/domain/entities/verificationCodeToken';

interface ValidateOtpUseCaseParams {
  code: number;
  codeType: VerificationCodeType;
  phoneNumber: string;
}

@injectable()
class ValidateOtpUseCase
  implements
    UseCase<DataState<VerificationCodeToken>, ValidateOtpUseCaseParams>
{
  private repository: VerificationCodeRepository;

  constructor() {
    this.repository = container.get<VerificationCodeRepository>(
      TYPES.VerificationCodeRepository,
    );
  }

  async execute({
    code,
    codeType,
    phoneNumber,
  }: ValidateOtpUseCaseParams): Promise<DataState<VerificationCodeToken>> {
    const response = await this.repository.validateCode({
      code,
      code_type: codeType,
      phoneNumber,
    });

    if (response instanceof DataFailed) {
      throw response;
    }

    return response;
  }
}

export default ValidateOtpUseCase;
