import React from 'react';
import {TouchableOpacity} from 'react-native';
import tw from 'styles';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/native';

import ScreenRouteConstants from '@common/constants/screenRouteConstants';

import OrbidiText from '@app/common/components/OrbidiText';
import {StackNavigation} from '@app/common/navigation/types';

const HistoryButton = () => {
  const {t} = useTranslation();
  const {navigate} = useNavigation<StackNavigation>();
  const handleNavigateToHistorial = () => {
    navigate(ScreenRouteConstants.ActionsListScreen);
  };

  return (
    <TouchableOpacity
      style={tw`absolute bg-btnBlue px-3 py-1 rounded-full`}
      onPress={handleNavigateToHistorial}>
      <OrbidiText
        text={t('proposals.history')}
        style={tw`text-calendar-badge font-geistRegular text-16px`}
      />
    </TouchableOpacity>
  );
};

export default HistoryButton;
