import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStackParamList} from '@app/common/navigation/types';
import HomeScreenRouteConstants, {HomeStackParamList} from './types';
import HomeMainScreen from '@app/features/home/presentation/screens/HomeMainScreen';

const HomeStack = createNativeStackNavigator<
  HomeStackParamList & RootStackParamList
>();

const HomeStackNavigation = () => {
  return (
    <HomeStack.Navigator initialRouteName={HomeScreenRouteConstants.HomeScreen}>
      <HomeStack.Screen
        name={HomeScreenRouteConstants.HomeScreen}
        component={HomeMainScreen}
        options={{
          headerShown: false,
        }}
      />
    </HomeStack.Navigator>
  );
};

export default HomeStackNavigation;
