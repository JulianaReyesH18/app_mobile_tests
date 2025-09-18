import {TYPES, container} from '@app/common/inversify.config';
import {useMutation} from '@tanstack/react-query';
import RequestOtpWithPhoneUseCase from '@app/features/auth/domain/use_cases/requestOtpWithPhoneUseCase';
import {
  VerificationCodeChannel,
  VerificationCodeType,
} from '@app/features/auth/domain/data_sources/verificationCodeDataSource';
import ValidateOtpUseCase from '@app/features/auth/domain/use_cases/validateOtpUseCase';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {VerificationCodeToken} from '@app/features/auth/domain/entities/verificationCodeToken';

const requestOtpWithPhoneUseCase = container.get<RequestOtpWithPhoneUseCase>(
  TYPES.RequestOtpWithPhoneUseCase,
);

const validateOtpUseCase = container.get<ValidateOtpUseCase>(
  TYPES.ValidateOtpUseCase,
);

export default function useOtp() {
  const requestOtpWithPhoneMutation = useMutation({
    mutationFn: async ({
      phoneNumber,
      channel,
      codeType,
    }: {
      phoneNumber: string;
      channel: VerificationCodeChannel.SMS | VerificationCodeChannel.WHATSAPP;
      codeType: VerificationCodeType;
    }) => {
      return await requestOtpWithPhoneUseCase.execute({
        phoneNumber,
        channel,
        codeType,
      });
    },
  });

  const verifyOtpMutation = useMutation<
    DataState<VerificationCodeToken>,
    DataFailed,
    {
      code: string;
      codeType: VerificationCodeType;
      phoneNumber: string;
    },
    unknown
  >({
    mutationFn: async ({
      code,
      codeType,
      phoneNumber,
    }: {
      code: string;
      codeType: VerificationCodeType;
      phoneNumber: string;
    }) => {
      return await validateOtpUseCase.execute({
        code: parseInt(code),
        codeType,
        phoneNumber,
      });
    },
  });

  return {
    requestOtpWithPhoneMutation,
    verifyOtpMutation,
  };
}
