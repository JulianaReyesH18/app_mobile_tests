import OrbidiText from '@app/common/components/OrbidiText';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {Divider} from 'react-native-paper';
import tw from 'styles';

const MethodsDivider = () => {
  const {t} = useTranslation();

  const dividerStyle = tw`bg-unselectedDot h-1px flex-1`;

  return (
    <View style={tw`flex-row justify-center items-center my-32px`}>
      <Divider style={dividerStyle} />
      <OrbidiText
        text={t('auth.login.dividerText')}
        style={tw`text-unselectedDot mx-8px`}
      />
      <Divider style={dividerStyle} />
    </View>
  );
};

export default MethodsDivider;
