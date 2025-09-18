import React, {useState} from 'react';
import {View, FlatList, DevSettings, TouchableOpacity} from 'react-native';
import OrbidiText from './OrbidiText';
import tw from 'styles';

import PrimaryButton from './PrimaryButton';
import {environmentManager} from '../constants/apiConstants';
import {Environment} from '../utils/EnvironmentManager';

const environments = [
  {
    name: 'Yasuo',
    value: Environment.YASUO,
  },
  {
    name: 'Yone',
    value: Environment.YONE,
  },
];

export const EnvironmentSelector = () => {
  const [isMenuVisible, setIsMenuVisible] = useState<boolean>(false);

  const toggleMenu = () => {
    setIsMenuVisible(prev => !prev);
  };

  const selectEnvironment = (selectedEnvironment: Environment) => {
    environmentManager.setEnvironment(selectedEnvironment);
    toggleMenu();
    DevSettings.reload();
  };

  return (
    <View>
      <PrimaryButton
        isSecondary={false}
        onPress={toggleMenu}
        horizontalPadding={0}
        child={
          <View style={tw`flex-row items-center justify-center`}>
            <OrbidiText
              text="Select Environment"
              style={tw`text-white font-geistMedium`}
            />
          </View>
        }
        containerStyle={tw`mt-4`}
      />
      {isMenuVisible ? (
        <View
          style={[
            tw`rounded-lg p-4 mb-2 bg-white w-1/2 border border-unselectedDot `,
          ]}>
          <FlatList
            data={environments}
            scrollEnabled={false}
            renderItem={({item}) => (
              <TouchableOpacity onPress={() => selectEnvironment(item.value)}>
                <OrbidiText text={item.name} style={tw`text-black`} />
              </TouchableOpacity>
            )}
            keyExtractor={item => item.value.toString()}
            ItemSeparatorComponent={() => (
              <View style={tw`border-b border-unselectedDot my-4`} />
            )}
          />
        </View>
      ) : null}
    </View>
  );
};
