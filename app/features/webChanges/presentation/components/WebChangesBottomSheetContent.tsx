import React from 'react';
import {Text, View} from 'react-native';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import {Trans, useTranslation} from 'react-i18next';
import useWebChanges from '../../hooks/useWebChanges';

export default function WebChangesBottomSheetContent() {
  const {t} = useTranslation();
  const {hasAccess} = useWebChanges();
  if (!hasAccess) {
    return (
      <View style={tw`px-8 pt-1`}>
        <OrbidiText style={tw`text-sm text-center text-textSub text-left`}>
          <Trans
            i18nKey="webChanges.bottomSheet.needsAdvancedPlan.description"
            components={{bold: <Text style={tw`font-bold`} />}}
          />
        </OrbidiText>
      </View>
    );
  }

  return (
    <View style={tw`px-8 pt-1`}>
      <OrbidiText
        text={t('webChanges.bottomSheet.description')}
        style={tw`text-textSub px-1 text-sm leading-5 mb-6.5 text-justify`}
      />
    </View>
  );
}
