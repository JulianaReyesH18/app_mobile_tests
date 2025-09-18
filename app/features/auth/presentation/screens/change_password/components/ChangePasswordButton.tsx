import React from 'react';

import PrimaryButton from '@app/common/components/PrimaryButton';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {StackNavigation} from '@app/common/navigation/types';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import tw from 'styles';
import {
  validateConfirmPassword,
  validatePassword,
} from '../../../utils/passwordUtils';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import usePasswordReset from '../../../hooks/usePasswordReset';
import {DataSuccess} from '@app/common/resources/DataState';
import {useResetPasswordStore} from '@app/features/auth/presentation/stores/resetPasswordStore';

const ChangePasswordButton = () => {
  const {t} = useTranslation();
  const {navigate} = useNavigation<StackNavigation>();
  const {resetPasswordMutation} = usePasswordReset();
  const {newPassword, confirmPassword, resetPasswordToken, resetState} =
    useResetPasswordStore();
  const {showAlert} = userGlobalAlertStore();
  const handleConfirmChanges = () => {
    resetPasswordMutation.mutate(
      {password: newPassword, token: resetPasswordToken},
      {
        onSuccess: data => {
          if (data instanceof DataSuccess) {
            showAlert({
              title: t('auth.changePassword.success'),
              type: 'success',
            });
            resetState();
            navigate(ScreenRouteConstants.LoginScreen);
            return;
          }
          showAlert({
            title: t('auth.changePassword.error'),
            type: 'error',
          });
        },
        onError: _error => {
          showAlert({
            title: t('auth.changePassword.error'),
            type: 'error',
          });
        },
      },
    );
  };

  let validatePasswordError = validatePassword(newPassword, t);
  let confirmPasswordError = validateConfirmPassword(
    newPassword,
    confirmPassword,
    t,
  );

  const isFormValid = !validatePasswordError && !confirmPasswordError;

  return (
    <View style={tw`my-6`}>
      <PrimaryButton
        text={t('auth.changePassword.title')}
        onPress={handleConfirmChanges}
        disabled={!isFormValid}
      />
    </View>
  );
};

export default ChangePasswordButton;
