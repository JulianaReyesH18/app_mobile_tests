import PrimaryButton from '@app/common/components/PrimaryButton';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {TouchableOpacity} from 'react-native';
import tw from 'styles';

export const SelectRecommendedButton: React.FC = () => {
  const {t} = useTranslation();

  return (
    <TouchableOpacity style={tw`px-14px`}>
      <PrimaryButton
        text={t('proposals.updatePublishDate.selectRecommended')}
        onPress={() => console.log('Information')}
      />
    </TouchableOpacity>
  );
};

export default SelectRecommendedButton;
