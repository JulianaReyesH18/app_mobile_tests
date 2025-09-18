import React from 'react';
import {SafeAreaView, View} from 'react-native';
import tw from 'styles';

import AppBar from '@app/common/components/AppBar';
import {useTranslation} from 'react-i18next';
import CodeInput from '../../../../../common/components/CodeInput';
import HaveNotReceivedCodeText from './components/HaveNotReceivedCodeText';
import MessageText from './components/MessageText';
import ValidateCodeButton from './components/ValidateCodeButton';
import {useForgotPasswordStore} from '@app/features/auth/presentation/stores/forgotPasswordStore';
import {useTrackPageView} from '@app/common/hooks/useTrackPageView';

const VerifyCodeScreen = () => {
  useTrackPageView('verifyCode.screenView');
  const {t} = useTranslation();
  const {setOtpCode} = useForgotPasswordStore();

  return (
    <SafeAreaView style={tw`bg-background flex-1`}>
      <AppBar title={t('auth.verifyAccount.title')} />
      <View style={tw`flex-1 p-24px`}>
        <MessageText />
        <CodeInput onChange={setOtpCode} />
        <HaveNotReceivedCodeText />
        <ValidateCodeButton />
      </View>
    </SafeAreaView>
  );
};

export default VerifyCodeScreen;
