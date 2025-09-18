import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton from '@app/common/components/PrimaryButton';
import React from 'react';
import {View} from 'react-native';
import {Icon} from 'react-native-paper';
import tw from 'styles';

type Props = {
  title: string;
  icon: string;
  onPress: () => void;
};

const AccessWithThirdPartyButton = ({title, icon, onPress}: Props) => {
  return (
    <PrimaryButton
      child={
        <View style={tw`flex-row items-center justify-center`}>
          <View style={tw`mr-2`}>
            <Icon
              source={icon}
              size={20}
              color={tw.color('text-darkBackground-DEFAULT')}
            />
          </View>
          <OrbidiText
            text={title}
            style={tw`text-15px text-darkBackground-DEFAULT font-geistMedium`}
          />
        </View>
      }
      onPress={onPress}
      isSecondary={true}
    />
  );
};

export default AccessWithThirdPartyButton;
