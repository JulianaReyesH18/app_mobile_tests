import OrbidiText from '@app/common/components/OrbidiText';
import {SetStateAction} from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';

import SelectInput from '@app/common/components/SelectInput';
import {BottomSheetTextInput} from '@gorhom/bottom-sheet';
import tw from 'styles';

const MORE_INFO_LENGHT = 200;

export enum CancellationReasons {
  TOO_EXPENSIVE = 'Demasiado caro',
  NO_VALUE = 'No veo el valor',
  BUSINESS_CLOSED = 'Negocio cerrado / en pausa',
  FOUND_OTHER_PROVIDER = 'Encontré otro proveedor',
  DISSATISFIED = 'Descontento con el servicio',
  OTHER = 'Otro',
}

export type CancellationFormValues = {
  reason?: string;
  otherReason?: string;
};

interface CancelFormStepProps {
  setReason: React.Dispatch<SetStateAction<string | undefined>>;
  setOtherReason: React.Dispatch<SetStateAction<string | undefined>>;
  reason?: string;
  otherReason?: string;
}

export default function CancelFormStep({
  setOtherReason,
  setReason,
  reason,
  otherReason,
}: CancelFormStepProps) {
  const {t} = useTranslation();

  const cancellationReasons = t('yourServices.cancellationFlow.form.reasons', {
    returnObjects: true,
  });

  const reasons = Object.entries(cancellationReasons).map(([value, label]) => ({
    label,
    value,
  }));

  const selectedReason = reasons.find(
    reasonObject => reasonObject.value === reason,
  );

  return (
    <View style={tw`relative`}>
      <OrbidiText
        style={tw`text-4 font-geistMedium mb-1`}
        text={t('yourServices.cancellationFlow.form.title')}
      />
      <OrbidiText
        style={tw`text-3.5 text-textSoft mb-6`}
        text={t('yourServices.cancellationFlow.form.message')}
      />
      <SelectInput
        options={reasons}
        value={selectedReason?.label}
        label={`${t('yourServices.cancellationFlow.form.reasonLabel')}*`}
        placeholder={t('yourServices.cancellationFlow.form.reasonPlaceholder')}
        onChange={selected => setReason(selected)}
      />
      <View style={tw`flex-row items-center justify-between`}>
        <OrbidiText
          text={t('yourServices.cancellationFlow.form.moreInfoLabel')}
          style={tw`text-3.5 font-geistMedium leading-5 mb-3`}
        />
        <OrbidiText
          text={`${otherReason?.length ?? 0}/${MORE_INFO_LENGHT}`}
          style={tw`text-3.5 text-textInputPlaceholderTextColor leading-5 mb-3`}
        />
      </View>
      <BottomSheetTextInput
        defaultValue={otherReason}
        onChangeText={text => setOtherReason(text)}
        maxLength={MORE_INFO_LENGHT}
        placeholder={t(
          'yourServices.cancellationFlow.form.moreInfoPlaceholder',
        )}
        numberOfLines={4}
        multiline={true}
        autoFocus={false}
        style={tw`bg-white border border-textInputBorder rounded-md mb-8 px-3 py-3 h-20 text-black`}
        textAlignVertical="top"
        placeholderTextColor={tw.color('textInputPlaceholderTextColor')}
      />
    </View>
  );
}
