import React from 'react';
import {View} from 'react-native';
import {Icon} from 'react-native-paper';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import {useTranslation} from 'react-i18next';
import useSubscriptionDetails from '@app/features/subscription/presentation/hooks/useSubscriptionDetails';

export const ConfirmationStep = () => {
  const {t} = useTranslation();
  const {isSimpleFlow} = useSubscriptionDetails();
  const services = t(
    isSimpleFlow
      ? 'yourServices.cancellationFlow.steps.confirmStep.services.essentialPlan'
      : 'yourServices.cancellationFlow.steps.confirmStep.services.existPlan',
    {returnObjects: true},
  );

  return (
    <View style={tw`bg-quaternaryGray flex-row gap-3 rounded-2 py-3 px-2`}>
      <Icon source={'information-outline'} size={20} />
      <View>
        <OrbidiText
          style={tw`text-3.5 font-geistSemiBold leading-4 h-4`}
          text={t('yourServices.cancellationFlow.steps.confirmStep.title')}
        />
        {services.map((service, index) => (
          <View style={tw`flex-row gap-1`} key={index}>
            <OrbidiText style={tw`text-5 ml-2`} text={`\u2022`} />
            <OrbidiText style={tw`text-3.25`} text={`${service}`} />
          </View>
        ))}
      </View>
    </View>
  );
};
