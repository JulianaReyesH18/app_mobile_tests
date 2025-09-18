import React, {useCallback} from 'react';
import {View} from 'react-native';
import tw from 'styles';
import {
  DemoStorageValue,
  TourName,
  TourNameStorageKeyMap,
  TourStepConfig,
} from '../constants/steps';
import {DemoActionButton} from './DemoActionButton';
import OrbidiText from '@app/common/components/OrbidiText';
import {useCopilot} from 'react-native-copilot';
import useAppStorage from '@app/common/hooks/useAppStorage';
import {useUserStore} from '../../users/presentation/stores/userStore';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {useTranslation} from 'react-i18next';
interface CopilotTooltipProps {
  tourConfig: TourStepConfig[];
  tourName: TourName;
}

export const CopilotTooltip = ({tourConfig, tourName}: CopilotTooltipProps) => {
  const {trackEvent} = useEventTrack();
  const {user} = useUserStore();
  const {t} = useTranslation();
  const tourKey = TourNameStorageKeyMap[tourName];
  const [_hasSeenTour, setHasSeenTour] = useAppStorage<DemoStorageValue>(
    tourKey,
    {},
  );
  const {
    currentStep,
    currentStepNumber,
    totalStepsNumber,
    isFirstStep,
    isLastStep,
    stop,
    goToNext,
    goToPrev,
  } = useCopilot();

  const currentStepConfig: TourStepConfig | undefined = tourConfig.find(
    step => step.name === currentStep?.name,
  );

  const saveFinishedTour = () => {
    setHasSeenTour(prev => (user ? {...prev, [user.id]: true} : prev));
  };

  const handleCompleteTour = (reason: 'dismissed' | 'completed') => {
    currentStepConfig?.onDismiss?.();
    trackEvent('inAppDemos.demoExplanationCompleted', {
      user_id: user?.id,
      step: tourName,
      reason,
    });
    saveFinishedTour();
    stop();
  };

  const handleDismiss = () => {
    handleCompleteTour('dismissed');
  };

  const handleNext = useCallback(() => {
    currentStepConfig?.onNext?.();
    if (isLastStep) {
      stop();
    } else {
      goToNext();
    }
  }, [isLastStep, stop, goToNext, currentStepConfig]);

  const handlePrev = useCallback(() => {
    currentStepConfig?.onPrev?.();
    goToPrev();
  }, [goToPrev]);

  const handleEnd = () => {
    handleCompleteTour('completed');
  };

  if (!currentStepConfig) return null;
  const dismissAction = currentStepConfig.actions?.skip;
  const nextAction = currentStepConfig.actions?.next;
  const prevAction = currentStepConfig.actions?.previous;

  const hasInitialStep = tourConfig.find(step => step.isInitialStep);

  return (
    <View>
      {currentStepConfig.isInitialStep ? (
        <OrbidiText
          text={t('inAppDemo.tooltip.default.title')}
          style={tw`text-white text-[10px] font-geistMedium`}
        />
      ) : (
        <OrbidiText
          style={tw`text-[11px] font-geistSemiBold text-white`}
          text={`${
            hasInitialStep ? currentStepNumber - 1 : currentStepNumber
          } / ${hasInitialStep ? totalStepsNumber - 1 : totalStepsNumber}`}
        />
      )}
      <OrbidiText
        style={tw`text-4 font-geistBold mb-2 text-white`}
        text={currentStepConfig.title}
      />
      <OrbidiText
        style={tw`text-[13px] leading-[18px] text-white mb-5`}
        text={currentStepConfig.description}
      />
      <View style={tw`flex-row items-center `}>
        {!isFirstStep && (
          <DemoActionButton
            key={dismissAction?.label}
            label={dismissAction?.label ?? t('inAppDemo.tooltip.default.omit')}
            variant={dismissAction?.variant ?? 'text'}
            onPress={() => handleDismiss()}
          />
        )}
        <View style={tw`flex-row ml-auto`}>
          <DemoActionButton
            key={prevAction?.label}
            label={
              isFirstStep
                ? dismissAction?.label ?? t('inAppDemo.tooltip.default.omit')
                : prevAction?.label ?? t('inAppDemo.tooltip.default.previous')
            }
            variant={prevAction?.variant ?? 'secondary'}
            onPress={() => (isFirstStep ? handleDismiss() : handlePrev())}
          />
          <DemoActionButton
            key={nextAction?.label}
            label={
              nextAction?.label ??
              (isLastStep
                ? t('inAppDemo.tooltip.default.finish')
                : t('inAppDemo.tooltip.default.next'))
            }
            variant={nextAction?.variant ?? 'primary'}
            onPress={() => (isLastStep ? handleEnd() : handleNext())}
          />
        </View>
      </View>
    </View>
  );
};
