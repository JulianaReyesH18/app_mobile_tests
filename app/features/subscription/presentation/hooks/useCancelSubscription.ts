import {container, TYPES} from '@app/common/inversify.config';
import CancelSubscriptionUseCase, {
  CancelSubscriptionUseCaseParams,
} from '../../domain/use_cases/cancelSubscriptionUseCase';
import {CancellationFormValues} from '../components/CancelSubscription/Steps/CancelFormStep';
import useSubscriptionDetails from '../hooks/useSubscriptionDetails';

import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {useMutation} from '@tanstack/react-query';
import {DataState} from '@app/common/resources/DataState';
import {CancelSubscriptionResponse} from '../../domain/data_sources/subscriptionDataSource';

const cancelSubscriptionUseCase = container.get<CancelSubscriptionUseCase>(
  TYPES.CancelSubscriptionUseCase,
);

interface CancelSubscriptionParams {
  onSuccess?: (
    data: DataState<CancelSubscriptionResponse>,
    variables: CancelSubscriptionUseCaseParams,
    context: unknown,
  ) => Promise<unknown> | unknown;
}

export default function useCancelSubscription({
  onSuccess,
}: CancelSubscriptionParams) {
  const {selectedAccount} = useAccountStore();
  const {planName} = useSubscriptionDetails();

  const cancelSubscriptionMutation = useMutation({
    mutationKey: ['cancelSubscription'],
    mutationFn: (values: CancelSubscriptionUseCaseParams) =>
      cancelSubscriptionUseCase.execute(values),
    onSuccess,
  });

  const cancelSubscription = (values: CancellationFormValues) => {
    const reason = values.reason;
    const otherReason = values.otherReason;

    if (!selectedAccount?.uuid || !planName || !reason) {
      return;
    }

    cancelSubscriptionMutation.mutate({
      accountUuid: selectedAccount?.uuid,
      planName,
      reason: reason,
      otherReason: otherReason,
    });
  };

  return {cancelSubscription, isPending: cancelSubscriptionMutation.isPending};
}
