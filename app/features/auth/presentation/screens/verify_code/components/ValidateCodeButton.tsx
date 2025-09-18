import React from 'react';

import PrimaryButton from '@app/common/components/PrimaryButton';
import {useTranslation} from 'react-i18next';
import {
  CODE_LENGTH,
  useForgotPasswordStore,
} from '../../../stores/forgotPasswordStore';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {useNavigation} from '@react-navigation/native';
import {StackNavigation} from '@app/common/navigation/types';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import usePasswordReset from '../../../hooks/usePasswordReset';
import {DataSuccess} from '@app/common/resources/DataState';
import {useEventTrack} from '@app/common/hooks/useEventTrack';

const ValidateCodeButton = () => {
  const {trackEvent} = useEventTrack();

  const {t} = useTranslation();
  const {otpCode, setResetPasswordToken} = useForgotPasswordStore();
  const {showAlert} = userGlobalAlertStore();
  const {navigate} = useNavigation<StackNavigation>();
  const {validatePasswordResetCodeMutation} = usePasswordReset();

  const handleValidateCode = () => {
    trackEvent('verifyCode.attemptClick');
    validatePasswordResetCodeMutation.mutate(
      {code: parseInt(otpCode)},
      {
        onSuccess: data => {
          if (data instanceof DataSuccess) {
            trackEvent('verifyCode.attemptSuccess');
            setResetPasswordToken(data.data?.token);
            navigate(ScreenRouteConstants.ChangePasswordScreen);
            return;
          }

          trackEvent('verifyCode.attemptFailure');
          showAlert({
            title: t('auth.verifyAccount.wrongCode'),
            type: 'error',
          });
        },
        onError: _error => {
          trackEvent('verifyCode.attemptFailure');
          setResetPasswordToken('');
        },
      },
    );
  };

  return (
    <PrimaryButton
      disabled={otpCode.length < CODE_LENGTH}
      text={t('auth.verifyAccount.validateCode')}
      onPress={handleValidateCode}
    />
  );
};

export default ValidateCodeButton;
