import {DataState} from '@app/common/resources/DataState';
import {VerificationCodeToken} from '@app/features/auth/domain/entities/verificationCodeToken';

interface VerificationCodeDataSource {
  requestCode: (
    params: RequestCodeParams,
  ) => Promise<DataState<RequestCodeResponse>>;
  validateCode: (
    params: ValidateCodeRequestParams,
  ) => Promise<DataState<VerificationCodeToken>>;
}

export interface RequestCodeParams {
  token?: string;
  email?: string;
  phone_number?: string;
  type: VerificationCodeType;
  channel?: VerificationCodeChannel;
}

export interface ValidateCodeRequestParams {
  phoneNumber?: string;
  code: number;
  code_type: VerificationCodeType;
}

export interface RequestCodeResponse {
  message: string;
}

export enum VerificationCodeType {
  PASSWORD = 'PASSWORD',
  VERIFICATION_ACCOUNT = 'VERIFICATION_ACCOUNT',
}

export enum VerificationCodeChannel {
  SMS = 'SMS',
  WHATSAPP = 'WHATSAPP',
}

export type {VerificationCodeDataSource};
