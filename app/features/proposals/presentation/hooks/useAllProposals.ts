import {keepPreviousData, useInfiniteQuery} from '@tanstack/react-query';
import {TYPES, container} from '@app/common/inversify.config';
import GetAccountProposalsUseCase from '../../domain/use_cases/getAccountProposalsUseCase';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {useEffect} from 'react';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {
  APIProposals,
  ProposalEntity,
} from '@app/features/proposals/domain/entities/Proposal';

const getAccountProposalsUseCase = container.get<GetAccountProposalsUseCase>(
  TYPES.GetAccountProposalsUseCase,
);

const authTokenManagementService = container.get<AuthTokenManagementService>(
  TYPES.AuthTokenManagementService,
);

const DEFAULT_PAGE_SIZE = 3;
const DEFAULT_PAGE = 1;

interface UseAllProposalsProps {
  paginated?: boolean;
}

interface PageParam {
  page: number;
  page_size: number;
}

export default function useAllProposals({
  paginated = false,
}: UseAllProposalsProps = {}) {
  const {proposals, tappedCardUuid, setProposals, setTappedProposalOnTop} =
    useProposalsStore();
  const {selectedAccountUuid: accountId} = useAccountStore();

  async function getAllProposals(_pageParam: PageParam) {
    if (accountId === null) {
      return null;
    }

    const accessToken =
      await authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return null;
    }

    const proposalsResponse = await getAccountProposalsUseCase.execute({
      accountId,
      accessToken,
      page: undefined,
      size: undefined,
    });
    return proposalsResponse.data ?? [];
  }

  const query = useInfiniteQuery({
    queryKey: getQueryKey({accountId, paginated}),
    queryFn: ({
      pageParam = {page: DEFAULT_PAGE, page_size: DEFAULT_PAGE_SIZE},
    }) => getAllProposals(pageParam),
    initialPageParam: {page: DEFAULT_PAGE, page_size: DEFAULT_PAGE_SIZE},
    placeholderData: keepPreviousData,
    enabled: !!accountId,
    throwOnError: true,
    getNextPageParam: currentPage => {
      if ((currentPage as APIProposals)?.has_next) {
        return {
          page: (currentPage as APIProposals).current_page + 1,
          page_size: DEFAULT_PAGE_SIZE,
        };
      }
      return undefined;
    },
  });

  const {data} = query;

  useEffect(() => {
    const dataProposals = data?.pages.flatMap(page => page as ProposalEntity[]);

    if (dataProposals) {
      if (tappedCardUuid) {
        setTappedProposalOnTop();
        return;
      }
      setProposals(dataProposals);
    }
  }, [data]);

  return {
    proposals: proposals,
    proposalsCount: proposals?.length ?? 0,
    hasProposals: !!proposals?.length,
    queryProposals: data?.pages.flatMap(page => page as ProposalEntity[]),
    ...query,
  };
}

const getQueryKey = ({
  accountId,
  paginated,
}: {
  accountId: string | null;
  paginated?: boolean;
}) => ['proposals', accountId, paginated];

useAllProposals.getQueryKey = getQueryKey;
