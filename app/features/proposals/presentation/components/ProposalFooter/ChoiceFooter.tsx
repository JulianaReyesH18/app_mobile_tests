import ScreenRouteConstants from '@app/common/constants/screenRouteConstants.ts';
import {useEventTrack} from '@app/common/hooks/useEventTrack.ts';
import ProposalScreenRouteConstants from '@app/common/navigation/proposal_stack_navigator/types.ts';
import {StackNavigation} from '@app/common/navigation/types.ts';
import EventUtils from '@app/common/utils/EventUtils.ts';
import {useProposalInteraction} from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/ProposalInteractionContext.tsx';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {useNavigation} from '@react-navigation/native';
import {useRef} from 'react';
import {View} from 'react-native';
import {useProposalsStore} from '../../stores/proposalStore.tsx';
import ChoiceFooterButtons from './ChoiceFooterButtons.tsx';
import ExpirationBottomSheet from './Expiration/ExpirationBottomSheet.tsx';
import ExpirationCounter from './Expiration/ExpirationCounter.tsx';
import tw from 'styles';

const ChoiceFooter = () => {
  const {navigate} = useNavigation<StackNavigation>();
  const {proposals} = useProposalsStore();
  const {topProposalIndex} = useProposalInteraction();
  const {trackEvent} = useEventTrack();
  const expirationSheetRef = useRef<BottomSheetModal>(null);

  const currentProposal = proposals?.[topProposalIndex];

  if (!currentProposal) {
    return null;
  }

  const handleExpirationCounterPress = () => {
    trackEvent('proposals.proposalExpirationDateClicked');
    expirationSheetRef.current?.present();
  };

  const handleCloseBottomSheet = () => {
    expirationSheetRef.current?.close();
  };

  const handlePublicationTimePress = () => {
    const eventProperties = EventUtils.buildEventProperties(currentProposal);

    trackEvent('proposals.publicationTimeButtonClicked', eventProperties);
    navigate(ScreenRouteConstants.SelectDateTimeScreen);
  };

  const handleFeedbackButtonPress = () => {
    navigate(ScreenRouteConstants.ViewProposal, {
      screen: ProposalScreenRouteConstants.ConversationScreen,
      params: {
        proposalId: currentProposal.uuid,
      },
    });
  };

  return (
    <View>
      <ExpirationCounter
        expirationDate={new Date(currentProposal.release_date)}
        onClose={handleCloseBottomSheet}
        onPress={handleExpirationCounterPress}
      />
      <View style={tw`top-3`}>
        <ChoiceFooterButtons
          onFeedbackHistoryPress={handleFeedbackButtonPress}
          onPublishDatePress={handlePublicationTimePress}
          proposal={currentProposal}
        />
      </View>
      <ExpirationBottomSheet bottomSheetRef={expirationSheetRef} />
    </View>
  );
};

export default ChoiceFooter;
