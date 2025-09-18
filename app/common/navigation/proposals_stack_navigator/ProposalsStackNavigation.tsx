import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStackParamList} from '@app/common/navigation/types';
import AllProposalsScreen from '@app/features/proposals/presentation/screens/AllProposalsScreen';
import ProposalsScreenRouteConstants, {ProposalsStackParamList} from './types';

const ProposalsStack = createNativeStackNavigator<
  ProposalsStackParamList & RootStackParamList
>();

const ProposalsStackNavigation = () => {
  return (
    <ProposalsStack.Navigator
      initialRouteName={ProposalsScreenRouteConstants.AllProposalsScreen}>
      <ProposalsStack.Screen
        name={ProposalsScreenRouteConstants.AllProposalsScreen}
        component={AllProposalsScreen}
        options={{
          headerShown: false,
        }}
      />
    </ProposalsStack.Navigator>
  );
};

export default ProposalsStackNavigation;
