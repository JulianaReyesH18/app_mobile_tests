import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  View,
} from 'react-native';
import tw from 'styles';

import AppBar from '@app/common/components/AppBar';
import OrbidiText from '@app/common/components/OrbidiText';
import {useTranslation} from 'react-i18next';
import ChangePasswordButton from './components/ChangePasswordButton';
import NewPasswordInput from './components/NewPasswordInput';
import RepeatPasswordInput from './components/RepeatPasswordInput';
import DismissKeyboardHOC from '@app/common/components/DismissKeyboardHOC';

const ChangePasswordScreen = () => {
  const {t} = useTranslation();

  return (
    <DismissKeyboardHOC>
      <SafeAreaView style={tw`bg-background flex-1`}>
        <AppBar title={t('auth.changePassword.title')} />
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={tw`flex-grow`}>
          <ScrollView
            style={tw`flex-1 h-full p-6`}
            showsVerticalScrollIndicator={false}>
            <OrbidiText
              text={t('auth.changePassword.message')}
              style={tw`flex text-textSub font-geistMedium text-16px`}
            />
            <NewPasswordInput />
            <RepeatPasswordInput />
            <View style={tw`flex-1`} />
            <ChangePasswordButton />
            <View style={tw`flex-1 h-6`} />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </DismissKeyboardHOC>
  );
};

export default ChangePasswordScreen;
