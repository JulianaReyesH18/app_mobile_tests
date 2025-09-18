import React, {MutableRefObject, useEffect, useRef, useState} from 'react';
import {View} from 'react-native';
import {IconButton} from 'react-native-paper';
import tw from 'styles';

import {useTranslation} from 'react-i18next';
import {validateConfirmPassword} from '../../../utils/passwordUtils';
import {useResetPasswordStore} from '@app/features/auth/presentation/stores/resetPasswordStore';
import OrbidiTextInput from '@app/common/components/OrbidiTextInput';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {CombinedEventNames} from '@app/common/constants/EventNames';
import useDebouncedValue from '@app/common/hooks/useDebouncedValue';
import {TEST_IDS} from '@app/common/constants/testIds';

const RepeatPasswordInput = () => {
  const {t} = useTranslation();
  const {newPassword, confirmPassword, setConfirmPassword, setError, error} =
    useResetPasswordStore();
  const [showPassword, setShowPassword] = useState(false);

  const {trackEvent} = useEventTrack();

  const handleOnChange = (value: string) => {
    setConfirmPassword(value.trim());
  };
  const hasError = !!error.confirmPassword;

  useEffect(() => {
    const errorText = validateConfirmPassword(newPassword, confirmPassword, t);

    setError({confirmPassword: errorText});
  }, [confirmPassword, newPassword]);

  const errorRef = useRef(hasError);

  useEffect(() => {
    if (hasError && !errorRef.current) {
      trackEvent('createPassword.confirmPasswordError');
    }

    errorRef.current = hasError;
  }, [hasError]);

  const prevConfirmPassword = useRef<string | undefined>(confirmPassword);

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
      handleTrackInput(
        'createPassword.repeatPasswordInput',
        value,
        prevConfirmPassword,
      ),
  });

  return (
    <View style={tw`mt-4`}>
      <OrbidiTextInput
        testID={TEST_IDS.REPEAT_PASSWORD_INPUT}
        label={t('auth.createPassword.repeatPassword')}
        secureTextEntry={!showPassword}
        textContentType="password"
        onChangeText={handleOnChange}
        endChild={
          <IconButton
            testID={TEST_IDS.TOGGLE_REPEAT_PASSWORD_VISIBILITY}
            icon={showPassword ? 'eye-off' : 'eye'}
            size={20}
            onPress={() => setShowPassword(!showPassword)}
          />
        }
        helperText={error.confirmPassword ?? undefined}
        error={hasError}
      />
    </View>
  );
};

export default RepeatPasswordInput;
