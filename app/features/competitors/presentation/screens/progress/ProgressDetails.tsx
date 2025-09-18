import {View} from 'react-native';
import React from 'react';
import OrbidiText from '@app/common/components/OrbidiText';
import useCompetitors from '@app/features/competitors/presentation/hooks/useCompetitors';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import useHistoricalScoring from '@app/features/competitors/presentation/hooks/useHistoricalScoring';
import tw from 'styles';
import CompetitorsList from '@app/features/competitors/presentation/screens/progress/components/CompetitorsList';
import CompetitorsHistoricalScoringChart from '@app/features/competitors/presentation/screens/progress/components/CompetitorsHistoricalScoringChat/CompetitorsHistoricalScoringChart';
import {useCompetitorsHistoricalScoring} from '@app/features/competitors/presentation/hooks/useCompetitorsHistoricalScoring';
import LoadingIndicator from '@app/common/components/LoadingIndicator';
import {useHistoricalScoringStore} from '@app/features/competitors/presentation/stores/useHistoricalScoringStore';
import {ScrollView} from 'react-native-gesture-handler';
import {useTranslation} from 'react-i18next';

const ProgressDetails = () => {
  const {t} = useTranslation();
  const {selectedAccount} = useSelectedAccount();
  const customerUniversalId = selectedAccount?.universalId ?? null;

  const {query, hasCompetitors} = useCompetitors({
    universalId: customerUniversalId,
  });
  const {metric} = useHistoricalScoringStore();
  const {
    query: historicalScoringQuery,
    customerHistoricalScoringValues,
    historicalScoringValuesByCompetitor,
  } = useHistoricalScoring({
    universalId: customerUniversalId,
    metric,
  });
  const {
    chartOptions,
    dataEntries,
    dataType,
    isLoading: isLoadingChartData,
    nextUpdateIn,
  } = useCompetitorsHistoricalScoring();

  const isLoading = query.isLoading || historicalScoringQuery.isLoading;
  const showCompetitorsListTitle =
    customerUniversalId && hasCompetitors && query.data;

  if (isLoading || isLoadingChartData || !dataEntries) {
    return <LoadingIndicator text={t('common.loading')} />;
  }

  return (
    <ScrollView style={tw`w-full px-6`}>
      <View style={tw`w-full pb-24`}>
        <CompetitorsHistoricalScoringChart
          dataEntries={dataEntries}
          chartOptions={chartOptions}
          nextUpdateIn={nextUpdateIn}
          dataType={dataType}
        />
        {showCompetitorsListTitle && (
          <OrbidiText
            text="Listado de competidores"
            style={tw`text-3.5 text-textSub font-geistMedium mt-6`}
          />
        )}
        {query.data && customerUniversalId && (
          <CompetitorsList
            competitors={query.data}
            customerUniversalId={customerUniversalId}
            customerHistoricalScoringValues={customerHistoricalScoringValues}
            historicalScoringValuesByCompetitor={
              historicalScoringValuesByCompetitor
            }
            isLoading={isLoading}
          />
        )}
      </View>
    </ScrollView>
  );
};

export default ProgressDetails;
