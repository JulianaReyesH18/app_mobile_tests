import {Pressable} from 'react-native';
import React from 'react';
import tw from 'styles';
import {useNavigation} from '@react-navigation/native';

import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {StackNavigation} from '@app/common/navigation/types';
import {useTranslation} from 'react-i18next';
import OrbidiText from '@app/common/components/OrbidiText';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {TEST_IDS} from '@app/common/constants/testIds';

const ForgotPassword = () => {
  const {t} = useTranslation();
  const {navigate} = useNavigation<StackNavigation>();
  const {trackEvent} = useEventTrack();

  const handleForgotPasswordBtn = async () => {
    trackEvent('login.forgotPassword');
    navigate(ScreenRouteConstants.ForgotPasswordScreen);
  };
  return (
    <Pressable
      testID={TEST_IDS.FORGOT_PASSWORD_LINK}
      onPress={handleForgotPasswordBtn}>
      <OrbidiText
        text={t('auth.login.forgotPasswordButton')}
        style={tw`text-right text-tagNeutralText font-500`}
      />
    </Pressable>
  );
};

export default ForgotPassword;
