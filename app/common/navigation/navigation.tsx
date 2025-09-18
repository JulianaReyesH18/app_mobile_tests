import React, {useCallback} from 'react';
import {View} from 'react-native';
import tw from 'styles';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import AuthScreenManager from '@app/common/AuthScreenManager';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import CompetitorsStackNavigation from '@app/common/navigation/competitors_stack_navigator/CompetitorsStackNavigation';
import InboxStackNavigation from '@app/common/navigation/inbox_stack_navigator/InboxStackNavigation';
import SettingsStackNavigation from '@app/common/navigation/settings_stack_navigator/SettingsStackNavigation';
import TrackingStackNavigation from '@app/common/navigation/tracking_stack_navigator/TrackingStackNavigation';
import UpdateLogoScreen from '@app/features/accounts/presentation/screens/UpdateLogoScreen';
import ActionsDetailScreen from '@app/features/actions/presentation/screens/action_detail/ActionsDetailScreen';
import ActionsListScreen from '@app/features/actions/presentation/screens/actions_list/ActionsListScreen';
import ChangePasswordScreen from '@app/features/auth/presentation/screens/change_password/ChangePasswordScreen';
import CreatePasswordScreen from '@app/features/auth/presentation/screens/create_password/CreatePasswordScreen';
import ForgotPasswordScreen from '@app/features/auth/presentation/screens/forgotPassword/ForgotPasswordScreen';
import LoginScreen from '@app/features/auth/presentation/screens/login/LoginScreen';
import VerifyAccountScreen from '@app/features/auth/presentation/screens/verify_account/VerifiyAccountScreen';
import VerifyAccountCodeScreen from '@app/features/auth/presentation/screens/verify_account/VerifyAccountCodeScreen';
import VerifyCodeScreen from '@app/features/auth/presentation/screens/verify_code/VerifyCodeScreen';
import BriefScreen from '@app/features/brief/presentation/screens/BriefScreen';
import DigitalIdentityScreen from '@app/features/digitalIdentity/presentation/screens/digitalIdentity/DigitalIdentityScreen';
import EditCaptionProposalScreen from '@app/features/proposals/presentation/screens/EditCaptionProposalScreen';
import EditProposalScreen from '@app/features/proposals/presentation/screens/EditProposalScreen';
import PhotoEditScreen from '@app/features/proposals/presentation/screens/PhotoEditScreen';
import SelectDateTimeScreen from '@app/features/proposals/presentation/screens/select_date_time/SelectDateTimeScreen';
import YourServicesScreen from '@app/features/subscription/presentation/screens/YourServicesScreen';
import WebViewScreen from '@app/features/webview/presentation/screens/WebViewScreen';
import {BottomSheetModalProvider} from '@gorhom/bottom-sheet';
import AlertBox from '../components/AlertBox';
import useAnalytics from '../hooks/useAnalytics';
import {userGlobalAlertStore} from '../stores/globalAlertStore';
import ProposalStackNavigation from './proposal_stack_navigator/ProposalStackNavigation';
import {RootStackParamList} from './types';
import {Toasts} from '@backpackapp-io/react-native-toast';
import useLinking from '@app/common/hooks/useLinking';
import {useHomeStore} from '@app/features/home/stores/homeStore';
import ScheduleScreen from '@app/features/proposals/presentation/screens/ScheduleScreen';
import ScheduleProposalPreviewScreen from '@app/features/proposals/presentation/screens/ScheduleProposalPreviewScreen';
import NotificationCenterScreen from '@app/features/notificationsCenter/presentation/screens/NotificationCenterScreen';
import WebChangesScreen from '@app/features/webChanges/presentation/WebChangesScreen';
import GalleryStackNavigation from './gallery_stack_navigator/GalleryStackNavigator';
import BriefOnboardingScreen from '@app/features/home/presentation/screens/BriefOnboardingScreen';
import AppTabNavigation from './app_tab_navigator/AppTabNavigation';
import HomeMainScreen from '@app/features/home/presentation/screens/HomeMainScreen';
import VideoTutorialStackNavigator from './vide_tutorial_navigator/VideoTutorialStackNavigator';
import DigitalAssetsStackNavigation from './digital_assets_stack_navigator/DigitalAssetsStackNavigator';
import ChangeRequestModalScreen from '@app/features/proposals/presentation/screens/ChangeRequestModalScreen';
import DiscardChangeRequestModalScreen from '@app/features/proposals/presentation/screens/DiscardChangeRequestModalScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const Navigation = () => {
  const {
    show,
    title,
    message,
    type,
    timeout,
    autoHide,
    showIcon,
    iconSource,
    iconPosition,
    actionComponent,
    timestamp,
  } = userGlobalAlertStore();
  useAnalytics();
  const {
    setIsMenuVisible,
    setBottomMenuVisible,
    isBottomMenuVisible,
    isMenuVisible,
  } = useHomeStore();

  const linkingCallback = useCallback(() => {
    if (isMenuVisible) setIsMenuVisible(false);
    if (isBottomMenuVisible) setBottomMenuVisible(false);
  }, [isMenuVisible, isBottomMenuVisible]);

  const {linkingConfig} = useLinking({callback: linkingCallback});

  return (
    <NavigationContainer
      linking={linkingConfig}
      theme={{
        colors: {
          background: tw.color('background')!,
          primary: '',
          card: '',
          text: '',
          border: '',
          notification: '',
        },
        dark: false,
      }}>
      <GestureHandlerRootView style={{flex: 1}}>
        <BottomSheetModalProvider>
          <View style={{flex: 1}}>
            <AlertBox
              title={title}
              message={message}
              show={show}
              type={type}
              floating={true}
              autoHide={autoHide}
              hideAfter={timeout}
              showIcon={showIcon}
              iconSource={iconSource}
              iconPosition={iconPosition}
              actionComponent={actionComponent}
              timestamp={timestamp}
            />
            <Stack.Navigator
              initialRouteName={ScreenRouteConstants.AuthScreenManager}>
              <Stack.Screen
                name={ScreenRouteConstants.AuthScreenManager}
                component={AuthScreenManager}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.LoginScreen}
                component={LoginScreen}
                options={{
                  headerShown: false,
                }}
              />

              <Stack.Screen
                name={ScreenRouteConstants.ForgotPasswordScreen}
                component={ForgotPasswordScreen}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.VerifyAccountScreen}
                component={VerifyAccountScreen}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.VerifyCodeScreen}
                component={VerifyCodeScreen}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.VerifyAccountCodeScreen}
                component={VerifyAccountCodeScreen}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.ChangePasswordScreen}
                component={ChangePasswordScreen}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.HomeScreen}
                component={HomeMainScreen}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.AppTabNavigation}
                component={AppTabNavigation}
                options={{
                  headerShown: false,
                  gestureEnabled: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.UpdateLogoScreen}
                component={UpdateLogoScreen}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.ViewProposal}
                component={ProposalStackNavigation}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.EditProposalScreen}
                component={EditProposalScreen}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.PhotoEditScreen}
                component={PhotoEditScreen}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.EditCaptionProposalScreen}
                component={EditCaptionProposalScreen}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.SelectDateTimeScreen}
                component={SelectDateTimeScreen}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.ActionsListScreen}
                component={ActionsListScreen}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.ActionsDetailScreen}
                component={ActionsDetailScreen}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.TrackingScreen}
                component={TrackingStackNavigation}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.WebViewScreen}
                component={WebViewScreen}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.CreatePasswordScreen}
                component={CreatePasswordScreen}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.CompetitorsScreen}
                component={CompetitorsStackNavigation}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.DigitalIdentityScreen}
                component={DigitalIdentityScreen}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.YourServicesScreen}
                component={YourServicesScreen}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.SettingsScreen}
                component={SettingsStackNavigation}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.GalleryScreen}
                component={GalleryStackNavigation}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.BriefScreen}
                component={BriefScreen}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.BriefOnboardingScreen}
                component={BriefOnboardingScreen}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.WebChangesRequestScreen}
                component={WebChangesScreen}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.InboxScreen}
                component={InboxStackNavigation}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.ScheduleScreen}
                component={ScheduleScreen}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.ScheduleProposalPreviewScreen}
                component={ScheduleProposalPreviewScreen}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.NotificationCenterScreen}
                component={NotificationCenterScreen}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.VideoTutorialStack}
                component={VideoTutorialStackNavigator}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.DigitalAssetsScreen}
                component={DigitalAssetsStackNavigation}
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.ChangeRequestModalScreen}
                component={ChangeRequestModalScreen}
                options={{
                  headerShown: false,
                  presentation: 'transparentModal',
                }}
              />
              <Stack.Screen
                name={ScreenRouteConstants.DiscardChangeRequestModalScreen}
                component={DiscardChangeRequestModalScreen}
                options={{
                  headerShown: false,
                  presentation: 'transparentModal',
                }}
              />
            </Stack.Navigator>
          </View>
        </BottomSheetModalProvider>
        <Toasts />
      </GestureHandlerRootView>
    </NavigationContainer>
  );
};

export default Navigation;
