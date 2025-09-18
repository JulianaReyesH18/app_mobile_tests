import React, {useEffect, useState} from 'react';
import {KeyboardAvoidingView, Platform, SafeAreaView, View} from 'react-native';
import tw from 'styles';

import AppBar from '@app/common/components/AppBar';
import {useTranslation} from 'react-i18next';
import CodeInput from '../../../../../common/components/CodeInput';
import OrbidiText from '@app/common/components/OrbidiText';
import {useResetPasswordStore} from '@app/features/auth/presentation/stores/resetPasswordStore';
import {
  VerificationCodeChannel,
  VerificationCodeType,
} from '@app/features/auth/domain/data_sources/verificationCodeDataSource';
import OtpChannelSelector from '@app/features/auth/presentation/screens/verify_account/components/OtpChannelSelector';
import {BottomSheetModalMethods} from '@gorhom/bottom-sheet/lib/typescript/types';
import PrimaryButton from '@app/common/components/PrimaryButton';
import useOtp from '@app/features/auth/presentation/hooks/useOtp';
import {DataSuccess} from '@app/common/resources/DataState';
import {useNavigation} from '@react-navigation/native';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {TEST_IDS} from '@app/common/constants/testIds';
import {StackNavigation} from '@app/common/navigation/types';
import DateTimeUtils from '@app/common/utils/DateTimeUtils';
import DismissKeyboardHOC from '@app/common/components/DismissKeyboardHOC';
import {ActivityIndicator} from 'react-native-paper';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import RetryIcon from '@app/common/components/icons/RetryIcon';
import {CODE_LENGTH} from '@app/features/auth/presentation/stores/forgotPasswordStore';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {Keyboard} from 'react-native';

type VerifyAccountCodeScreenProps = {
  route?: {
    params?: {
      flowType: VerificationCodeType;
      otpChannel: VerificationCodeChannel;
    };
  };
};

const VerifyAccountCodeScreen = (props: VerifyAccountCodeScreenProps) => {
  const {showAlert} = userGlobalAlertStore();
  const [hasSentCode, setHasSentCode] = useState<boolean>(false);
  const [isCodeFilled, setIsCodeFilled] = useState<boolean>(false);
  const [codeError, setCodeError] = useState<string>();
  const {trackEvent} = useEventTrack();
  const channelSelectorBottomSheetRef =
    React.useRef<BottomSheetModalMethods>(null);
  const {t} = useTranslation();
  const {navigate} = useNavigation<StackNavigation>();
  const {
    otpCode,
    setOtpCode,
    requestNewCodeRemainingSeconds,
    phoneNumber,
    countryCode,
    setResetPasswordToken,
    setOtpChannel,
    otpChannel,
  } = useResetPasswordStore();
  const {verifyOtpMutation} = useOtp();

  useEffect(() => {
    const otpChannelParam = props.route?.params?.otpChannel;
    if (otpChannelParam) {
      setOtpChannel(otpChannelParam);
    }
  }, []);

  const handleRequestNewCode = () => {
    Keyboard.dismiss();
    channelSelectorBottomSheetRef.current?.present();
  };

  const screenFlowType =
    props.route?.params?.flowType || VerificationCodeType.VERIFICATION_ACCOUNT;

  const otpChannelLabel = t(`auth.otpCode.channel.${otpChannel}`);

  const handleValidateCode = () => {
    trackEvent('verifyCode.attemptClick');
    verifyOtpMutation.mutate(
      {
        code: otpCode,
        codeType: screenFlowType,
        phoneNumber: `${countryCode}${phoneNumber}`,
      },
      {
        onSuccess: data => {
          if (data instanceof DataSuccess) {
            trackEvent('verifyCode.attemptSuccess');
            setResetPasswordToken(data.data.token);
            navigate(ScreenRouteConstants.CreatePasswordScreen, {
              flowType: screenFlowType,
            });
            return;
          }
          trackEvent('verifyCode.attemptFailure');
        },
        onError: error => {
          trackEvent('verifyCode.attemptFailure');
          error.errorCode && setCodeError(t(`error.${error.errorCode}`));
        },
      },
    );
  };

  const handleCodeChange = (code: string) => {
    setCodeError(undefined);
    setOtpCode(code);

    const isFilled = code.length === CODE_LENGTH;
    setIsCodeFilled(isFilled);
  };

  const handleOnCodeSent = () => {
    showAlert({
      message: t('auth.otpCode.sentMessageConfirmation', {
        channel: otpChannelLabel,
      }),
      type: 'success',
      timeout: 5000,
    });
    setHasSentCode(true);
  };

  const formattedRemainingSeconds = DateTimeUtils.secondsToMinuteSecondFormat(
    requestNewCodeRemainingSeconds,
  );
  const enableSendCode = requestNewCodeRemainingSeconds <= 0;

  const disableVerifyCodeButton = !isCodeFilled || verifyOtpMutation.isPending;

  return (
    <DismissKeyboardHOC>
      <SafeAreaView
        testID={TEST_IDS.VERIFY_ACCOUNT_CODE_SCREEN}
        style={tw`bg-background flex-1`}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={tw`flex-grow`}>
          <AppBar title={t('auth.otpCode.title')} showOrbidiIsotype={false} />
          <View style={tw`flex-1 p-6`}>
            <OrbidiText
              style={tw`text-start text-4 leading-6 font-geistMedium text-textSub mb-4`}
              text={t(`auth.otpCode.message.${otpChannel}`)}
            />
            <CodeInput
              testID={TEST_IDS.OTP_CODE_INPUT}
              onChange={handleCodeChange}
              helperText={codeError}
              isError={!!codeError}
            />
            <View style={tw`mt-auto flex gap-5.5`}>
              {!enableSendCode ? (
                <OrbidiText
                  text={t('auth.otpCode.timeLimit', {
                    channel: otpChannelLabel,
                    time: formattedRemainingSeconds,
                  })}
                  style={tw`text-center font-geistMedium`}
                />
              ) : (
                <PrimaryButton
                  testID={TEST_IDS.REQUEST_CODE_BUTTON}
                  onPress={handleRequestNewCode}
                  text={t('auth.verifyAccount.requestCode')}
                  isSecondary={hasSentCode}
                  child={
                    hasSentCode ? (
                      <View
                        style={tw`flex flex-row items-center justify-center`}>
                        <RetryIcon />
                        <OrbidiText
                          text={t('auth.otpCode.resend')}
                          style={tw`text-center text-4 font-geistMedium ml-1.5`}
                        />
                      </View>
                    ) : null
                  }
                />
              )}

              <PrimaryButton
                testID={TEST_IDS.VERIFY_CODE_BUTTON}
                onPress={handleValidateCode}
                text={t('auth.otpCode.submitButton')}
                child={
                  verifyOtpMutation.isPending ? (
                    <ActivityIndicator color={tw.color('white')} />
                  ) : null
                }
                disabled={disableVerifyCodeButton}
              />
            </View>
          </View>
          <OtpChannelSelector
            codeType={screenFlowType}
            bottomSheetModalRef={channelSelectorBottomSheetRef}
            phoneNumber={phoneNumber}
            countryCode={countryCode}
            onCodeSent={handleOnCodeSent}
          />
        </KeyboardAvoidingView>
      </SafeAreaView>
    </DismissKeyboardHOC>
  );
};

export default VerifyAccountCodeScreen;
