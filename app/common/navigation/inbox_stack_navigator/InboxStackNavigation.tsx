import React from 'react';
import InboxDetailScreen from '@app/features/inbox/presentation/screens/InboxDetailScreen';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import InboxScreenRouteConstants, {InboxStackParamList} from './types';
import SocialMediaConnectScreen from '@app/features/socialMediaConnect/presentation/screens/SocialMediaConnectScreen';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {RootStackParamList} from '@app/common/navigation/types.ts';
import CommentDetailScreen from '@app/features/inbox/presentation/screens/CommentDetailScreen';

const InboxStack = createNativeStackNavigator<
  InboxStackParamList & RootStackParamList
>();

const InboxStackNavigation = () => {
  return (
    <InboxStack.Navigator
      initialRouteName={InboxScreenRouteConstants.InboxDetailScreen}>
      <InboxStack.Screen
        name={InboxScreenRouteConstants.InboxDetailScreen}
        component={InboxDetailScreen}
        options={{
          headerShown: false,
        }}
      />
      <InboxStack.Screen
        name={ScreenRouteConstants.SocialMediaConnectScreen}
        component={SocialMediaConnectScreen}
        options={{
          headerShown: false,
        }}
      />
      <InboxStack.Screen
        name={InboxScreenRouteConstants.CommentDetailScreen}
        component={CommentDetailScreen}
        options={{
          headerShown: false,
        }}
      />
    </InboxStack.Navigator>
  );
};

export default InboxStackNavigation;
