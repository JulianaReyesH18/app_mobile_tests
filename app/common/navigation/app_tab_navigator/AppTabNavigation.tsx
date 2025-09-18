import React from 'react';
import {
  BottomTabBarProps,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import HomeStackNavigation from '../home_stack_navigator/HomeStackNavigator';
import InboxStackNavigation from '../inbox_stack_navigator/InboxStackNavigation';
import ProposalsStackNavigation from '../proposals_stack_navigator/ProposalsStackNavigation';
import ScheduleStackNavigation from '../schedule_stack_navigator/ScheduleStackNavigation';
import DigitalAssetsStackNavigation from '../digital_assets_stack_navigator/DigitalAssetsStackNavigator';
import {AppTabParamList, AppTabRouteConstants} from './types';
import TabBar from './components/TabBar';
import tw from 'styles';
import useEnableFeatures from '../../hooks/useEnableFeatures';

const AppBottomTab = createBottomTabNavigator<AppTabParamList>();

const CustomTabBar = (props: BottomTabBarProps) => (
  <TabBar
    activeTintColor={tw.color('white')!}
    inactiveTintColor={tw.color('black')!}
    disabledTintColor={tw.color('grayLight')!}
    {...props}
  />
);

const AppTabNavigation: React.FC = () => {
  const {enableDigitalAssets} = useEnableFeatures();

  return (
    <AppBottomTab.Navigator
      tabBar={CustomTabBar}
      screenOptions={{
        headerShown: false,
      }}>
      <AppBottomTab.Screen
        name={AppTabRouteConstants.Home}
        component={HomeStackNavigation}
      />

      {enableDigitalAssets ? (
        <AppBottomTab.Screen
          name={AppTabRouteConstants.DigitalAssets}
          component={DigitalAssetsStackNavigation}
        />
      ) : (
        <AppBottomTab.Screen
          name={AppTabRouteConstants.Inbox}
          component={InboxStackNavigation}
        />
      )}
      <AppBottomTab.Screen
        name={AppTabRouteConstants.Proposals}
        component={ProposalsStackNavigation}
      />
      <AppBottomTab.Screen
        name={AppTabRouteConstants.Schedule}
        component={ScheduleStackNavigation}
      />
    </AppBottomTab.Navigator>
  );
};

export default AppTabNavigation;
