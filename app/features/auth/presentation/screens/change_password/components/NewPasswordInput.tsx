import React from 'react';
import {View} from 'react-native';
import {TextInput} from 'react-native-paper';
import tw from 'styles';

import OrbidiText from '@app/common/components/OrbidiText';
import {useTranslation} from 'react-i18next';
import {useForgotPasswordStore} from '../../../stores/forgotPasswordStore';
import {validatePassword} from '../../../utils/passwordUtils';

const NewPasswordInput = () => {
  const {t} = useTranslation();
  const {newPassword, setNewPassword} = useForgotPasswordStore();
  let errorText;
  const handleOnChange = (value: string) => {
    setNewPassword(value.trim());
  };

  if (newPassword) {
    errorText = validatePassword(newPassword, t);
  }

  const hasError = !!errorText;

  return (
    <View style={[tw`mt-6`]}>
      <OrbidiText
        text={t('auth.changePassword.newPassword')}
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
        value={newPassword}
        secureTextEntry={true}
        onChangeText={handleOnChange}
        error={hasError}
      />
      {hasError && (
        <OrbidiText text={errorText!} style={tw`text-stateError mt-1`} />
      )}
    </View>
  );
};

export default NewPasswordInput;
