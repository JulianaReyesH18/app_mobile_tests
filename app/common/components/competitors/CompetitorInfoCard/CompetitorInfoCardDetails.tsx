import {View} from 'react-native';
import React from 'react';
import OrbidiText from '@app/common/components/OrbidiText';
import tw from 'styles';
import {Icon} from 'react-native-paper';

interface CompetitorInfoCardDetailsProps {
  name: string;
  distanceLabel: string;
}

const CompetitorInfoCardDetails = ({
  name,
  distanceLabel,
}: CompetitorInfoCardDetailsProps) => {
  return (
    <>
      <OrbidiText
        text={name}
        style={tw`text-black text-base font-geistMedium max-w-full`}
        numberOfLines={1}
      />
      <View style={tw`flex-row mt-1`}>
        <Icon
          source="map-marker-outline"
          size={16}
          color={tw.color('unselectedDot')}
        />
        <OrbidiText
          text={distanceLabel}
          style={tw`text-unselectedDot text-xs ml-0.5 font-geistMedium`}
        />
      </View>
    </>
  );
};

export default CompetitorInfoCardDetails;
