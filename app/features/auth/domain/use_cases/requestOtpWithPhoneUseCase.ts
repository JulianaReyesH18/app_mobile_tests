import {TYPES, container} from '@app/common/inversify.config';
import {UseCase} from '@app/common/use_cases/use_case';
import {injectable} from 'inversify';
import {VerificationCodeRepository} from '@app/features/auth/domain/repositories/validationCodeRepository';
import {
  RequestCodeResponse,
  VerificationCodeChannel,
  VerificationCodeType,
} from '@app/features/auth/domain/data_sources/verificationCodeDataSource';
import {DataState} from '@app/common/resources/DataState';

interface RequestOtpWithPhoneUseCaseParams {
  phoneNumber: string;
  codeType: VerificationCodeType;
  channel: VerificationCodeChannel.SMS | VerificationCodeChannel.WHATSAPP;
}

@injectable()
class RequestOtpWithPhoneUseCase
  implements
    UseCase<DataState<RequestCodeResponse>, RequestOtpWithPhoneUseCaseParams>
{
  private repository: VerificationCodeRepository;

  constructor() {
    this.repository = container.get<VerificationCodeRepository>(
      TYPES.VerificationCodeRepository,
    );
  }

  async execute({
    phoneNumber,
    codeType,
    channel,
  }: RequestOtpWithPhoneUseCaseParams): Promise<
    DataState<RequestCodeResponse>
  > {
    return this.repository.requestCode({
      phone_number: phoneNumber,
      type: codeType,
      channel,
    });
  }
}

export default RequestOtpWithPhoneUseCase;
