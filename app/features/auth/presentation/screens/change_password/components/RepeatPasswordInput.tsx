import React from 'react';
import {View} from 'react-native';
import {TextInput} from 'react-native-paper';
import tw from 'styles';

import OrbidiText from '@app/common/components/OrbidiText';
import {useTranslation} from 'react-i18next';
import {useForgotPasswordStore} from '../../../stores/forgotPasswordStore';
import {validateConfirmPassword} from '../../../utils/passwordUtils';

const RepeatPasswordInput = () => {
  const {t} = useTranslation();
  const {newPassword, confirmPassword, setConfirmPassword} =
    useForgotPasswordStore();

  const handleOnChange = (value: string) => {
    setConfirmPassword(value.trim());
  };

  let errorText = validateConfirmPassword(newPassword, confirmPassword, t);
  const hasError = !!errorText;

  return (
    <View style={tw`mt-4`}>
      <OrbidiText
        text={t('auth.changePassword.repeatPassword')}
        style={tw`font-geistMedium`}
      />
      <TextInput
        mode="outlined"
        style={tw`bg-textInputBackground mt-8px`}
        outlineColor="#E3E5E7"
        theme={{roundness: 6}}
        activeOutlineColor="#3B82F6"
        autoCapitalize="none"
        autoCorrect={false}
        dense={true}
        value={confirmPassword}
        secureTextEntry={true}
        onChangeText={handleOnChange}
        error={!!errorText}
      />
      {hasError && (
        <OrbidiText text={errorText} style={tw`text-stateError mt-1`} />
      )}
    </View>
  );
};

export default RepeatPasswordInput;
