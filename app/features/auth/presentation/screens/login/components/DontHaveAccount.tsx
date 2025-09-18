import OrbidiText from '@app/common/components/OrbidiText';
import React from 'react';
import {useTranslation} from 'react-i18next';
import tw from 'styles';

const DontHaveAccount = () => {
  const {t} = useTranslation();

  return (
    <OrbidiText
      text={t('auth.login.signUpButton') + ' '}
      style={tw`text-center text-textPrimary font-500 text-14px`}
    />
  );
};

export default DontHaveAccount;
