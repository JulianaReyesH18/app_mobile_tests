import {TYPES, container} from '@app/common/inversify.config';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {VerifyAccountResponse} from '@app/features/auth/domain/data_sources/authDataSource';

import VerifyAccountUseCase from '@app/features/auth/domain/use_cases/verifyAccountIUseCase';

import {useMutation} from '@tanstack/react-query';

const verifyAccountUseCase = container.get<VerifyAccountUseCase>(
  TYPES.VerifyAccountUseCase,
);

export default function useVerifyAccount() {
  const verifyAccountMutation = useMutation<
    DataState<VerifyAccountResponse>,
    DataFailed,
    {
      phoneNumber: string;
    },
    unknown
  >({
    mutationFn: async ({phoneNumber}: {phoneNumber: string}) => {
      return await verifyAccountUseCase.execute({phoneNumber});
    },
  });

  return {verifyAccountMutation};
}
