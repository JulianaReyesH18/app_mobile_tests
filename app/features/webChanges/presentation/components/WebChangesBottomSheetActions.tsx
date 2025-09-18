import React from 'react';
import {View} from 'react-native';
import tw from 'styles';
import PrimaryButton from '@app/common/components/PrimaryButton';
import {useTranslation} from 'react-i18next';

interface WebChangesBottomSheetActionsProps {
  primaryButtonText: string;
  onPrimaryPress: () => void;
  onCancel: () => void;
  primaryButtonStyle?: any;
}

export default function WebChangesBottomSheetActions({
  primaryButtonText,
  onPrimaryPress,
  onCancel,
  primaryButtonStyle,
}: WebChangesBottomSheetActionsProps) {
  const {t} = useTranslation();
  return (
    <View style={tw`px-8 pt-1 pb-9`}>
      <PrimaryButton
        text={primaryButtonText}
        onPress={onPrimaryPress}
        containerStyle={[tw`mb-3`, primaryButtonStyle]}
      />
      <PrimaryButton text={t('common.cancel')} onPress={onCancel} isSecondary />
    </View>
  );
}
