import {useEffect, useMemo} from 'react';
import {container, TYPES} from '@app/common/inversify.config';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {useInfiniteQuery, useQueryClient} from '@tanstack/react-query';
import GetLastActionsUseCase from '../../domain/use_cases/getLastActionsUseCase';
import {FilterParams, useActionsStore} from '../stores/actionsStore';
import {APILastAction} from '@app/features/actions/data/models/apiLastAction';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';

const getLastActionsUseCase = container.get<GetLastActionsUseCase>(
  TYPES.GetLastActionsUseCase,
);

const authTokenManagementService = container.get<AuthTokenManagementService>(
  TYPES.AuthTokenManagementService,
);

const DEFAULT_PAGE_SIZE = 10;
const DEFAULT_PAGE = 1;

const responseDefault: APILastAction = {
  total_items: 0,
  total_pages: 0,
  current_page: 1,
  page_size: DEFAULT_PAGE_SIZE,
  has_next: true,
  has_previous: true,
  results: [],
};

export default function useLastActions() {
  const {lastActions, setLastActions, currentFilter} = useActionsStore();
  const {selectedAccountUuid} = useAccountStore();
  const queryClient = useQueryClient();

  const filterQueryParam = useMemo(() => {
    return FilterParams[currentFilter];
  }, [currentFilter]);

  const getLastActions = async (pageParam: {
    page: number;
    page_size: number;
  }) => {
    if (!selectedAccountUuid) return responseDefault;

    try {
      const accessToken =
        await authTokenManagementService.validateAndRefreshToken();
      if (!accessToken) return responseDefault;

      const lastActionsResponse = await getLastActionsUseCase.execute({
        accountId: selectedAccountUuid,
        filter: filterQueryParam,
        page: pageParam.page || DEFAULT_PAGE,
        size: pageParam.page_size || DEFAULT_PAGE_SIZE,
      });

      return lastActionsResponse.data ?? responseDefault;
    } catch (error) {
      console.error('Error fetching last actions:', error);
      return responseDefault;
    }
  };

  const query = useInfiniteQuery({
    queryKey: getQueryKey({accountId: selectedAccountUuid, filterQueryParam}),
    queryFn: ({
      pageParam = {page: DEFAULT_PAGE, page_size: DEFAULT_PAGE_SIZE},
    }) => getLastActions(pageParam),
    initialPageParam: {page: DEFAULT_PAGE, page_size: DEFAULT_PAGE_SIZE},
    enabled: !!selectedAccountUuid,
    getNextPageParam: currentPage => {
      if (currentPage.has_next) {
        return {
          page: currentPage.current_page + 1,
          page_size: DEFAULT_PAGE_SIZE,
        };
      }
    },
  });

  const removeQuery = () => {
    queryClient.removeQueries({
      queryKey: getQueryKey({
        accountId: selectedAccountUuid,
        filterQueryParam,
      }),
    });
  };

  useEffect(() => {
    return () => {
      removeQuery();
    };
  }, []);

  useEffect(() => {
    if (query.data) {
      const actions =
        query.data.pages.flatMap(page => page.results) ?? responseDefault;
      setLastActions(actions);
    }
  }, [query.data]);

  return {
    lastActions,
    ...query,
  };
}

const getQueryKey = ({
  accountId,
  filterQueryParam,
}: {
  accountId: string | null;
  filterQueryParam: string;
}) => ['lastActions', accountId, filterQueryParam];

useLastActions.getQueryKey = getQueryKey;
