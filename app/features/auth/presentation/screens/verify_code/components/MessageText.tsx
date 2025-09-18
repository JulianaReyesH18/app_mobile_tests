import React from 'react';
import tw from 'styles';

import OrbidiText from '@app/common/components/OrbidiText';
import {useTranslation} from 'react-i18next';
import {useForgotPasswordStore} from '../../../stores/forgotPasswordStore';

const MessageText = () => {
  const {t} = useTranslation();
  const {email} = useForgotPasswordStore();

  return (
    <OrbidiText
      text={t('auth.verifyAccount.message')}
      style={tw`flex text-textSub font-geistMedium text-16px`}
      children={
        <OrbidiText
          text={` ${email}`}
          style={tw`flex text-primaryBase font-geistMedium text-16px mt-4`}
        />
      }
    />
  );
};

export default MessageText;
