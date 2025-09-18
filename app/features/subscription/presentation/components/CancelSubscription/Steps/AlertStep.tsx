import React from 'react';
import AlertBox from '@app/common/components/AlertBox';
import {useTranslation} from 'react-i18next';
import tw from 'styles';

export const AlertStep = () => {
  const {t} = useTranslation();

  return (
    <AlertBox
      show
      type="error"
      message={t('yourServices.cancellationFlow.steps.alertStep.message')}
      showIcon
      iconPosition="start"
      containerStyle={tw`w-full`}
    />
  );
};
