import AppBar from '@app/common/components/AppBar';
import LoadingIndicator from '@app/common/components/LoadingIndicator';
import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton from '@app/common/components/PrimaryButton';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import TrackingScreenRouteConstants, {
  TrackingStackNavigation,
} from '@app/common/navigation/tracking_stack_navigator/types';
import {StackNavigation} from '@app/common/navigation/types';
import LinkinUtils from '@app/common/utils/LinkinUtils';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import ProjectStatusChip from '@app/features/tracking/presentation/components/ProjectStatusChip';
import ProjectStatusTracker from '@app/features/tracking/presentation/components/ProjectStatusTracker';
import ProjectTitle from '@app/features/tracking/presentation/components/ProjectTitle';
import useTrackingDetail from '@app/features/tracking/presentation/hooks/useTrackingDetail';
import {useNavigation} from '@react-navigation/native';
import React, {useEffect, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {NativeScrollEvent, Pressable, SafeAreaView, View} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import tw from 'styles';
import PersonalAgentChatButton from './home/components/PersonalAgentChatButton';
import {useTrackPageView} from '@app/common/hooks/useTrackPageView';

export default function ProjectDetailScreen() {
  const {project, isError, isLoading} = useTrackingDetail();
  const hasDescription = !!project?.description;
  const {selectedAccountUuid, selectedAccount} = useAccountStore();
  const {trackEvent} = useEventTrack();
  const {t} = useTranslation();
  const {goBack, navigate} = useNavigation<
    StackNavigation & TrackingStackNavigation
  >();
  const linkTextColor = tw.color('primaryBase');

  useEffect(() => {
    if (isError) {
      goBack();
    }
  }, [isError]);

  const handleGoBack = () => {
    goBack();
  };

  const handleGoBackFromBottom = () => {
    trackEvent('tracking.bottomBackButtonClicked');
    goBack();
  };

  const handleOpenTermsAndConditionsKD = () => {
    navigate(TrackingScreenRouteConstants.TermsAndConditionsKitDigitalScreen);
  };

  const handleOnPressPersonalAgentButton = () => {
    trackEvent('tracking.agentButtonClicked', {
      account_name: selectedAccount?.businessName,
      account_uuid: selectedAccount?.uuid,
      is_kd_only_user: isKdOnlyUser,
    });
    LinkinUtils.openAgentWhatsappChat();
  };

  const isAtBottomRef = useRef(false);

  const isCloseToBottom = ({
    layoutMeasurement,
    contentOffset,
    contentSize,
  }: NativeScrollEvent) => {
    const paddingToBottom = 50;

    const contentScrolled = layoutMeasurement.height + contentOffset.y;
    const contentHeight = contentSize.height;
    const isAtBottom = contentHeight - contentScrolled <= paddingToBottom;

    const justEnteredBottomZone = isAtBottom && !isAtBottomRef.current;
    const gotOutOfBottomZone = !isAtBottom && isAtBottomRef.current;
    if (justEnteredBottomZone) {
      isAtBottomRef.current = true;
      return true;
    } else if (gotOutOfBottomZone) {
      isAtBottomRef.current = false;
      return false;
    }

    return false;
  };

  const hasKdProduct = selectedAccount?.hasKdProduct;
  const hasSubscription = selectedAccount?.hasActiveSub;
  const isKdOnlyUser = hasKdProduct && !hasSubscription;

  useTrackPageView('tracking.detailScreenView', {
    tracking_project_type: project?.type,
    tracking_project_status: project?.status,
    is_kd_only_user: isKdOnlyUser,
    account_uuid: selectedAccountUuid,
    account_name: selectedAccount?.businessName,
  });

  if (isLoading) {
    return <LoadingIndicator text={t('tracking.loading.projectDetails')} />;
  }

  return (
    project && (
      <SafeAreaView style={tw`bg-background h-full`}>
        <AppBar
          title={t('tracking.details.title')}
          showOrbidiIsotype={false}
          onGoBack={handleGoBack}
        />
        <ScrollView
          contentContainerStyle={tw`grow`}
          onScroll={({nativeEvent}) => {
            if (isCloseToBottom(nativeEvent)) {
              trackEvent('tracking.bottomScreenScroll');
            }
          }}
          scrollEventThrottle={150}>
          <View style={tw`w-full px-6 mb-8`}>
            <ProjectTitle projectType={project.type} />
            {hasDescription && (
              <View style={tw`mt-4`}>
                <OrbidiText
                  text={project.description}
                  style={tw`text-textSoft text-3.5 leading-5`}
                />
              </View>
            )}
            <View
              style={tw`border-0 border-b border-b-tagNeutralBorder mt-4`}
            />
            <View style={tw`flex flex-row gap-2 mt-6 items-center`}>
              <OrbidiText
                text={`${t('tracking.status')}:`}
                style={tw`text-textSub`}
              />
              <ProjectStatusChip status={project.status} />
            </View>
          </View>
          <ProjectStatusTracker
            stepperList={project.stepper_list}
            currentStepName={project.current_step_name}
          />
          <View>
            <View style={tw`flex flex-row justify-center mb-4 gap-2`}>
              <PrimaryButton
                onPress={handleGoBackFromBottom}
                text={t('common.goBack')}
                containerStyle={tw`rounded-full`}
                buttonStyle={tw`rounded-full px-5 `}
              />
              <PersonalAgentChatButton
                onPress={handleOnPressPersonalAgentButton}
              />
            </View>

            <Pressable
              style={tw`items-center mb-3`}
              onPress={handleOpenTermsAndConditionsKD}>
              <OrbidiText
                text={t('tracking.details.termsAndConditionsLinkLabel')}
                style={{
                  textDecorationLine: 'underline',
                  textDecorationStyle: 'solid',
                  color: linkTextColor,
                }}
              />
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    )
  );
}
