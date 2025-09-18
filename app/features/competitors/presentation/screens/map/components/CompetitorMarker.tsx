import {View} from 'react-native';
import React from 'react';
import {MapMarkerProps, Marker} from 'react-native-maps';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import {Shadow} from 'react-native-shadow-2';

interface MapCompetitorMarkerProps {
  id: string;
  text: string;
  color: string;
  isSelected: boolean;
  location: {
    lat: string;
    long: string;
  };
  handleOnPress: (competitorId: string) => void;
  markerProps?: Partial<MapMarkerProps>;
}

const CompetitorMarker = ({
  text,
  color,
  isSelected,
  location,
  id,
  markerProps,
  handleOnPress,
}: MapCompetitorMarkerProps) => {
  return (
    <Marker
      onPress={() => handleOnPress(id)}
      coordinate={{
        latitude: parseFloat(location.lat),
        longitude: parseFloat(location.long),
      }}
      style={tw`h-14 w-14`}
      {...markerProps}>
      <Shadow
        distance={2}
        startColor={'rgba(0, 0, 0, 0.25)'}
        offset={[4, 6]}
        disabled={!isSelected}
        containerStyle={tw`h-14 pl-1 flex justify-center items-center `}
        style={tw``}>
        <View
          style={[
            {backgroundColor: color},
            tw`h-12 w-12 rounded-full justify-center items-center  ${
              isSelected ? 'border-2 border-white' : ''
            }`,
          ]}>
          <OrbidiText
            text={text[0]}
            style={tw`text-white text-2xl opacity-70`}
          />
        </View>
      </Shadow>
    </Marker>
  );
};

export default CompetitorMarker;
