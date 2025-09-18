import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {TYPES, container} from '@app/common/inversify.config';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import GetAccountServicesUseCase from '@app/features/subscription/domain/use_cases/getAccountServicesUseCase';
import {
  PlanName,
  SubscriptionStatus,
} from '@app/features/subscription/domain/entities/subscription';

const getAccountServicesUseCase = container.get<GetAccountServicesUseCase>(
  TYPES.GetAccountServicesUseCase,
);

export default function useSubscriptionDetails() {
  const {selectedAccount} = useAccountStore();

  async function getSubscriptionDetails() {
    if (!selectedAccount?.uuid) return null;

    const subscriptionResponse = await getAccountServicesUseCase.execute({
      accountUuid: selectedAccount?.uuid,
    });
    return subscriptionResponse.data;
  }

  const query = useQuery({
    queryKey: ['subscription', {cid: selectedAccount?.businessCid}],
    queryFn: () => getSubscriptionDetails(),
    placeholderData: keepPreviousData,
    throwOnError: true,
  });

  const data = query.data;

  return {
    subscription: data,
    isSimpleFlow: data?.plan_name !== PlanName.EXISTIR,
    isPendingToCancel: data?.status === SubscriptionStatus.pending_cancellation,
    planName: data?.plan_name,
    ...query,
  };
}
