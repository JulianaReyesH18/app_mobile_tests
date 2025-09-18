import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStackParamList} from '@app/common/navigation/types';

import DigitalAssetsScreen from '@app/features/digitalAssets/presentation/screens/DigitalAssetsScreen';
import DigitalAssetsScreenRouteConstants, {
  DigitalAssetsStackParamList,
} from './types';
import DigitalAssetDetailScreen from '@app/features/digitalAssets/presentation/screens/DigitalAssetDetailScreen';

const DigitalAssetsStack = createNativeStackNavigator<
  DigitalAssetsStackParamList & RootStackParamList
>();

const DigitalAssetsStackNavigation = () => {
  return (
    <DigitalAssetsStack.Navigator
      initialRouteName={DigitalAssetsScreenRouteConstants.DigitalAssetsScreen}>
      <DigitalAssetsStack.Screen
        name={DigitalAssetsScreenRouteConstants.DigitalAssetsScreen}
        component={DigitalAssetsScreen}
        options={{
          headerShown: false,
        }}
      />
      <DigitalAssetsStack.Screen
        name={DigitalAssetsScreenRouteConstants.DigitalAssetDetailScreen}
        component={DigitalAssetDetailScreen}
        options={{
          headerShown: false,
        }}
      />
    </DigitalAssetsStack.Navigator>
  );
};

export default DigitalAssetsStackNavigation;
