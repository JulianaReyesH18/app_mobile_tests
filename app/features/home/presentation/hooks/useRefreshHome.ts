import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import useLastActions from '@app/features/actions/presentation/hooks/useLastActions';
import usePendingFeedbackCount from '@app/features/proposals/presentation/hooks/usePendingFeedbackCount';
import usePendingProposalsCount from '@app/features/proposals/presentation/hooks/usePendingProposalsCount';
import useTrackingProjects from '@app/features/tracking/presentation/hooks/useTrackingProjects';
import useMyData from '@app/features/users/presentation/hooks/useMyData';
import {useIsFocused} from '@react-navigation/native';
import {matchQuery, useQueryClient} from '@tanstack/react-query';
import {useCallback, useLayoutEffect, useMemo, useState} from 'react';
import useSummaryPlatform from '@app/features/inbox/presentation/hooks/useSummaryPlatform';
import useProposalsSchedule from './useProposalsSchedule';
import usePendingNotifications from '@app/features/notificationsCenter/presentation/hooks/usePendingNotifications';
import useAllNotifications from '@app/features/notificationsCenter/presentation/hooks/useAllNotifications';
import {useCheckClientFeedback} from '@app/features/clientFeedback/hook/useCheckClientFeedback.ts';
import useCompetitorsSummary from '@app/features/competitors/presentation/hooks/useCompetitorsSummary';
import useCompetitors from '@app/features/competitors/presentation/hooks/useCompetitors';

export default function useRefreshHome() {
  const [isRefetching, setIsRefetching] = useState(false);
  const {selectedAccountUuid, selectedAccount} = useSelectedAccount();

  const homeScreenQueryKeys = useMemo(() => {
    return [
      useMyData.getQueryKey(),
      ['proposals'],
      useLastActions.getQueryKey({
        accountId: selectedAccountUuid,
        filterQueryParam: '',
      }),
      useCompetitorsSummary.getQueryKey({
        universalId: selectedAccount?.universalId,
      }),
      useCompetitors.getQueryKey({
        universalId: selectedAccount?.universalId,
      }),
      useTrackingProjects.getQueryKey({
        businessCid: selectedAccount?.businessCid,
      }),
      usePendingFeedbackCount.getQueryKey({accountId: selectedAccountUuid}),
      usePendingProposalsCount.getQueryKey({accountId: selectedAccountUuid}),
      useSummaryPlatform.getQueryKey({accountId: selectedAccountUuid}),
      useProposalsSchedule.getQueryKey({accountId: selectedAccountUuid}),
      usePendingNotifications.getQueryKey({accountUuid: selectedAccountUuid}),
      useAllNotifications.getQueryKey({accountUuid: selectedAccountUuid}),
      useCheckClientFeedback.getQueryKey(),
      ['competitorSummary', selectedAccount?.universalId],
    ];
  }, [
    selectedAccount?.businessCid,
    selectedAccountUuid,
    selectedAccount?.universalId,
  ]);

  const queryClient = useQueryClient();

  const handleRefresh = useCallback(() => {
    setIsRefetching(true);
    queryClient
      .invalidateQueries({
        predicate: query => {
          return homeScreenQueryKeys.some(key =>
            matchQuery({queryKey: key}, query),
          );
        },
      })
      .finally(() => {
        setIsRefetching(false);
      });
  }, [homeScreenQueryKeys, queryClient]);

  const isFocused = useIsFocused();

  useLayoutEffect(() => {
    if (isFocused) {
      handleRefresh();
    }
  }, [handleRefresh, isFocused]);

  return {handleRefresh, isRefetching};
}
