import {FeedbackCharacterLimit} from '@app/common/constants/appConstants';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {StackNavigation} from '@app/common/navigation/types';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {useNavigation} from '@react-navigation/native';
import React, {useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Keyboard, View} from 'react-native';
import tw from 'styles';
import useProposalMutations from '../../hooks/useProposalMutations';
import {useProposalsStore} from '../../stores/proposalStore';
import {useReelProposalStore} from '../../stores/reelProposalStore';
import ConfirmChangesBottomSheet from '../ConfirmChangesBottomSheet';
import FeedbackBoxSender from './FeedbackBoxSender';
import SendReelChangeRequestButton from './SendReelChangeRequestButton';
import {ProposalMode} from '@app/features/proposals/domain/entities/Proposal';
import {useEventTrack} from '@app/common/hooks/useEventTrack';

const ChangeRequestFooter = () => {
  const {trackEvent} = useEventTrack();

  const {t} = useTranslation();
  const confirmChangesSheetRef = useRef<BottomSheetModal>(null);
  const [feedbackText, setFeedbackText] = useState('');
  const {currentProposal, editedProposalImage, setEditedProposalImage} =
    useProposalsStore();
  const {requestChangeProposalMutation} = useProposalMutations();
  const [isSendingRequest, setIsSendingRequest] = useState(false);

  const {showAlert} = userGlobalAlertStore();
  const {navigate} = useNavigation<StackNavigation>();
  const {markers} = useReelProposalStore();

  const sendChangeRequestHandler = (feedbackText: string) => {
    setIsSendingRequest(true);
    trackEvent('requestChanges.sendFeedbackButtonClicked');
    requestChangeProposalMutation.mutate(
      {
        proposalUuid: currentProposal?.uuid || '',
        textualDescription: feedbackText,
        ...(editedProposalImage && {imageBase64: editedProposalImage}),
      },
      {
        onSuccess: () => {
          setIsSendingRequest(false);
          confirmChangesSheetRef.current?.close();
          showAlert({
            message: t(
              'proposals.changeProposal.successRequestNotificationTitle',
            ),
            type: 'warning',
          });
          setEditedProposalImage(null);
          navigate(ScreenRouteConstants.AllProposalsScreen);
        },
        onError: _error => {
          setIsSendingRequest(false);
          showAlert({
            message: t(
              'proposals.changeProposal.errorRequestNotificationTitle',
            ),
            type: 'error',
          });
        },
      },
    );
  };

  const onChangeFeedbackHandler = (text: string) => {
    {
      if (text.length <= FeedbackCharacterLimit) {
        setFeedbackText(text);
      }
    }
  };

  if (
    markers.length > 0 &&
    currentProposal?.mode === ProposalMode.SINGLE_VIDEO_POST
  ) {
    return <SendReelChangeRequestButton />;
  }

  return (
    <View style={tw`w-full bg-white pt-3 pb-4 py-1.5`}>
      <FeedbackBoxSender
        onSendFeedback={() => {
          if (!feedbackText) return;
          Keyboard.dismiss();
          confirmChangesSheetRef.current?.present();
        }}
        feedbackText={feedbackText}
        onChangeFeedbackText={onChangeFeedbackHandler}
      />

      <ConfirmChangesBottomSheet
        bottomSheetRef={confirmChangesSheetRef}
        onConfirm={() => {
          sendChangeRequestHandler(feedbackText);
        }}
        disabled={requestChangeProposalMutation.isPending}
        isLoading={isSendingRequest}
      />
    </View>
  );
};

export default ChangeRequestFooter;
