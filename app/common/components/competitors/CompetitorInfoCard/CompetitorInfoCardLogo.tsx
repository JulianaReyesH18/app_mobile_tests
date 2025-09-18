import {View} from 'react-native';
import React from 'react';
import OrbidiText from '@app/common/components/OrbidiText';
import tw from 'styles';

interface CompetitorInfoCardLogoProps {
  name: string;
  competitorColor: string;
}

const CompetitorInfoCardLogo = ({
  name,
  competitorColor,
}: CompetitorInfoCardLogoProps) => {
  return (
    <View
      style={[
        {backgroundColor: competitorColor},
        tw`h-12 w-12 rounded-full justify-center items-center`,
      ]}>
      <OrbidiText text={name[0]} style={tw`text-white text-3xl opacity-70`} />
    </View>
  );
};

export default CompetitorInfoCardLogo;
