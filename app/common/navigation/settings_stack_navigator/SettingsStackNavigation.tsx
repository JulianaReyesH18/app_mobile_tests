import React from 'react';
import SettingsDetailScreen from '@app/features/settings/presentation/screens/SettingsDetailScreen';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import SettingsScreenRouteConstants, {SettingsStackParamList} from './types';
import SocialMediaConnectScreen from '@app/features/socialMediaConnect/presentation/screens/SocialMediaConnectScreen';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {RootStackParamList} from '@app/common/navigation/types';

const SettingsStack = createNativeStackNavigator<
  SettingsStackParamList & RootStackParamList
>();

const SettingsStackNavigation = () => {
  return (
    <SettingsStack.Navigator>
      <SettingsStack.Screen
        name={SettingsScreenRouteConstants.SettingsDetailScreen}
        component={SettingsDetailScreen}
        options={{
          headerShown: false,
        }}
      />
      <SettingsStack.Screen
        name={ScreenRouteConstants.SocialMediaConnectScreen}
        component={SocialMediaConnectScreen}
        options={{
          headerShown: false,
        }}
      />
    </SettingsStack.Navigator>
  );
};

export default SettingsStackNavigation;
