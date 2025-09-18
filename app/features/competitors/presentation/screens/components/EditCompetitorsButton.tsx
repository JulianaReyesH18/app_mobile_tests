import React from 'react';
import {View} from 'react-native';
import tw from 'styles';
import {useTranslation} from 'react-i18next';

import OrbidiText from '@app/common/components/OrbidiText';
import {TouchableButton} from '@app/common/components/buttons/TouchableButton';

import {useCompetitorsContext} from '@app/features/competitors/presentation/hooks/useCompetitorsContext';

const EditCompetitorsButton = () => {
  const {t} = useTranslation();
  const {setIsEdit, isEdit, addCompetitor} = useCompetitorsContext();

  if (addCompetitor) {
    return null;
  }

  return (
    <View style={tw`absolute bottom-28 w-full items-center mb-6`}>
      <TouchableButton
        style={tw`bg-black rounded-8 justify-center items-center p-3 w-48`}
        onPress={() => {
          setIsEdit(!isEdit);
        }}>
        <OrbidiText
          text={
            !isEdit
              ? t('competitors.editCompetitorsButton')
              : t('competitors.readyText')
          }
          style={tw`text-white text-16px font-geistSemiBold`}
        />
      </TouchableButton>
    </View>
  );
};

export default EditCompetitorsButton;
