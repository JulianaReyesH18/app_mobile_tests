import {StackNavigation} from '@app/common/navigation/types';
import {useNavigation} from '@react-navigation/native';
import React from 'react';
import {Keyboard} from 'react-native';
import {useAuthStore, AuthState} from '../../../stores/authStore';
import {useTranslation} from 'react-i18next';
import useLogin from '@app/features/auth/presentation/hooks/useLogin';
import PrimaryButton from '@app/common/components/PrimaryButton';
import {DataSuccess} from '@app/common/resources/DataState';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {useResetPasswordStore} from '../../../stores/resetPasswordStore';
import useAppStorage, {
  AppStorageKeys,
  DeviceKnownTypes,
} from '@app/common/hooks/useAppStorage';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {TEST_IDS} from '@app/common/constants/testIds';

const LoginButton = () => {
  const {t} = useTranslation();
  const {authState, setPassword, password} = useAuthStore();
  const {setPhoneNumber, phoneNumber, countryCode} = useResetPasswordStore();
  const {loginMutation} = useLogin();
  const {navigate} = useNavigation<StackNavigation>();
  const {trackEvent} = useEventTrack();
  const [_, setIsKnownDevice] = useAppStorage<string>(
    AppStorageKeys.IsKnownDevice,
    DeviceKnownTypes.Unknown,
  );
  const {showAlert} = userGlobalAlertStore();

  const handleLogin = async () => {
    trackEvent('login.attempt');
    Keyboard.dismiss();
    if (authState === AuthState.AUTHENTICATING) {
      return;
    }

    const loginResult = await loginMutation.mutateAsync({
      phone: `${countryCode}${phoneNumber}`,
      password,
    });

    if (loginResult instanceof DataSuccess) {
      showAlert({
        message: t('auth.login.success'),
        type: 'success',
      });

      setPassword('');
      setPhoneNumber('');
      setIsKnownDevice(DeviceKnownTypes.Known);

      navigate(ScreenRouteConstants.AuthScreenManager);
    }
  };

  return (
    <PrimaryButton
      testID={TEST_IDS.LOGIN_SUBMIT_BUTTON}
      text={t('auth.login.submitButton')}
      onPress={handleLogin}
    />
  );
};

export default LoginButton;
