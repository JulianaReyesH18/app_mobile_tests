import React from 'react';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton from '@app/common/components/PrimaryButton';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/native';
import {StackNavigation} from '@app/common/navigation/types';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import CompetitorsScreenRouteConstants from '@app/common/navigation/competitors_stack_navigator/types';
import {View} from 'react-native';

const EditCompetitorsButton = () => {
  const {t} = useTranslation();
  const {navigate} = useNavigation<StackNavigation>();

  const handlePress = () =>
    navigate(ScreenRouteConstants.CompetitorsScreen, {
      screen: CompetitorsScreenRouteConstants.EditCompetitorsScreen,
    });

  return (
    <View style={tw`shadow-md rounded-full`}>
      <PrimaryButton
        containerStyle={tw`h-12 rounded-full justify-center items-center`}
        buttonStyle={tw`py-0 `}
        onPress={handlePress}
        horizontalPadding={5}
        child={
          <OrbidiText
            text={t('competitors.editCompetitorsButton')}
            style={tw`text-base text-white font-geistMedium`}
          />
        }
      />
    </View>
  );
};

export default EditCompetitorsButton;
