import React, {
  createContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react';

import {
  ICompetitorsContextProvider,
  CompetitorType,
} from '@app/features/competitors/presentation/types';
import {GoogleValuesType} from '../../domain/entities/competitors';

import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import useAddCompetitor from '@app/features/competitors/presentation/hooks/useAddCompetitor';
import useRemoveCompetitor from '@app/features/competitors/presentation/hooks/useRemoveCompetitor';
import useCompetitors from '@app/features/competitors/presentation/hooks/useCompetitors';
import useCompetitorsSummary from '@app/features/competitors/presentation/hooks/useCompetitorsSummary';

const CompetitorsContext = createContext<ICompetitorsContextProvider>({
  isEdit: false,
  setIsEdit: (_edit: boolean) => {},
  addCompetitor: false,
  setAddCompetitor: (_add: boolean) => {},
  resetEdit: () => {},
  competitorUrl: '',
  setCompetitorUrl: (_url: string) => {},
  onPressAddCompetitor: () => {},
  onPressRemoveCompetitor: (_competitorId: string) => {},
  competitorList: [],
  name: undefined,
  weekDiffType: undefined,
  weekDiff: undefined,
  score: undefined,
  values: undefined,
  googleRating: undefined,
  logoUrl: undefined,
  loadingCompetitors: 0,
  status: undefined,
  handleRefresh: () => {},
  isRefetching: false,
  isAddingCompetitor: false,
});

const CompetitorsContextProvider = (props: {children: React.ReactNode}) => {
  const {selectedAccount} = useSelectedAccount();
  const {addCompetitorMutation} = useAddCompetitor();
  const {removeCompetitorMutation} = useRemoveCompetitor();

  const [isEdit, setIsEdit] = useState(false);
  const [addCompetitor, setAddCompetitor] = useState(false);
  const [competitorUrl, setCompetitorUrl] = useState('');
  const [isAddingCompetitor, setIsAddingCompetitor] = useState(false);

  const {query: competitorsQuery} = useCompetitors({
    universalId: selectedAccount?.universalId ?? null,
  });

  const {query: ownDataQuery, myBusinessData} = useCompetitorsSummary({
    universalId: selectedAccount?.universalId ?? null,
  });

  const {business, businessMetrics, status} = myBusinessData || {};
  const {numLoadingCompetitors} = business || {};
  const {weekDiffType, weekDiff, values} = businessMetrics || {};

  const {refetch: refectOwnData, fetchStatus: fetchStatusOwnData} =
    ownDataQuery;
  const {refetch: refetchCompetitorsList, fetchStatus: fetchStatusCompetitors} =
    competitorsQuery;

  const isRefetching = useMemo(() => {
    return (
      fetchStatusOwnData === 'fetching' || fetchStatusCompetitors === 'fetching'
    );
  }, [fetchStatusOwnData, fetchStatusCompetitors]);

  const {googleRating, loadingCompetitors, score} = useMemo(() => {
    return {
      score: businessMetrics?.calculatedScore,
      googleRating:
        businessMetrics?.sourceValues?.gmbInput?.filter(
          (item: GoogleValuesType) => item.name === 'rating',
        )[0]?.value || '0',
      loadingCompetitors: numLoadingCompetitors || 0,
    };
  }, [businessMetrics, numLoadingCompetitors]);

  const [competitorList, setCompetitorList] = useState([] as CompetitorType[]);

  useEffect(() => {
    if (competitorsQuery?.data?.length) {
      const newCompetitorList = competitorsQuery?.data?.map(competitor => {
        return {
          name: competitor?.business?.name,
          weekDiffType: competitor?.businessMetrics?.weekDiffType,
          weekDiff: competitor?.businessMetrics?.weekDiff,
          score: competitor?.businessMetrics?.calculatedScore,
          googleRating:
            competitor?.businessMetrics?.sourceValues?.gmbInput?.filter(
              item => item.name === 'rating',
            )[0]?.value || '0',
          competitorId: competitor?.universalId,
          status: competitor.status,
        };
      });
      setCompetitorList(newCompetitorList);
      return;
    }
    setCompetitorList([]);
  }, [competitorsQuery.data]);

  const resetEdit = useCallback(() => {
    setIsEdit(false);
  }, []);

  const onPressAddCompetitor = useCallback(() => {
    setIsAddingCompetitor(true);
    addCompetitorMutation.mutate(
      {
        universalId: selectedAccount?.universalId as string,
        competitorUrl,
      },
      {
        onSuccess: () => {
          setCompetitorUrl('');
          setAddCompetitor(false);
          refectOwnData();
          setIsAddingCompetitor(false);
        },
        onError: e => {
          console.log('*** onPressAddCompetitor onError', e);
          setIsAddingCompetitor(false);
        },
      },
    );
  }, [
    addCompetitorMutation,
    competitorUrl,
    selectedAccount?.universalId,
    refectOwnData,
  ]);

  const onPressRemoveCompetitor = useCallback(
    (competitorId: string) => {
      removeCompetitorMutation.mutate(
        {
          universalId: selectedAccount?.universalId as string,
          competitorId,
        },
        {
          onSuccess: () => {
            refetchCompetitorsList();
            setIsEdit(false);
          },
          onError: e => {
            console.log('*** onPressRemoveCompetitor onError', e);
          },
        },
      );
    },
    [
      removeCompetitorMutation,
      selectedAccount?.universalId,
      refetchCompetitorsList,
    ],
  );

  const handleRefresh = useCallback(() => {
    refectOwnData();
    refetchCompetitorsList();
  }, [refectOwnData, refetchCompetitorsList]);

  const contextValue = {
    isEdit,
    setIsEdit,
    addCompetitor,
    setAddCompetitor,
    resetEdit,
    competitorUrl,
    setCompetitorUrl,
    onPressAddCompetitor,
    onPressRemoveCompetitor,
    competitorList,
    name: selectedAccount?.businessName || '',
    weekDiffType,
    weekDiff,
    score,
    values,
    googleRating,
    logoUrl: selectedAccount?.logoUrl,
    loadingCompetitors,
    status,
    handleRefresh,
    isRefetching,
    isAddingCompetitor,
  };

  return (
    <CompetitorsContext.Provider value={contextValue}>
      {props.children}
    </CompetitorsContext.Provider>
  );
};

export {CompetitorsContextProvider, CompetitorsContext};
