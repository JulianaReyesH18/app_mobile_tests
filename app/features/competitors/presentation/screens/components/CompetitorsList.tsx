import React from 'react';
import {View, ActivityIndicator} from 'react-native';
import tw from 'styles';
import {useTranslation} from 'react-i18next';

import {WeekDiffType} from '@app/features/competitors/domain/entities/competitors';

import {useCompetitorsContext} from '@app/features/competitors/presentation/hooks/useCompetitorsContext';

import BusinessCard from '@app/common/components/competitors/BusinessCard/BusinessCard';
import OrbidiText from '@app/common/components/OrbidiText';
import AddCompetitorsModals from '@app/features/competitors/presentation/screens/components/AddCompetitorModals';
import {TouchableButton} from '@app/common/components/buttons/TouchableButton';
import {InformationButton} from '@app/common/components/buttons/InformationButton';
import PlusIcon from '@app/common/components/icons/PlusIcon';
import WarningIcon from '@app/common/components/icons/WarningIcon';

const CompetitorsList = ({showRating}: {showRating?: boolean}) => {
  const {t} = useTranslation();
  const {
    isEdit,
    setAddCompetitor,
    addCompetitor,
    onPressRemoveCompetitor,
    competitorList,
    loadingCompetitors,
  } = useCompetitorsContext();

  const numCompetitors = competitorList.length + loadingCompetitors;

  const renderLoadingCompetitor = () => {
    if (loadingCompetitors === 0) {
      return null;
    }

    return new Array(loadingCompetitors).fill(1).map((_, index) => {
      return (
        <View
          style={tw`flex flex-row justify-between items-center bg-white px-3 py-4 rounded-lg shadow-md min-h-21 mt-3`}
          key={index}>
          <View style={tw`flex-1`}>
            <OrbidiText
              text={t('competitors.loadingCompetitors')}
              numberOfLines={2}
            />
          </View>
          <View style={tw`flex`}>
            <ActivityIndicator
              size={'large'}
              color={`${tw.color('primaryBase')}`}
            />
          </View>
        </View>
      );
    });
  };

  return (
    <View style={tw`flex flex-1 pb-25`}>
      {addCompetitor && <AddCompetitorsModals />}
      {renderLoadingCompetitor()}
      {competitorList?.map(
        ({
          name,
          weekDiffType,
          weekDiff,
          score,
          googleRating,
          competitorId,
          status,
        }) => {
          return (
            <View style={tw`mt-3`} key={competitorId}>
              <BusinessCard
                name={name}
                score={score}
                weekDiffType={weekDiffType as WeekDiffType}
                weekDiff={weekDiff}
                showRating={showRating}
                rating={googleRating}
                edit={isEdit}
                onDelete={() => onPressRemoveCompetitor(competitorId)}>
                {status === 'failed' && (
                  <View style={tw`flex-row mt-2`}>
                    <InformationButton
                      btnText={t('competitors.competitorNotFound')}
                      borderColor={'orangeBorder'}
                      textColor={'orangeBorder'}
                      backgroundColor={'lightOrange'}
                      disabled>
                      <WarningIcon />
                    </InformationButton>
                    <View style={tw`flex-1`} />
                  </View>
                )}
              </BusinessCard>
            </View>
          );
        },
      )}
      {numCompetitors < 3 && (
        <View
          style={tw`flex-row items-center justify-between bg-white border-graySecondary border p-3 rounded-lg shadow-md mt-3`}>
          <OrbidiText
            text={t('competitors.addCompetitorsButton')}
            style={tw`text-15px`}
          />
          <TouchableButton
            style={tw`bg-black rounded-full p-2 w-10`}
            onPress={() => setAddCompetitor(true)}>
            <PlusIcon fill={tw.color('white')} />
          </TouchableButton>
        </View>
      )}
      {numCompetitors === 0 && (
        <OrbidiText
          text={t('competitors.addCompetitorsDescription')}
          style={tw`text-16px mt-5 text-textSoft text-center`}
        />
      )}
    </View>
  );
};

export default CompetitorsList;
