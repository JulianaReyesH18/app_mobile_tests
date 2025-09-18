import React from 'react';

import PrimaryButton from '@app/common/components/PrimaryButton';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {StackNavigation} from '@app/common/navigation/types';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import tw from 'styles';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import usePasswordReset from '../../../hooks/usePasswordReset';
import {DataSuccess} from '@app/common/resources/DataState';
import {useResetPasswordStore} from '@app/features/auth/presentation/stores/resetPasswordStore';
import {ActivityIndicator} from 'react-native-paper';
import useAppStorage, {
  AppStorageKeys,
  DeviceKnownTypes,
} from '@app/common/hooks/useAppStorage';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import useEnableFeatures from '@app/common/hooks/useEnableFeatures';
import {DemoStorageValue} from '@app/features/demosInApp/constants/steps';
import AuthenticationUtils from '@app/common/utils/AuthenticationUtils';
import VideoTutorialScreenRouteConstants from '@app/common/navigation/vide_tutorial_navigator/types';

type FinishRegistrationButtonProps = {
  shouldRedirectToLoginScreen?: boolean;
  testID?: string;
};

const FinishRegistrationButton = ({
  shouldRedirectToLoginScreen,
  testID,
}: FinishRegistrationButtonProps) => {
  const [hasCompletedOnboardingVideos] = useAppStorage<DemoStorageValue>(
    AppStorageKeys.HasCompletedOnboardingVideos,
    {},
  );
  const {trackEvent} = useEventTrack();
  const {enableVideoOnboarding} = useEnableFeatures();

  const {t} = useTranslation();
  const {navigate} = useNavigation<StackNavigation>();
  const [_, setIsKnownDevice] = useAppStorage<string>(
    AppStorageKeys.IsKnownDevice,
    DeviceKnownTypes.Unknown,
  );
  const {createPasswordMutation} = usePasswordReset();
  const {newPassword, confirmPassword, resetPasswordToken, resetState, error} =
    useResetPasswordStore();
  const {showAlert} = userGlobalAlertStore();

  const isFormValid =
    !!newPassword &&
    !!confirmPassword &&
    !error.confirmPassword &&
    !error.password;

  const isLoading = createPasswordMutation.isPending;

  const handleConfirmChanges = () => {
    trackEvent('createPassword.attemptClick');
    isFormValid &&
      createPasswordMutation.mutate(
        {
          password: newPassword,
          token: resetPasswordToken,
          shouldSaveSession: !shouldRedirectToLoginScreen,
        },
        {
          onSuccess: data => {
            if (data.results instanceof DataSuccess) {
              trackEvent('createPassword.attemptSuccess');
              resetState();
              setIsKnownDevice(DeviceKnownTypes.Known);

              if (shouldRedirectToLoginScreen) {
                navigate(ScreenRouteConstants.LoginScreen);
                showAlert({
                  title: t('auth.createPassword.reestablish.success'),
                  type: 'success',
                });
              } else {
                const tokenPayload = AuthenticationUtils.getTokenPayload(
                  data.results.data.access,
                )!;

                const userHasSeenVideoTutorial = tokenPayload
                  ? hasCompletedOnboardingVideos[tokenPayload.user_id]
                  : false;

                const shouldRedirectToVideoTutorial =
                  enableVideoOnboarding && !userHasSeenVideoTutorial;

                if (shouldRedirectToVideoTutorial) {
                  navigate(ScreenRouteConstants.VideoTutorialStack, {
                    screen:
                      VideoTutorialScreenRouteConstants.VideoTutorialWelcomeScreen,
                  });
                } else {
                  navigate(ScreenRouteConstants.AuthScreenManager);
                }
              }
              return;
            }

            trackEvent('createPassword.attemptFailure');
            showAlert({
              title: t('auth.createPassword.error'),
              type: 'error',
            });
          },
          onError: _error => {
            trackEvent('createPassword.attemptFailure');
            showAlert({
              title: t('auth.createPassword.error'),
              type: 'error',
            });
          },
        },
      );
  };

  return (
    <View style={tw`my-6`}>
      <PrimaryButton
        testID={testID}
        text={t('auth.createPassword.finishButtonText')}
        onPress={handleConfirmChanges}
        disabled={isLoading}
        child={
          isLoading ? <ActivityIndicator color={tw.color('white')} /> : null
        }
      />
    </View>
  );
};

export default FinishRegistrationButton;
