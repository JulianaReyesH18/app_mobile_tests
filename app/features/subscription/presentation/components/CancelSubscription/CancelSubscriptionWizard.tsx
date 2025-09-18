import OrbidiText from '@app/common/components/OrbidiText';
import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {TouchableOpacity, View} from 'react-native';
import {Button} from 'react-native-paper';
import tw from 'styles';
import PrimaryButton, {ButtonType} from '@app/common/components/PrimaryButton';

interface CancellationFlowProps {
  children?: React.ReactNode;
  onClose?: () => void;
  onSubmit?: () => void;
  disableNext?: {[step: number]: boolean};
  isLoading?: boolean;
}

export const CancelSubscriptionWizard = ({
  onClose,
  children,
  onSubmit,
  disableNext,
  isLoading,
}: CancellationFlowProps) => {
  const childrenArray = React.Children.toArray(children);
  const childrenCount = childrenArray.length;
  const [step, setStep] = useState(1);
  const {t} = useTranslation();

  const isLastStep = step === childrenCount;
  const isFirstStep = step === 1;

  const handleClose = () => {
    onClose?.();
  };

  const nextStep = () => {
    setStep(prev => {
      if (prev < childrenCount) {
        return prev + 1;
      }
      return prev;
    });
  };

  const prevStep = () => {
    setStep(prev => {
      if (prev > 1) {
        return prev - 1;
      }
      return prev;
    });
  };

  const handleContinue = () => {
    if (isLastStep) {
      onSubmit?.();
    } else {
      nextStep();
    }
  };

  const handlePrevious = () => {
    if (isFirstStep) {
      handleClose();
    } else {
      prevStep();
    }
  };

  if (childrenCount === 0) return null;

  const disableSubmitButton = isLoading || disableNext?.[step];

  return (
    <View style={tw`pt-6`}>
      <View style={tw`mb-4`}>{childrenArray[step - 1]}</View>
      <View style={tw`mb-4`}>
        <TouchableOpacity style={tw`mt-3`} onPress={handlePrevious}>
          <Button
            style={tw`rounded-2 border border-graySecondary`}
            mode={'outlined'}>
            <OrbidiText
              text={t('yourServices.cancellationFlow.goBack')}
              style={tw`text-base font-geistMedium`}
            />
          </Button>
        </TouchableOpacity>

        <PrimaryButton
          onPress={handleContinue}
          containerStyle={tw`mt-3 rounded-2 border-0`}
          type={isLastStep ? ButtonType.DANGER : ButtonType.PRIMARY}
          disabled={disableSubmitButton}
          loading={isLoading}
          text={
            isLastStep
              ? t('yourServices.cancellationFlow.sendRequest')
              : t('yourServices.cancellationFlow.continue')
          }
        />
      </View>
    </View>
  );
};
