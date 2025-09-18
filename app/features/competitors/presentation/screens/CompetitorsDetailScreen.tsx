import React, {useEffect, useMemo, useState} from 'react';
import {SafeAreaView, ScrollView, View, RefreshControl} from 'react-native';
import tw from 'styles';
import {useTranslation} from 'react-i18next';

import {ORBIDI_ISOTYTPE_URL} from '@app/common/constants/appConstants';
import {WeekDiffType} from '@app/features/competitors/domain/entities/competitors';
import {MarketingRankingType} from '@app/features/competitors/domain/entities/competitors';

import {useCompetitorsContext} from '@app/features/competitors/presentation/hooks/useCompetitorsContext';

import AppBar from '@app/common/components/AppBar';
import BusinessCard from '@app/common/components/competitors/BusinessCard/BusinessCard';
import MarketingCompetitorSection from '@app/features/competitors/presentation/screens/components/MarketingCompetitorSection';
import CompetitorsList from '@app/features/competitors/presentation/screens/components/CompetitorsList';
import OrbidiText from '@app/common/components/OrbidiText';
import CompetitorFilters from '@app/features/competitors/presentation/screens/components/CompetitorFilters';
import EditCompetitorsButton from '@app/features/competitors/presentation/screens/components/EditCompetitorsButton';
import DataFaileWarning from '@app/features/competitors/presentation/screens/components/DataFailedWarning';
import ClockDottedIcon from '@app/common/components/icons/ClockDottedIcon';
import {InformationButton} from '@common/components/buttons/InformationButton';

import {CompetitorsContextProvider} from '@app/features/competitors/presentation/context/competitorsContext';
import {useOnLayoutHook} from '@app/common/hooks/useOnLayoutHook';

export enum CompetitorsTabs {
  RATING,
  SCORING,
}

const CompetitorsDetailWrapperScreen = () => {
  const {t} = useTranslation();
  const {
    name,
    weekDiffType,
    weekDiff,
    score,
    values,
    googleRating,
    logoUrl,
    status,
    competitorList,
    handleRefresh,
    isRefetching,
    loadingCompetitors,
  } = useCompetitorsContext();

  const [selectedTab, setSelectedTab] = useState(CompetitorsTabs.RATING);
  const [checkedSpace, setCheckSpace] = useState(false);
  const [warningInMultipleLines, setWarningInMultipleLines] = useState(false);

  const {checkLocation: checkTitleSpace, width: titleWidth} = useOnLayoutHook();
  const {checkLocation: checkHeadingSpace, width: headingWidth} =
    useOnLayoutHook();
  const {checkLocation: checkWarningSpace, width: warningWidth} =
    useOnLayoutHook();

  useEffect(() => {
    if (checkedSpace || !titleWidth || !headingWidth || !warningWidth) {
      return;
    }
    setWarningInMultipleLines(titleWidth - headingWidth - warningWidth < 0);
    setCheckSpace(true);
  }, [checkedSpace, titleWidth, headingWidth, warningWidth]);

  const hasCompetitors = useMemo(() => {
    return competitorList.length > 0;
  }, [competitorList]);

  const isScoringTab = useMemo(() => {
    return selectedTab === CompetitorsTabs.SCORING;
  }, [selectedTab]);

  if (status === 'failed') {
    return <DataFaileWarning />;
  }

  if (!name) {
    return null;
  }

  return (
    <SafeAreaView style={tw`flex`}>
      <AppBar showGoBack title={t('competitors.title')} titleWeight={'600'} />
      <View style={tw`flex h-full`}>
        <ScrollView
          style={tw`flex flex-1`}
          refreshControl={
            <RefreshControl
              refreshing={isRefetching}
              onRefresh={handleRefresh}
            />
          }>
          <View style={tw`flex h-full p-5`}>
            <CompetitorFilters
              selectedTab={selectedTab}
              setSelectedTab={setSelectedTab}
            />
            <View style={tw`flex-row items-center justify-between mb-3`}>
              <OrbidiText
                text={t('competitors.myData')}
                style={tw`text-16px text-textSub`}
              />
              {status === 'processing' && !score && (
                <InformationButton
                  btnText={t('competitors.analizingYourData')}
                  borderColor={'softBlue'}
                  textColor={'primaryBase'}
                  backgroundColor={'lightBlue'}
                  disabled>
                  <ClockDottedIcon />
                </InformationButton>
              )}
            </View>
            {name && (
              <BusinessCard
                name={name}
                weekDiffType={weekDiffType as WeekDiffType}
                weekDiff={weekDiff}
                score={score as string}
                businessLogo={logoUrl || ORBIDI_ISOTYTPE_URL}
                showRating={isScoringTab}
                rating={googleRating}
              />
            )}
            {!isScoringTab && (
              <MarketingCompetitorSection
                values={values as MarketingRankingType[]}
              />
            )}
            <View
              style={tw`flex-row items-center justify-between mb-3 mt-8`}
              onLayout={checkTitleSpace}>
              <OrbidiText
                text={t('competitors.myCompetitors')}
                style={tw`text-16px text-textSub mr-3`}
                onLayout={checkHeadingSpace}
              />
              <View onLayout={checkWarningSpace}>
                {loadingCompetitors > 0 && (
                  <InformationButton
                    btnText={t('competitors.analysingCompetitors')}
                    borderColor={'softBlue'}
                    textColor={'primaryBase'}
                    backgroundColor={'lightBlue'}
                    fixWidth={!warningInMultipleLines ? undefined : 'w-28'}
                    disabled>
                    <ClockDottedIcon />
                  </InformationButton>
                )}
              </View>
            </View>
            <CompetitorsList showRating={isScoringTab} />
          </View>
          <View style={tw`h-28`} />
        </ScrollView>
        {hasCompetitors && <EditCompetitorsButton />}
      </View>
    </SafeAreaView>
  );
};

export default function CompetitorsDetailScreen() {
  return (
    <CompetitorsContextProvider>
      <CompetitorsDetailWrapperScreen />
    </CompetitorsContextProvider>
  );
}
