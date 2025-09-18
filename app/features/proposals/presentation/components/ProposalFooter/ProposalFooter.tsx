import {View, TouchableOpacity} from 'react-native';
import React, {useEffect} from 'react';
import tw from 'styles';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/native';
import {useProposalInteraction} from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/ProposalInteractionContext.tsx';

import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore.tsx';
import SkipCardButton from './SkipCardButton';
import {TEST_IDS} from '@app/common/constants/testIds';

import {PROPOSALS_TOUR_STEPS} from '@app/common/constants/demoProposalContants';
import DateTimeUtils from '@app/common/utils/DateTimeUtils';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {StackNavigation} from '@app/common/navigation/types';

import {TourStep, WalkthroughableView} from '@libs/rnCopilot';

import {usePlacementProposalContentContext} from '@app/features/proposals/presentation/hooks/usePlacementProposalContext';

import OrbidiText from '@app/common/components/OrbidiText';

const ProposalFooter = () => {
  const {isDemo, onLayoutCalendar} = usePlacementProposalContentContext();
  const {t} = useTranslation();
  const {proposals, setCurrentProposal} = useProposalsStore();
  const {topProposalIndex} = useProposalInteraction();
  const {navigate} = useNavigation<StackNavigation>();

  const currentProposal = proposals?.[topProposalIndex];

  useEffect(() => {
    if (currentProposal) {
      setCurrentProposal(currentProposal);
    }
  }, [currentProposal]);

  if (!currentProposal) {
    return null;
  }

  const dateString = currentProposal?.release_date
    ? currentProposal?.release_date
    : currentProposal?.delivery_date;

  const formattedDatePublish = DateTimeUtils.formatDateProposal({
    date: dateString || '',
    order: 'DH',
    t,
  });

  const onPressSelectDate = () => {
    navigate(ScreenRouteConstants.SelectDateTimeScreen);
  };

  return (
    <View
      testID={TEST_IDS.PROPOSAL_FOOTER}
      style={[tw`gap-0 bottom-0 z-99 bg-white rounded-b-4`]}>
      <View style={tw`h-20 justify-center items-center flex-row`}>
        <OrbidiText style={tw`text-textSoft`}>
          {t('proposals.actions.postAt')}:
        </OrbidiText>
        {isDemo && (
          <TourStep name={PROPOSALS_TOUR_STEPS.SCHEDULE} order={5}>
            <WalkthroughableView style={tw`bottom-5 left-38`} />
          </TourStep>
        )}
        <View onLayout={onLayoutCalendar}>
          <TouchableOpacity
            style={tw`bg-secondaryGray rounded-2 justify-center h-10 px-8 ml-3`}
            onPress={onPressSelectDate}>
            <OrbidiText
              style={tw`text-titlePrimary font-geistSemiBold text-16px`}>
              {formattedDatePublish}
            </OrbidiText>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default ProposalFooter;
