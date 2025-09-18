import React, {useEffect} from 'react';
import {Pressable} from 'react-native';
import tw from 'styles';

import OrbidiText from '@app/common/components/OrbidiText';
import {useTranslation} from 'react-i18next';
import {
  CODE_WAIT_SECONDS,
  useForgotPasswordStore,
} from '../../../stores/forgotPasswordStore';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import usePasswordReset from '../../../hooks/usePasswordReset';
import {DataSuccess} from '@app/common/resources/DataState';

const HaveNotReceivedCodeText = () => {
  const {t} = useTranslation();
  const {
    requestNewCodeRemainingSeconds,
    startRequestNewCodeTimer,
    stopRequestNewCodeTimer,
    setRequestNewCodeRemainingSeconds,
    setOtpCode,
    email,
  } = useForgotPasswordStore();
  const {showAlert} = userGlobalAlertStore();
  const {requestPasswordResetMutation} = usePasswordReset();

  const seconds = requestNewCodeRemainingSeconds;

  const secondsSuffix = seconds > 0 ? ` (${seconds}s)` : ``;
  const textColor = seconds > 0 ? 'text-textSoft' : '';

  const handleRequestNewCode = () => {
    if (requestNewCodeRemainingSeconds > 0) {
      return;
    }
    requestPasswordResetMutation.mutate(
      {email},
      {
        onSuccess: data => {
          if (data instanceof DataSuccess) {
            setRequestNewCodeRemainingSeconds(CODE_WAIT_SECONDS);
            startRequestNewCodeTimer();
            showAlert({
              title: t('auth.verifyAccount.requestNewCodeNotification'),
              type: 'success',
            });
          }
        },
      },
    );
  };

  useEffect(() => {
    startRequestNewCodeTimer();
    setOtpCode('');
    return () => stopRequestNewCodeTimer();
  }, []);

  return (
    <Pressable onPress={handleRequestNewCode}>
      <OrbidiText
        text={t('auth.verifyAccount.havenotReceived', {seconds: secondsSuffix})}
        style={tw`text-center font-geistMedium my-6 ${textColor}`}
      />
    </Pressable>
  );
};

export default HaveNotReceivedCodeText;
