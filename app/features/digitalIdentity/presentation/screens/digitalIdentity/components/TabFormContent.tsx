import {DigitalIdentityFormInput} from '@app/features/digitalIdentity/domain/entities/digitalIdentityFormInput';
import React from 'react';
import {View} from 'react-native';
import {useDigitalIdentityStore} from '../../../stores/digitalIdentityStore';
import FormInputRenderer from './FormInputRenderer';
import tw from 'styles';
import {useEventTrack} from '@app/common/hooks/useEventTrack';

export default function TabFormContent({
  formInputs,
  digitalIdentityTab,
}: {
  formInputs: DigitalIdentityFormInput[];
  digitalIdentityTab: string;
}) {
  const {digitalIdentity} = useDigitalIdentityStore();
  const {trackEvent} = useEventTrack();

  const handleFormInputPress = (fieldId: string) => {
    trackEvent('digitalIdentity.editClick', {field: fieldId});
  };

  // Mapeo de digitalIdentityTab a la propiedad correspondiente
  const getTabData = () => {
    switch (digitalIdentityTab) {
      case 'businessInfo':
        return digitalIdentity?.businessInfo;
      case 'communication':
        return digitalIdentity?.communication;
      case 'targetAudience':
        return digitalIdentity?.targetAudience;
      default:
        return undefined; // Manejo del caso en el que la pestaña no coincide
    }
  };

  const tabData = getTabData();

  return (
    <View style={tw`mt-5 px-4`}>
      {formInputs.map(input => {
        const value = tabData ? tabData[input.id] : null;
        return (
          <FormInputRenderer
            key={input.id}
            formInput={input}
            value={value!}
            onPress={() => handleFormInputPress(input.id)}
          />
        );
      })}
    </View>
  );
}
