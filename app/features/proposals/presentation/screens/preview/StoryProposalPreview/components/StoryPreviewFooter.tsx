import OrbidiText from '@app/common/components/OrbidiText';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {Icon} from 'react-native-paper';
import tw from 'styles';

const StoryPreviewFooter = () => {
  const {t} = useTranslation();

  return (
    <View
      style={tw`absolute left-0 right-0 bottom-0 flex-row bg-titlePrimary rounded-b-5 p-2 items-center`}>
      <View style={tw`border border-textSub rounded-full p-10px flex-1`}>
        <OrbidiText
          text={t('proposals.sendMessagePlaceholder') + '...'}
          style={tw`text-textSub text-base font-geistRegular text-textInputPlaceholderTextColor`}
        />
      </View>
      <View style={tw`mr-16px`} />
      <Icon source="cards-heart-outline" size={24} color="white" />
      <View style={tw`mr-16px`} />
      <Icon source="send-outline" size={24} color="white" />
    </View>
  );
};

export default StoryPreviewFooter;
