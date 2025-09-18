import OrbidiIsotype from '@app/common/components/OrbidiIsotype';
import OrbidiText from '@app/common/components/OrbidiText';
import React from 'react';
import {ActivityIndicator, View} from 'react-native';
import tw from 'styles';

type Props = {
  title: string;
  subtitle: string;
  showLoading?: boolean;
};

const LoggingInOverlay = ({title, subtitle, showLoading}: Props) => {
  return (
    <View
      style={tw`absolute bg-background h-full w-full flex justify-center items-center`}>
      <OrbidiIsotype width={75} />
      <OrbidiText
        text={title}
        style={tw`text-textPrimary text-center mt-24px text-24px`}
      />
      <View style={tw`mt-24px flex-row items-center justify-center`}>
        {showLoading && (
          <ActivityIndicator color={tw.color('textSoft')} style={tw`mr-8px`} />
        )}
        <OrbidiText
          text={subtitle}
          style={tw`text-textSoft text-center text-16px`}
        />
      </View>
    </View>
  );
};

export default LoggingInOverlay;
