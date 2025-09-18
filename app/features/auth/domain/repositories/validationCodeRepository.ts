import {DataState} from '@app/common/resources/DataState';
import {
  RequestCodeParams,
  RequestCodeResponse,
  ValidateCodeRequestParams,
} from '@app/features/auth/domain/data_sources/verificationCodeDataSource';
import {VerificationCodeToken} from '@app/features/auth/domain/entities/verificationCodeToken';

interface VerificationCodeRepository {
  requestCode: (
    params: RequestCodeParams,
  ) => Promise<DataState<RequestCodeResponse>>;
  validateCode: (
    params: ValidateCodeRequestParams,
  ) => Promise<DataState<VerificationCodeToken>>;
}

export type {VerificationCodeRepository};
