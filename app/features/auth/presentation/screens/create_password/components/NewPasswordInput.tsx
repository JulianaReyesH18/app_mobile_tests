import React, {MutableRefObject, useEffect, useRef, useState} from 'react';
import {View} from 'react-native';
import {IconButton} from 'react-native-paper';
import tw from 'styles';

import {useTranslation} from 'react-i18next';
import {validatePassword} from '../../../utils/passwordUtils';
import {useResetPasswordStore} from '@app/features/auth/presentation/stores/resetPasswordStore';
import OrbidiTextInput from '@app/common/components/OrbidiTextInput';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import useDebouncedValue from '@app/common/hooks/useDebouncedValue';
import {CombinedEventNames} from '@app/common/constants/EventNames';
import {TEST_IDS} from '@app/common/constants/testIds';

const NewPasswordInput = () => {
  const {t} = useTranslation();
  const {newPassword, setNewPassword, error, setError} =
    useResetPasswordStore();
  const [showPassword, setShowPassword] = useState(false);

  const {trackEvent} = useEventTrack();

  const hasError = !!error.password;

  useEffect(() => {
    const errorText = validatePassword(newPassword, t);

    setError({password: errorText});
  }, [newPassword]);

  const errorRef = useRef(hasError);
  useEffect(() => {
    if (hasError && !errorRef.current) {
      trackEvent('createPassword.passwordError');
    }

    errorRef.current = hasError;
  }, [hasError]);

  const prevPassword = useRef<string | undefined>(newPassword);

  const handleTrackInput = (
    eventName: CombinedEventNames,
    value: string,
    prevValue: MutableRefObject<string | undefined>,
  ) => {
    if (!value) {
      prevValue.current = undefined;
      return;
    }

    if (prevValue.current !== value) {
      prevValue.current = value;
      trackEvent(eventName);
    }
  };

  useDebouncedValue({
    value: newPassword,
    callback: value =>
      handleTrackInput('createPassword.passwordInput', value, prevPassword),
  });

  const handleOnChange = (value: string) => {
    setNewPassword(value.trim());
  };

  return (
    <View style={[tw`mt-6`]}>
      <OrbidiTextInput
        testID={TEST_IDS.NEW_PASSWORD_INPUT}
        label={t('auth.createPassword.password')}
        secureTextEntry={!showPassword}
        textContentType="password"
        onChangeText={handleOnChange}
        endChild={
          <IconButton
            testID={TEST_IDS.TOGGLE_PASSWORD_VISIBILITY}
            icon={showPassword ? 'eye-off' : 'eye'}
            size={20}
            onPress={() => setShowPassword(!showPassword)}
          />
        }
        helperText={t('auth.createPassword.passwordValidationText')}
        error={hasError}
        autoFocus
      />
    </View>
  );
};

export default NewPasswordInput;
