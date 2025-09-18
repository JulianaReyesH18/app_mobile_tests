import {TYPES, container} from '@app/common/inversify.config';

import {injectable} from 'inversify';

import {
  RequestCodeParams,
  RequestCodeResponse,
  ValidateCodeRequestParams,
  VerificationCodeDataSource,
} from '../../domain/data_sources/VerificationCodeDataSource';
import {DataState} from '@app/common/resources/DataState';
import {VerificationCodeToken} from '@app/features/auth/domain/entities/verificationCodeToken';
import {VerificationCodeRepository} from '@app/features/auth/domain/repositories/validationCodeRepository';

@injectable()
class VerificationCodeRepositoryImpl implements VerificationCodeRepository {
  private verificationCodeDataSource: VerificationCodeDataSource;

  constructor() {
    this.verificationCodeDataSource = container.get<VerificationCodeDataSource>(
      TYPES.VerificationCodeDataSource,
    );
  }

  async requestCode(
    params: RequestCodeParams,
  ): Promise<DataState<RequestCodeResponse>> {
    return this.verificationCodeDataSource.requestCode(params);
  }

  async validateCode(
    params: ValidateCodeRequestParams,
  ): Promise<DataState<VerificationCodeToken>> {
    return this.verificationCodeDataSource.validateCode(params);
  }
}

export {VerificationCodeRepositoryImpl};
