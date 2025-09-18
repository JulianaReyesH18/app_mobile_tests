import {useNavigation} from '@react-navigation/native';
import React, {useState} from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  View,
} from 'react-native';
import tw from 'styles';

import AppBar from '@app/common/components/AppBar';
import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton from '@app/common/components/PrimaryButton';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {StackNavigation} from '@app/common/navigation/types';
import {useTranslation} from 'react-i18next';

import {DataFailed, DataSuccess} from '@app/common/resources/DataState';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {ApiResponseErrors} from '@app/common/constants/apiConstants';
import PhoneInput from '../verify_account/components/PhoneInput';
import {useResetPasswordStore} from '../../stores/resetPasswordStore';
import useOtp from '../../hooks/useOtp';
import {
  VerificationCodeChannel,
  VerificationCodeType,
} from '@app/features/auth/domain/data_sources/verificationCodeDataSource';
import DismissKeyboardHOC from '@app/common/components/DismissKeyboardHOC';
import {useTrackPageView} from '@app/common/hooks/useTrackPageView';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {useNetInfo} from '@react-native-community/netinfo';

const ForgotPasswordScreen = () => {
  const {t} = useTranslation();
  const navigation = useNavigation<StackNavigation>();
  const {requestOtpWithPhoneMutation} = useOtp();
  const [currentChannel, setCurrentChannel] = useState(
    VerificationCodeChannel.WHATSAPP,
  );

  const {setPhoneNumber, phoneNumber, countryCode, country, setCountry} =
    useResetPasswordStore();
  const {showAlert} = userGlobalAlertStore();

  useTrackPageView('forgotPassword.screenView');
  const {trackEvent} = useEventTrack();

  const {isConnected} = useNetInfo();

  let errorText;

  const handleSendCode = () => {
    trackEvent('forgotPassword.sendCodeButtonClicked');
    requestOtpWithPhoneMutation.mutate(
      {
        channel: currentChannel,
        codeType: VerificationCodeType.PASSWORD,
        phoneNumber: `${countryCode}${phoneNumber}`,
      },
      {
        onSuccess: async data => {
          if (data instanceof DataSuccess) {
            trackEvent('forgotPassword.attemptSuccess');
            navigation.navigate(ScreenRouteConstants.VerifyAccountCodeScreen, {
              flowType: VerificationCodeType.PASSWORD,
              otpChannel: currentChannel,
            });
          }

          if (
            data instanceof DataFailed &&
            data.error === ApiResponseErrors.NotFound
          ) {
            trackEvent('forgotPassword.invalidCredentials');
            showAlert({
              title: t('auth.login.userNotFoundError'),
              type: 'error',
            });
          }

          if (
            data instanceof DataFailed &&
            data.error === ApiResponseErrors.Unknown
          ) {
            isConnected
              ? trackEvent('forgotPassword.attemptFailure')
              : trackEvent('forgotPassword.networkError');
            showAlert({
              title: t('auth.forgotPassword.error'),
              type: 'error',
            });
          }
        },
        onError: error => {
          if (error instanceof DataFailed) {
            isConnected
              ? trackEvent('forgotPassword.attemptFailure')
              : trackEvent('forgotPassword.networkError');
            showAlert({
              title: t('auth.forgotPassword.error'),
              type: 'error',
            });
          }
        },
      },
    );
  };

  const handleGoBack = () => {
    navigation.goBack();
  };

  const handleChangeChannelPress = () => {
    setCurrentChannel(prevCurrentChannel =>
      prevCurrentChannel === VerificationCodeChannel.WHATSAPP
        ? VerificationCodeChannel.SMS
        : VerificationCodeChannel.WHATSAPP,
    );
  };

  return (
    <DismissKeyboardHOC>
      <SafeAreaView style={tw`bg-background flex-1`}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={tw`flex-1`}>
          <AppBar
            title={t('auth.forgotPassword.title')}
            showGoBack={true}
            onGoBack={handleGoBack}
          />
          <View style={tw`flex-1 p-6`}>
            <OrbidiText
              text={t('auth.forgotPassword.message', {
                channel:
                  currentChannel === VerificationCodeChannel.WHATSAPP
                    ? 'WhatsApp'
                    : 'SMS',
              })}
              style={tw`flex text-textSub font-geistMedium text-16px`}
            />
            <View style={[tw`mt-6 mb-6`]}>
              <PhoneInput
                onChange={setPhoneNumber}
                value={phoneNumber}
                country={country}
                setCountry={setCountry}
                autofocus
                changeEventName="common.accountPhoneInput"
              />
              <Pressable onPress={handleChangeChannelPress}>
                <OrbidiText
                  text={t(
                    currentChannel === VerificationCodeChannel.WHATSAPP
                      ? 'auth.forgotPassword.channelOptionMessageSms'
                      : 'auth.forgotPassword.channelOptionMessageWsp',
                  )}
                  style={tw`text-left text-textSoft font-500 mt-2`}
                />
              </Pressable>
            </View>
            <View style={tw`flex gap-4 mt-auto`}>
              <PrimaryButton
                disabled={!!errorText || !phoneNumber}
                text={t('auth.forgotPassword.submitButton')}
                onPress={handleSendCode}
              />
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </DismissKeyboardHOC>
  );
};

export default ForgotPasswordScreen;
