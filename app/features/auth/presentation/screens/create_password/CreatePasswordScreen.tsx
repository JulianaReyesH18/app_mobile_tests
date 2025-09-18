import React, {useEffect} from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar,
  View,
} from 'react-native';
import tw from 'styles';

import AppBar from '@app/common/components/AppBar';
import {useTranslation} from 'react-i18next';
import FinishRegistrationButton from './components/FinishRegistrationButton';
import NewPasswordInput from './components/NewPasswordInput';
import RepeatPasswordInput from './components/RepeatPasswordInput';
import {useResetPasswordStore} from '@app/features/auth/presentation/stores/resetPasswordStore';
import DismissKeyboardHOC from '@app/common/components/DismissKeyboardHOC';
import {VerificationCodeType} from '@app/features/auth/domain/data_sources/verificationCodeDataSource';
import {useTrackPageView} from '@app/common/hooks/useTrackPageView';
import {TEST_IDS} from '@app/common/constants/testIds';

type CreatePasswordScreenProps = {
  route?: {
    params?: {
      flowType: VerificationCodeType;
    };
  };
};

const CreatePasswordScreen = (props: CreatePasswordScreenProps) => {
  useTrackPageView('createPassword.screenView');

  const {t} = useTranslation();
  const {setNewPassword, setConfirmPassword} = useResetPasswordStore();

  useEffect(() => {
    setNewPassword('');
    setConfirmPassword('');
  }, []);

  return (
    <DismissKeyboardHOC>
      <SafeAreaView
        testID={TEST_IDS.CREATE_PASSWORD_SCREEN}
        style={tw`bg-background flex-1`}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={tw`flex-grow`}>
          <StatusBar
            barStyle="dark-content"
            backgroundColor={tw.color('background')}
          />
          <AppBar
            title={t('auth.createPassword.title')}
            backgroundColor="background"
            showOrbidiIsotype={false}
          />
          <View style={tw`flex-1 px-6`}>
            <NewPasswordInput />
            <RepeatPasswordInput />
            <View style={tw`flex-1`} />
            <FinishRegistrationButton
              testID={TEST_IDS.FINISH_REGISTRATION_BUTTON}
              shouldRedirectToLoginScreen={
                props.route?.params?.flowType === VerificationCodeType.PASSWORD
              }
            />
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </DismissKeyboardHOC>
  );
};

export default CreatePasswordScreen;
