import React from 'react';
import {TouchableOpacity} from 'react-native';
import tw from 'styles';
import {Button} from 'react-native-paper';
import OrbidiText from '@app//common/components/OrbidiText';
import {useTranslation} from 'react-i18next';

export const CancelSubscriptionButton = ({action}: {action?: () => void}) => {
  const {t} = useTranslation();

  return (
    <TouchableOpacity onPress={action}>
      <Button
        style={tw`rounded-2 text-red border border-stateError`}
        mode={'outlined'}>
        <OrbidiText
          text={t('yourServices.cancellationFlow.requestCancellationButton')}
          style={tw`text-base text-stateError`}
        />
      </Button>
    </TouchableOpacity>
  );
};
