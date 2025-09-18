import {injectable} from 'inversify';
import {
  RequestCodeParams,
  RequestCodeResponse,
  ValidateCodeRequestParams,
  VerificationCodeDataSource,
} from '@app/features/auth/domain/data_sources/verificationCodeDataSource';
import {DataState} from '@app/common/resources/DataState';
import {USER_SERVICE_URL} from '@app/common/constants/apiConstants';
import {HttpRequestHandler} from '@app/common/services/HttpRequestHandler';
import {VerificationCodeToken} from '@app/features/auth/domain/entities/verificationCodeToken';

const verificationCodeHttpHandler = new HttpRequestHandler(USER_SERVICE_URL);

@injectable()
class VerificationCodeDataSourceImpl implements VerificationCodeDataSource {
  async requestCode({
    email,
    type,
    channel,
    phone_number,
    token,
  }: RequestCodeParams): Promise<DataState<RequestCodeResponse>> {
    return await verificationCodeHttpHandler.post(
      {
        email,
        code_type: type,
        phone_number,
        channel,
      },
      `/users/code/`,
      token,
    );
  }

  async validateCode({
    code,
    code_type,
    phoneNumber,
  }: ValidateCodeRequestParams): Promise<DataState<VerificationCodeToken>> {
    return await verificationCodeHttpHandler.post(
      {
        code: code,
        code_type: code_type,
        phone_number: phoneNumber,
      },
      `/users/code/validate/`,
    );
  }
}

export {VerificationCodeDataSourceImpl};
