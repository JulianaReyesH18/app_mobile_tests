import AppBar from '@app/common/components/AppBar';
import OrbidiErrorBoundary from '@app/common/components/OrbidiErrorBoundary/OrbidiErrorBoundary';
import {widthWithPadding} from '@app/common/constants/deviceConstants';
import useEnableFeatures from '@app/common/hooks/useEnableFeatures';
import {useTrackPageView} from '@app/common/hooks/useTrackPageView';
import {StackNavigation} from '@app/common/navigation/types';
import {CancelSubscriptionBottomSheet} from '@app/features/subscription/presentation/components/CancelSubscription/CancelSubscriptionBottomSheet';
import {CancelSubscriptionButton} from '@app/features/subscription/presentation/components/CancelSubscription/CancelSubscriptionButton';
import {CancelSubscriptionWizard} from '@app/features/subscription/presentation/components/CancelSubscription/CancelSubscriptionWizard';
import {AlertStep} from '@app/features/subscription/presentation/components/CancelSubscription/Steps/AlertStep';
import PricingCard from '@app/features/subscription/presentation/components/PricingCard';
import ServicesList from '@app/features/subscription/presentation/components/ServicesList';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {useNavigation} from '@react-navigation/native';
import React, {useMemo, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {NativeScrollEvent, SafeAreaView, ScrollView, View} from 'react-native';
import tw from 'styles';
import useSubscriptionDetails from '../hooks/useSubscriptionDetails';

import AlertBox from '@app/common/components/AlertBox';
import OrbidiText from '@app/common/components/OrbidiText';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {DataState} from '@app/common/resources/DataState';
import LinkinUtils from '@app/common/utils/LinkinUtils';
import {ConfirmationStep} from '@app/features/subscription/presentation/components/CancelSubscription/Steps/ConfirmationStep';
import PersonalAgentChatButton from '@app/features/tracking/presentation/screens/home/components/PersonalAgentChatButton';
import {useQueryClient} from '@tanstack/react-query';
import {CancelSubscriptionResponse} from '../../domain/data_sources/subscriptionDataSource';
import CancelFormStep from '../components/CancelSubscription/Steps/CancelFormStep';
import RequestFeedbackDialog from '../components/RequestFeedbackDialog';
import useCancelSubscription from '../hooks/useCancelSubscription';

export default function YourServicesScreen() {
  const [showFeedbackDialog, setShowFeedbackDialog] = useState(false);
  const {goBack} = useNavigation<StackNavigation>();
  const {t} = useTranslation();
  const {data, isSimpleFlow, isPendingToCancel} = useSubscriptionDetails();

  const handleCancelSuccess = (data: DataState<CancelSubscriptionResponse>) => {
    if (data.data) {
      queryClient.invalidateQueries({queryKey: ['subscription']});
      handleCloseCancelSubscriptionWizard();
      setShowFeedbackDialog(true);
    }
  };

  const {cancelSubscription, isPending} = useCancelSubscription({
    onSuccess: handleCancelSuccess,
  });

  const {enableCancelSubscriptionFlow} = useEnableFeatures();
  const shouldDisplayPricingCard = data && enableCancelSubscriptionFlow;
  useTrackPageView('services.screenView');
  const {trackEvent} = useEventTrack();
  const bottomSheetRef = useRef<BottomSheetModal>(null);

  const [reason, setReason] = useState<string>();
  const [otherReason, setOtherReason] = useState<string>();
  const queryClient = useQueryClient();

  const clearFormValues = () => {
    setReason(undefined);
    setOtherReason(undefined);
  };

  const handleOpenCancelSubscriptionWizard = () => {
    bottomSheetRef.current?.present();
  };

  const handleCloseCancelSubscriptionWizard = () => {
    clearFormValues();
    bottomSheetRef.current?.close();
  };

  const handleSubmitCancelSubscription = () => {
    cancelSubscription({otherReason, reason});
  };

  const handleOnPressPersonalAgentButton = () => {
    LinkinUtils.openAgentWhatsappChat();
  };

  const isCloseToBottom = ({
    layoutMeasurement,
    contentOffset,
    contentSize,
  }: NativeScrollEvent) => {
    const paddingToBottom = 100;
    return (
      layoutMeasurement.height + contentOffset.y >=
      contentSize.height - paddingToBottom
    );
  };

  const actionComponent = useMemo(() => {
    if (!shouldDisplayPricingCard) {
      return null;
    }

    if (isPendingToCancel) {
      return (
        <AlertBox
          show
          type="warning"
          message={t(
            'yourServices.cancellationFlow.confirmRequestCancellationMessage',
          )}
        />
      );
    }

    return (
      <CancelSubscriptionButton action={handleOpenCancelSubscriptionWizard} />
    );
  }, [shouldDisplayPricingCard, isPendingToCancel]);

  return (
    <OrbidiErrorBoundary
      action={() => {
        goBack();
      }}
      actionLabel={t('common.goBack')}>
      <SafeAreaView style={tw`bg-background h-full`}>
        <AppBar
          showOrbidiIsotype={false}
          onGoBack={goBack}
          title={t('yourServices.title')}
          titleWeight={'600'}
        />
        <ScrollView
          contentContainerStyle={tw`grow pb-10`}
          onScroll={({nativeEvent}) => {
            if (isCloseToBottom(nativeEvent)) {
              trackEvent('tracking.bottomScreenScroll');
            }
          }}
          scrollEventThrottle={150}>
          {shouldDisplayPricingCard && (
            <>
              <View style={tw`w-[${widthWithPadding}px] mx-auto`}>
                <PricingCard
                  planName={data?.plan_name || ''}
                  price={data?.price || 0}
                  frequency={data?.subscription_frequency}
                  status={data?.status}
                />
              </View>
            </>
          )}
          <ServicesList actionComponent={actionComponent} />
        </ScrollView>
        {data && (
          <View style={tw`absolute bottom-0 right-0  p-4 `}>
            <PersonalAgentChatButton
              onPress={handleOnPressPersonalAgentButton}
            />
          </View>
        )}
        {showFeedbackDialog && (
          <RequestFeedbackDialog onClose={() => setShowFeedbackDialog(false)} />
        )}
        {shouldDisplayPricingCard && (
          <CancelSubscriptionBottomSheet
            bottomSheetModalRef={bottomSheetRef}
            onClose={clearFormValues}
            title={t(
              'yourServices.cancellationFlow.requestCancellationButton',
            )}>
            <CancelSubscriptionWizard
              onClose={handleCloseCancelSubscriptionWizard}
              onSubmit={() => handleSubmitCancelSubscription()}
              disableNext={{[isSimpleFlow ? 2 : 1]: !reason}}
              isLoading={isPending}>
              {isSimpleFlow && <AlertStep />}
              <CancelFormStep
                setOtherReason={setOtherReason}
                setReason={setReason}
                reason={reason}
                otherReason={otherReason}
              />
              <ConfirmationStep />
            </CancelSubscriptionWizard>

            <View
              style={tw`items-center border-t-[0.5px] border-graySecondary pt-2`}>
              <OrbidiText
                text={t('yourServices.cancellationFlow.needHelp')}
                style={tw`text-3 text-textSoft`}
              />
            </View>
          </CancelSubscriptionBottomSheet>
        )}
      </SafeAreaView>
    </OrbidiErrorBoundary>
  );
}
