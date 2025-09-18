import {View, Pressable, Image} from 'react-native';
import React from 'react';
import tw from 'styles';
import {
  screenHeight,
  screenWidth,
  widthWithPadding,
} from '@app/common/constants/deviceConstants';
import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton, {ButtonType} from '@app/common/components/PrimaryButton';
import ProposalCardVariant from '../components/ProposalCard/ProposalCardVariant';
import {useNavigation} from '@react-navigation/native';
import {useTinderCardSwipe} from '../hooks/useTinderCardSwipe';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import ProposalScreenRouteConstants, {
  ProposalStackNavigation,
} from '@app/common/navigation/proposal_stack_navigator/types';
import {StackNavigation} from '@app/common/navigation/types';
import SafePressable from '@app/common/components/SafePressable';
import CloseIcon from '@app/common/components/icons/CloseIcon';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import useProposalMutations from '../hooks/useProposalMutations';
import {useTranslation} from 'react-i18next';
import useProposalFeedbackInfo from '../hooks/useProposalFeedbackInfo';
import {useProposalsStore} from '../stores/proposalStore';

interface ChangeRequestModalScreenProps {
  route: any;
}

export default function ChangeRequestModalScreen({
  route,
}: ChangeRequestModalScreenProps) {
  const {goBack, navigate} = useNavigation<
    ProposalStackNavigation & StackNavigation
  >();
  const {t} = useTranslation();
  const {setConversationToClose} = useProposalsStore();
  const {swipeBack} = useTinderCardSwipe();
  const {showAlert} = userGlobalAlertStore();
  const {requestChangeProposalMutation} = useProposalMutations();
  const proposal = route?.params?.proposal;
  const {done, limit} = useProposalFeedbackInfo({
    proposalId: proposal.uuid,
  });

  const handleCancelPress = () => {
    swipeBack();
    goBack();
  };

  const handleConfirmPress = () => {
    requestChangeProposalMutation.mutate(
      {
        proposalUuid: proposal?.uuid || '',
      },
      {
        onSuccess: () => {
          goBack();
          setConversationToClose(proposal.uuid);
          navigate(ScreenRouteConstants.ViewProposal, {
            screen: ProposalScreenRouteConstants.ConversationScreen,
            params: {
              proposalId: proposal.uuid,
              fromChangeRequest: true,
            },
          } as any);
        },
        onError: _error => {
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

  return (
    <View
      style={tw`h-[${screenHeight}px] w-[${screenWidth}px] relative flex items-center justify-center`}>
      <Pressable
        onPress={handleCancelPress}
        style={tw`absolute top-0 left-0 w-full h-${screenHeight} bg-black opacity-50 z-10`}
      />
      <View
        style={tw`absolute w-[${widthWithPadding}px]  bg-white bg-white rounded-[20px] z-11`}>
        <View style={tw`flex-1 items-end mt-3 mx-5`}>
          <SafePressable
            style={tw`justify-center items-center`}
            onPress={handleCancelPress}>
            <CloseIcon width={24} height={24} fill={tw.color('black')} />
          </SafePressable>
        </View>
        <View style={tw`flex flex-row items-center justify-center`}>
          <View style={tw`w-43 aspect-174/218 relative`}>
            <Image
              source={require('@assets/images/conversation-ai-agent.png')}
              style={tw`h-25 w-21 absolute -left-10 -top-5 z-1 rounded-3xl border border-orangeRefresh`}
            />
            <ProposalCardVariant
              proposal={proposal}
              onPress={() => null}
              imageStyle={tw`rounded-t-[10px] rounded-b-[10px]`}
              overlayHeaderContainerStyle={tw`bottom-2 px-0 left-1.25`}
              compact={true}
            />
          </View>
        </View>
        <View style={tw`flex flex-col items-center justify-center mt-5 px-5`}>
          <OrbidiText
            text={t('proposals.changeProposal.confirmModalScreen.title')}
            style={tw`text-xl font-geistMedium text-titlePrimary leading-8 tracking-tight text-black `}
          />
          <OrbidiText
            text={t('proposals.changeProposal.confirmModalScreen.description', {
              requested: done,
              total: limit,
            })}
            style={tw`text-sm text-textSoft font-normal text-center leading-[22px] tracking-tight mt-3`}
          />
        </View>
        <View style={tw`px-5 mt-8 gap-3 pb-8 `}>
          <PrimaryButton
            onPress={handleConfirmPress}
            type={ButtonType.WARNING}
            loading={requestChangeProposalMutation.isPending}
            containerStyle={tw`shadow-lg border border-warningBtnGradientEnd`}
            child={
              <View style={tw`flex-row items-center justify-center`}>
                <OrbidiText
                  text={t('proposals.changeProposal.requestChanges')}
                  style={tw`text-white font-geistMedium text-base font-geistMedium`}
                />
              </View>
            }
          />
          <PrimaryButton
            onPress={handleCancelPress}
            isSecondary
            child={
              <View style={tw`flex-row items-center justify-center`}>
                <OrbidiText
                  text={t('common.cancel')}
                  style={tw`text-black font-geistMedium text-base font-geistMedium`}
                />
              </View>
            }
          />
        </View>
      </View>
    </View>
  );
}
