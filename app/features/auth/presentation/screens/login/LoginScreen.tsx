import React, {MutableRefObject, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {KeyboardAvoidingView, Platform, SafeAreaView, View} from 'react-native';
import tw from 'styles';
import {AuthState, useAuthStore} from '../../stores/authStore';
import AuthErrorText from './components/AuthErrorText';
import ForgotPassword from './components/ForgotPassword';
import LoggingInOverlay from './components/LoggingInOverlay';
import LoginButton from './components/LoginButton';
import PasswordTextInput from './components/PasswordTextInput';
import {EnvironmentSelector} from '@app/common/components/EnvironmentSelector';
import {BuildType} from '@app/common/utils/EnvironmentManager';
import {appConfig} from '@app/common/constants/apiConstants';
import {ScrollView} from 'react-native-gesture-handler';
import VersionText from './components/VersionText';
import PhoneInput from '../verify_account/components/PhoneInput';
import {useResetPasswordStore} from '../../stores/resetPasswordStore';
import AppBar from '@app/common/components/AppBar';
import PrimaryButton from '@app/common/components/PrimaryButton';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import {StackNavigation} from '@app/common/navigation/types';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {TEST_IDS} from '@app/common/constants/testIds';
import useAppStorage, {
  AppStorageKeys,
  DeviceKnownTypes,
} from '@app/common/hooks/useAppStorage';
import {useTrackPageView} from '@app/common/hooks/useTrackPageView';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {CombinedEventNames} from '@app/common/constants/EventNames';
import useDebouncedValue from '@app/common/hooks/useDebouncedValue';

const LoginScreen = () => {
  const {trackEvent} = useEventTrack();
  useTrackPageView('login.screenView');
  const {authState, password} = useAuthStore();
  const {t} = useTranslation();
  const [knownDevice] = useAppStorage<string>(
    AppStorageKeys.IsKnownDevice,
    DeviceKnownTypes.Unknown,
  );
  const isKnownDevice = knownDevice === DeviceKnownTypes.Known;
  const {setPhoneNumber, phoneNumber, setCountry, country} =
    useResetPasswordStore();
  const {navigate} = useNavigation<StackNavigation>();

  const isScreenFocused = useIsFocused();

  const prevPassword = useRef<string | undefined>(password);

  const handleTrackInput = (
    eventName: CombinedEventNames,
    value: string,
    prevValue: MutableRefObject<string | undefined>,
  ) => {
    if (!value) {
      prevValue.current = undefined;
      return;
    }

    if (isScreenFocused && prevValue.current !== value) {
      prevValue.current = value;
      trackEvent(eventName);
    }
  };

  useDebouncedValue({
    value: password,
    callback: value =>
      handleTrackInput('login.passwordInput', value, prevPassword),
  });

  const shouldShowEnvironmentSelector = appConfig === BuildType.DEVELOPMENT;

  if (authState === AuthState.AUTHENTICATING) {
    return (
      <View
        testID={TEST_IDS.LOGGING_IN_OVERLAY}
        style={tw`bg-background h-full`}>
        <LoggingInOverlay
          title={t('auth.login.loadingYourAccount')}
          subtitle={t('auth.login.analyzingCompetitors') + '...'}
          showLoading={true}
        />
      </View>
    );
  }

  const handleVerifyAccountPress = () => {
    navigate(ScreenRouteConstants.VerifyAccountScreen);
  };

  return (
    <SafeAreaView
      testID={TEST_IDS.LOGIN_SCREEN}
      style={tw`bg-background h-full`}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={tw`flex-grow`}>
        <AppBar
          title={t('auth.verifyAccount.login')}
          showOrbidiIsotype={false}
          showGoBack={!isKnownDevice}
        />
        <ScrollView
          style={tw`flex-initial h-full m-4`}
          showsVerticalScrollIndicator={false}>
          <AuthErrorText />
          <PhoneInput
            onChange={setPhoneNumber}
            value={phoneNumber}
            country={country}
            setCountry={setCountry}
            autofocus
            changeEventName="common.accountPhoneInput"
          />
          <View style={tw`h-24px`} />
          <PasswordTextInput />
          <View style={tw`h-24px`} />
          <ForgotPassword />
          <View style={tw`h-24px`} />
          <LoginButton />
          <View style={tw`h-24px`} />
          {isKnownDevice ? (
            <PrimaryButton
              testID={TEST_IDS.VERIFY_ACCOUNT_LINK}
              onPress={handleVerifyAccountPress}
              text={t('auth.verifyAccount.verifyMyAccount')}
              isSecondary
            />
          ) : null}
          <View style={tw`h-30px`} />
          {shouldShowEnvironmentSelector ? <EnvironmentSelector /> : null}
        </ScrollView>
        <VersionText />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;
