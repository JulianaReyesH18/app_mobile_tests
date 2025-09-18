import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import tw from 'styles';

import {PROPOSALS_TOUR_STEPS} from '@app/common/constants/demoProposalContants';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import EventUtils from '@app/common/utils/EventUtils';
import {StackNavigation} from '@app/common/navigation/types';
import {
  ProposalEntity,
  ProposalType,
} from '@app/features/proposals/domain/entities/Proposal';

import {TourStep, WalkthroughableView} from '@libs/rnCopilot';

import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {useProposalActions} from '@app/features/proposals/presentation/hooks/ProposalActions/useProposalActions';
import {useTinderCardSwipe} from '@app/features/proposals/presentation/hooks/useTinderCardSwipe';
import {usePlacementProposalContentContext} from '@app/features/proposals/presentation/hooks/usePlacementProposalContext';

import SwipeCheckIcon from '@app/common/components/icons/SwipeCheckIcon';
import RefreshOrangeIcon from '@app/common/components/icons/RefreshOrangeIcon';
import PencilIcon from '@app/common/components/icons/PencilIcon';
import SwipeUpIcon from '@app/common/components/icons/SwipeUpIcon';

interface ProposalActionButtonsProps {
  proposal: ProposalEntity;
  edit?: Boolean;
}

const ProposalActionButtons = ({
  proposal,
  edit = false,
}: ProposalActionButtonsProps) => {
  const {
    isDemo,
    onLayoutApproveIcon,
    onLayoutRejectIcon,
    onLayoutEditIcon,
    onLayoutSwipUpIcon,
  } = usePlacementProposalContentContext();
  const {trackEvent} = useEventTrack();
  const {setCurrentProposal} = useProposalsStore();
  const {navigate} = useNavigation<StackNavigation>();
  const {handleSkipProposal, handleApproveProposal} = useProposalActions();
  const {swipeLeft} = useTinderCardSwipe();

  const shouldHideRejectButton = proposal.type === ProposalType.INFO;

  const handleEditProposal = () => {
    const eventProperties = EventUtils.buildEventProperties(proposal);
    trackEvent('proposals.editProposal', eventProperties);
    setCurrentProposal(proposal);
    navigate(ScreenRouteConstants.ViewProposal);
  };

  const handleApproveProposalPress = () => {
    handleApproveProposal(proposal);
  };

  const handleRejectProposal = () => {
    if (shouldHideRejectButton) return;
    trackEvent('proposals.requestChangesSwipe');
    swipeLeft();
  };

  return (
    <View
      style={tw`absolute bottom-0 justify-around items-end w-full flex-row z-50 pb-4 px-8`}>
      {isDemo && (
        <TourStep name={PROPOSALS_TOUR_STEPS.REQUEST_CHANGES} order={2}>
          <WalkthroughableView style={tw`bottom-20 left-7`} />
        </TourStep>
      )}
      <View onLayout={onLayoutRejectIcon}>
        <TouchableOpacity
          style={tw`border-orangeRefresh border rounded-full h-17 w-17 items-center justify-center ${
            shouldHideRejectButton ? 'opacity-25' : ''
          }`}
          onPress={handleRejectProposal}
          disabled={shouldHideRejectButton}>
          <RefreshOrangeIcon />
        </TouchableOpacity>
      </View>

      <View style={tw`flex-row mx-5`}>
        {isDemo && (
          <TourStep name={PROPOSALS_TOUR_STEPS.EDIT} order={4}>
            <WalkthroughableView style={tw`left-2`} />
          </TourStep>
        )}
        {(edit || isDemo) && (
          <View onLayout={onLayoutEditIcon}>
            <TouchableOpacity
              style={tw`border-completed-text border rounded-full h-12 w-12 items-center justify-center`}
              onPress={handleEditProposal}>
              <PencilIcon />
            </TouchableOpacity>
          </View>
        )}

        {(edit || isDemo) && <View style={tw`w-5`} />}

        {isDemo && (
          <TourStep name={PROPOSALS_TOUR_STEPS.SKIP} order={3}>
            <WalkthroughableView style={tw`left-10`} />
          </TourStep>
        )}
        <View onLayout={onLayoutSwipUpIcon}>
          <TouchableOpacity
            style={tw`border-completed-text border rounded-full h-12 w-12 items-center justify-center`}
            onPress={handleSkipProposal}>
            <SwipeUpIcon />
          </TouchableOpacity>
        </View>
      </View>

      {isDemo && (
        <>
          <View style={tw`absolute`}>
            <TourStep name={PROPOSALS_TOUR_STEPS.APPROVE} order={1}>
              <WalkthroughableView style={tw`bottom-20 left-76`} />
            </TourStep>
          </View>
        </>
      )}
      <View onLayout={onLayoutApproveIcon}>
        <TouchableOpacity
          style={tw`border-stateSuccess border rounded-full h-17 w-17 items-center justify-center`}
          onPress={handleApproveProposalPress}>
          <SwipeCheckIcon width={28} height={28} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ProposalActionButtons;
