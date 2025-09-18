import {Platform, StyleSheet, View} from 'react-native';
import React from 'react';
import MapView from 'react-native-maps';
import tw from 'styles';
import CompetitorMarker from './components/CompetitorMarker';
import CompetitorInfoCard from '@app/common/components/competitors/CompetitorInfoCard/CompetitorInfoCard';
import useCompetitors from '../../hooks/useCompetitors';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import useHistoricalScoring from '../../hooks/useHistoricalScoring';
import GeoUtils from '@app/common/utils/GeoUtils';
import LoadingIndicator from '@app/common/components/LoadingIndicator';
import {useTranslation} from 'react-i18next';

export type ScoreHistory = {
  value: number;
};

const markerProps = {
  tracksViewChanges: Platform.OS === 'android' ? false : true,
};

const CompetitorsMap = () => {
  const {t} = useTranslation();
  const {selectedAccount} = useSelectedAccount();

  const customerUniversalId = selectedAccount?.universalId ?? null;
  const {query: competitorsQuery, getContainingRegion} = useCompetitors({
    universalId: customerUniversalId ?? null,
  });
  const {customerHistoricalScoringValues, historicalScoringValuesByCompetitor} =
    useHistoricalScoring({
      universalId: customerUniversalId ?? null,
      metric: 'scoring',
    });

  const [selectedCompetitorId, setSelectedCompetitorId] =
    React.useState(customerUniversalId);

  if (competitorsQuery.isLoading || !competitorsQuery.data) {
    return <LoadingIndicator text={t('common.loading')} />;
  }

  const selectedBusiness = competitorsQuery?.data?.find(
    competitor => competitor.universalId === selectedCompetitorId,
  );

  const customerBusiness = competitorsQuery?.data?.find(
    competitor => competitor.universalId === customerUniversalId,
  );

  const {latitudeDelta, longitudeDelta} = getContainingRegion(
    competitorsQuery.data || [],
  );

  const getInfoCardScoreHistory = () => {
    if (selectedCompetitorId === customerUniversalId) {
      return customerHistoricalScoringValues;
    }

    return selectedCompetitorId
      ? historicalScoringValuesByCompetitor[selectedCompetitorId]
      : [];
  };

  const getDistanceBetweenCompetitors = () => {
    if (selectedBusiness && customerBusiness) {
      const distance = GeoUtils.getCoordinatesDistanceInKilometers([
        {
          lat: parseFloat(selectedBusiness.geo.lat),
          lon: parseFloat(selectedBusiness.geo.long),
        },
        {
          lat: parseFloat(customerBusiness.geo.lat),
          lon: parseFloat(customerBusiness.geo.long),
        },
      ]);

      return distance;
    } else {
      return 0;
    }
  };

  return (
    <View style={tw`flex-1`}>
      <MapView
        mapType="terrain"
        provider="google"
        initialRegion={{
          latitude: parseFloat(customerBusiness?.geo.lat ?? '0') || 0,
          longitude: parseFloat(customerBusiness?.geo.long ?? '0') || 0,
          latitudeDelta: latitudeDelta,
          longitudeDelta: longitudeDelta,
        }}
        moveOnMarkerPress={false}
        style={[tw`flex-1`, styles.map]}>
        {competitorsQuery.data?.map((competitor, _index) => {
          const isSelected = competitor.universalId === selectedCompetitorId;
          return (
            <CompetitorMarker
              id={competitor.universalId}
              text={competitor.name}
              color={competitor.hexColor}
              isSelected={isSelected}
              location={competitor.geo}
              key={competitor.universalId}
              handleOnPress={(competitorId: string) =>
                setSelectedCompetitorId(competitorId)
              }
              markerProps={markerProps}
            />
          );
        })}
      </MapView>
      <View style={tw`absolute bottom-24 w-full px-6 `}>
        {selectedBusiness && (
          <CompetitorInfoCard
            name={selectedBusiness.name}
            competitorColor={selectedBusiness.hexColor}
            distance={getDistanceBetweenCompetitors()}
            distanceUnits={'Km'}
            score={selectedBusiness.scoring}
            percentageChange={selectedBusiness.percentageDifference}
            scoreHistory={getInfoCardScoreHistory()}
            weekDiffType={selectedBusiness.weekDiffType}
            isSameBusiness={
              selectedBusiness.universalId === customerUniversalId
            }
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    height: 400,
    width: 400,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});

export default CompetitorsMap;
