import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStackParamList} from '@app/common/navigation/types';
import ScheduleScreen from '@app/features/proposals/presentation/screens/ScheduleScreen';
import ScheduleScreenRouteConstants, {ScheduleStackParamList} from './types';

const ScheduleStack = createNativeStackNavigator<
  ScheduleStackParamList & RootStackParamList
>();

const ScheduleStackNavigation = () => {
  return (
    <ScheduleStack.Navigator
      initialRouteName={ScheduleScreenRouteConstants.ScheduleScreen}>
      <ScheduleStack.Screen
        name={ScheduleScreenRouteConstants.ScheduleScreen}
        component={ScheduleScreen}
        options={{
          headerShown: false,
        }}
      />
    </ScheduleStack.Navigator>
  );
};

export default ScheduleStackNavigation;
