import AppBar from '@app/common/components/AppBar';
import DismissKeyboardHOC from '@app/common/components/DismissKeyboardHOC';
import PrimaryButton from '@app/common/components/PrimaryButton';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {TEST_IDS} from '@app/common/constants/testIds';
import useAppStorage, {
  AppStorageKeys,
  DeviceKnownTypes,
} from '@app/common/hooks/useAppStorage';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {useTrackPageView} from '@app/common/hooks/useTrackPageView';
import {StackNavigation} from '@app/common/navigation/types';
import {DataSuccess} from '@app/common/resources/DataState';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {VerificationCodeType} from '@app/features/auth/domain/data_sources/verificationCodeDataSource';
import useVerifyAccount from '@app/features/auth/presentation/hooks/useVerifyAccount';
import PhoneInput from '@app/features/auth/presentation/screens/verify_account/components/PhoneInput';
import {useResetPasswordStore} from '@app/features/auth/presentation/stores/resetPasswordStore';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  View,
} from 'react-native';
import {ActivityIndicator} from 'react-native-paper';
import tw from 'styles';

export default function VerifyAccountScreen() {
  useTrackPageView('verifyAccount.screenView');
  const {t} = useTranslation();
  console.log(':lupa: VerifyAccountScreen rendered');
  const [knownDevice] = useAppStorage<string>(
    AppStorageKeys.IsKnownDevice,
    DeviceKnownTypes.Unknown,
  );
  const isKnownDevice = knownDevice === DeviceKnownTypes.Known;

  const {showAlert} = userGlobalAlertStore();
  const {
    setPhoneNumber,
    phoneNumber,
    countryCode,
    setResetPasswordToken,
    country,
    setCountry,
  } = useResetPasswordStore();
  const {navigate} = useNavigation<StackNavigation>();
  const {verifyAccountMutation} = useVerifyAccount();

  const {trackEvent} = useEventTrack();

  const handleVerifyAccount = () => {
    Keyboard.dismiss();
    trackEvent('verifyAccount.attemptClick');
    verifyAccountMutation.mutate(
      {phoneNumber: `${countryCode}${phoneNumber}`},
      {
        onSuccess: async data => {
          if (data instanceof DataSuccess && data.data.token) {
            trackEvent('verifyAccount.attemptSuccess');
            setResetPasswordToken(data.data.token);
            navigate(ScreenRouteConstants.VerifyAccountCodeScreen, {
              flowType: VerificationCodeType.VERIFICATION_ACCOUNT,
            });
          }
        },
        onError: error => {
          trackEvent('verifyAccount.attemptFailure');
          error.errorCode &&
            showAlert({title: t(`error.${error.errorCode}`), type: 'error'});
        },
      },
    );
  };

  const handleLogin = () => {
    navigate(ScreenRouteConstants.LoginScreen);
  };

  const disableVerifyButton = !phoneNumber || verifyAccountMutation.isPending;

  return (
    <DismissKeyboardHOC>
      <SafeAreaView testID={TEST_IDS.VERIFY_ACCOUNT_SCREEN} style={tw`h-full`}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={tw`flex-grow`}>
          <AppBar
            title={t('auth.verifyAccount.title')}
            showOrbidiIsotype={false}
            showGoBack={isKnownDevice}
          />
          <View style={tw`px-4 flex-1 mb-6`}>
            <PhoneInput
              onChange={setPhoneNumber}
              value={phoneNumber}
              helperText={t('auth.input.phoneHelperText')}
              country={country}
              setCountry={setCountry}
              autofocus
              changeEventName="common.accountPhoneInput"
            />
            <View style={tw`flex gap-4 mt-auto`}>
              <PrimaryButton
                testID={TEST_IDS.VERIFY_ACCOUNT_BUTTON}
                onPress={handleVerifyAccount}
                text={t('auth.verifyAccount.verifyMyAccount')}
                disabled={disableVerifyButton}
                child={
                  verifyAccountMutation.isPending ? (
                    <ActivityIndicator color={tw.color('white')} />
                  ) : null
                }
              />
              {!isKnownDevice && (
                <PrimaryButton
                  testID={TEST_IDS.LOGIN_BUTTON}
                  onPress={handleLogin}
                  text={t('auth.verifyAccount.login')}
                  isSecondary
                />
              )}
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </DismissKeyboardHOC>
  );
}
