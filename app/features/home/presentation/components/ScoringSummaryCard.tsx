import {useCallback, useMemo} from 'react';
import {Pressable, View} from 'react-native';
import tw from 'styles';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';

import {StackNavigation} from '@app/common/navigation/types';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import LinkinUtils from '@app/common/utils/LinkinUtils';

import OrbidiText from '@common/components/OrbidiText';
import BusinessCard from '@common/components/competitors/BusinessCard/BusinessCard';
import CompetitorInfoCardSkeleton from '@common/components/competitors/CompetitorInfoCard/CompetitorInfoCardSkeleton';
import {InformationButton} from '@common/components/buttons/InformationButton';
import {TouchableButton} from '@app/common/components/buttons/TouchableButton';
import ClockDottedIcon from '@app/common/components/icons/ClockDottedIcon';
import WarningIcon from '@app/common/components/icons/WarningIcon';

import useCompetitorsSummary from '@app/features/competitors/presentation/hooks/useCompetitorsSummary';
import useCompetitors from '@app/features/competitors/presentation/hooks/useCompetitors';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';

interface ScoringSummaryCardProps {
  universalId: string;
}

export default function ScoringSummaryCard({
  universalId,
}: ScoringSummaryCardProps) {
  const {selectedAccount} = useSelectedAccount();
  const {t} = useTranslation();
  const {navigate} = useNavigation<StackNavigation>();
  const {query, myBusinessData} = useCompetitorsSummary({
    universalId,
  });
  const {query: competitorsQuery} = useCompetitors({
    universalId: universalId ?? null,
  });

  const {business, businessMetrics, status} = myBusinessData || {};

  const competitorsHasFailed = useMemo(() => {
    return competitorsQuery?.data?.some(
      competitor => competitor.status === 'failed',
    );
  }, [competitorsQuery.data]);

  const handleNavigateToCompetitors = () => {
    navigate(ScreenRouteConstants.CompetitorsScreen);
  };

  const renderAnalysisBtn = useCallback(() => {
    if (status === 'failed' || competitorsHasFailed) {
      return null;
    }

    const renderButton = (btnText: string) => {
      return (
        <View style={tw`flex-row mt-2`}>
          <InformationButton
            btnText={btnText}
            borderColor={'softBlue'}
            textColor={'primaryBase'}
            backgroundColor={'lightBlue'}
            disabled>
            <ClockDottedIcon />
          </InformationButton>
          <View style={tw`flex-1`} />
        </View>
      );
    };

    if (status === 'processing' && !businessMetrics?.calculatedScore) {
      return renderButton(t('competitors.analizingYourData'));
    }

    if (
      status === 'completed' &&
      business?.numLoadingCompetitors &&
      business?.numLoadingCompetitors > 0
    ) {
      return renderButton(t('competitors.analysingYourCompetitors'));
    }

    return null;
  }, [
    competitorsHasFailed,
    business?.numLoadingCompetitors,
    businessMetrics?.calculatedScore,
    status,
    t,
  ]);

  const renderErrorButton = useCallback(() => {
    const renderButton = (btnText: string, contact = false) => {
      return (
        <View style={tw`flex-row mt-2`}>
          <InformationButton
            btnText={btnText}
            borderColor={'orangeBorder'}
            textColor={'orangeBorder'}
            backgroundColor={'lightOrange'}
            disabled>
            <WarningIcon />
          </InformationButton>
          <View style={tw`flex-1`} />
          {contact && (
            <InformationButton
              btnText={t('competitors.contact')}
              onPress={() => {
                LinkinUtils.openAgentWhatsappChat();
              }}
              backgroundColor={'black'}
              textColor={'white'}
            />
          )}
        </View>
      );
    };

    if (status === 'failed') {
      return renderButton(t('competitors.dataNotFound'), true);
    }

    if (competitorsHasFailed) {
      return renderButton(t('competitors.errorCompetitors'));
    }

    return null;
  }, [competitorsHasFailed, status, t]);

  if (!business || !businessMetrics || query.isLoading) {
    return (
      <Pressable onPress={handleNavigateToCompetitors} style={tw`mt-5`}>
        <CompetitorInfoCardSkeleton />
      </Pressable>
    );
  }

  const {numLoadingCompetitors, competitors} = business;
  const {weekDiffType, weekDiff, calculatedScore} = businessMetrics;

  if (
    status === 'completed' &&
    numLoadingCompetitors === 0 &&
    competitors.length === 0
  ) {
    return (
      <TouchableButton
        style={tw`justify-around p-2 py-4 bg-white rounded-2xl shadow-md mt-3`}
        onPress={handleNavigateToCompetitors}>
        <OrbidiText
          text={t('competitors.title')}
          style={tw`text-15px font-geistSemiBold ml-1 mb-2`}
        />
        <View style={tw`flex-row`}>
          <InformationButton
            btnText={t('competitors.configureCompetitors')}
            onPress={handleNavigateToCompetitors}
            borderColor={'orangeBorder'}
            textColor={'orangeBorder'}
            backgroundColor={'lightOrange'}
          />
          <View style={tw`flex-1`} />
          <InformationButton
            btnText={t('competitors.configure')}
            onPress={handleNavigateToCompetitors}
            backgroundColor={'black'}
            textColor={'white'}
          />
        </View>
      </TouchableButton>
    );
  }

  return (
    <Pressable onPress={handleNavigateToCompetitors} style={tw`mt-3`}>
      <BusinessCard
        name={selectedAccount?.businessName || ''}
        weekDiffType={weekDiffType}
        weekDiff={weekDiff}
        score={calculatedScore}
        hideScore={status === 'failed'}>
        {renderAnalysisBtn()}
        {renderErrorButton()}
      </BusinessCard>
    </Pressable>
  );
}
