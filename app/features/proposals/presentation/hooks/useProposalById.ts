import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {TYPES, container} from '@app/common/inversify.config';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {useEffect} from 'react';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import GetProposalByIdUseCase from '../../domain/use_cases/getProposalByIdUseCase';

const getProposalByIdUseCase = container.get<GetProposalByIdUseCase>(
  TYPES.GetProposalByIdUseCase,
);

const authTokenManagementService = container.get<AuthTokenManagementService>(
  TYPES.AuthTokenManagementService,
);

export default function useProposalById(proposalUuid: string) {
  const {currentProposal, setCurrentProposal} = useProposalsStore();

  async function getProposalById(uuid: string) {
    const acessToken =
      await authTokenManagementService.validateAndRefreshToken();

    if (acessToken === null) {
      return null;
    }

    const proposalsResponse = await getProposalByIdUseCase.execute({
      proposalUuid: uuid,
      accessToken: acessToken,
    });
    return proposalsResponse.data;
  }

  const {data, ...query} = useQuery({
    queryKey: ['proposals', 'byId', proposalUuid],
    queryFn: () => getProposalById(proposalUuid),
    placeholderData: keepPreviousData,
    enabled: !!proposalUuid,
  });

  useEffect(() => {
    setCurrentProposal(data ?? null);
  }, [data]);

  return {currentProposal, ...query};
}
