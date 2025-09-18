import AlertBox from '@app/common/components/AlertBox';
import {ApiResponseErrors} from '@app/common/constants/apiConstants';
import React from 'react';
import {useTranslation} from 'react-i18next';
import tw from 'styles';
import {useAuthStore} from '../../../stores/authStore';
import {TEST_IDS} from '@app/common/constants/testIds';

const AuthErrorText = () => {
  const {t} = useTranslation();
  const {error} = useAuthStore();

  let errorMessage = '';

  switch (error) {
    case ApiResponseErrors.Unauthorized:
      errorMessage = t('auth.login.credentialsError');
      break;
    case ApiResponseErrors.NotFound:
      errorMessage = t('auth.login.userNotFoundError');
      break;
    default:
      errorMessage = t('auth.login.defaultError');
      break;
  }

  return error.length > 0 ? (
    <AlertBox
      testID={TEST_IDS.AUTH_ERROR_TEXT}
      title={errorMessage}
      type="error"
      show={true}
      autoHide={false}
      containerStyle={tw`mb-32px`}
    />
  ) : null;
};

export default AuthErrorText;
