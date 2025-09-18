import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {TYPES, container} from '@app/common/inversify.config';
import {DataFailed} from '@app/common/resources/DataState';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import GetSupportAgentUseCase from '../../features/tracking/domain/use_cases/getSupportAgentUseCase';
import {useEffect} from 'react';

const getSupportAgentUseCase = container.get<GetSupportAgentUseCase>(
  TYPES.GetSupportAgentUseCase,
);

export default function useSupportAgent() {
  const {selectedAccount, setSupportAgent, supportAgent} = useAccountStore();

  async function getSupportAgent() {
    if (!selectedAccount?.businessCid) return null;

    const response = await getSupportAgentUseCase.execute({
      cid: selectedAccount.businessCid,
    });

    if (response instanceof DataFailed) {
      throw response;
    }

    return response.data;
  }

  const query = useQuery({
    queryKey: [
      'projects',
      'selectedAgent',
      {cid: selectedAccount?.businessCid},
    ],
    queryFn: () => getSupportAgent(),
    placeholderData: keepPreviousData,
    enabled: !!selectedAccount?.businessCid,
  });

  useEffect(() => {
    setSupportAgent(query.data ?? null);
  }, [query.data, setSupportAgent]);

  return {supportAgent};
}
